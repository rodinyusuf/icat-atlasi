import crypto from 'node:crypto';

let cachedToken = null;
let cachedTokenExp = 0;

function base64Url(input) {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

export function isServiceAccountConfigured() {
  return Boolean(process.env.GOOGLE_TTS_SERVICE_ACCOUNT_JSON?.trim());
}

export async function getGoogleCloudAccessToken() {
  const raw = process.env.GOOGLE_TTS_SERVICE_ACCOUNT_JSON?.trim();
  if (!raw) return null;

  const now = Math.floor(Date.now() / 1000);
  if (cachedToken && now < cachedTokenExp - 60) {
    return cachedToken;
  }

  const credentials = JSON.parse(raw);
  if (!credentials.client_email || !credentials.private_key) {
    throw new Error('GOOGLE_TTS_SERVICE_ACCOUNT_JSON eksik client_email veya private_key içeriyor.');
  }

  const header = base64Url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = base64Url(
    JSON.stringify({
      iss: credentials.client_email,
      scope: 'https://www.googleapis.com/auth/cloud-platform',
      aud: credentials.token_uri || 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now,
    })
  );

  const signingInput = `${header}.${claim}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(signingInput);
  const signature = signer
    .sign(credentials.private_key, 'base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');

  const jwt = `${signingInput}.${signature}`;

  const tokenRes = await fetch(credentials.token_uri || 'https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt,
    }).toString(),
  });

  if (!tokenRes.ok) {
    throw new Error(`Google OAuth2 belirteci alınamadı (${tokenRes.status}).`);
  }

  const tokenData = await tokenRes.json();
  cachedToken = tokenData.access_token;
  cachedTokenExp = now + (tokenData.expires_in || 3600);
  return cachedToken;
}
