# İcat Atlası – Zamanda Keşif

> **“Geçmişin fikirleri, geleceğin dünyası.”**

Tarih öncesi çağlardan günümüze insanlık tarihinin en önemli icatlarını keşfedebileceğiniz; **Wikipedia**, **Wikimedia Commons**, **Google Gemini API** ve **Google Cloud Text-to-Speech API** destekli, tamamen Türkçe bir eğitim web uygulamasıdır.

---

## Özellikler

- **Ana Sayfa:** İnsanlık tarihinin en bilinen 10 icadı (Tekerlek, Yazı, Kâğıt, Matbaa, Buhar Makinesi, Telefon, Elektrikli Ampul, Uçak, Bilgisayar, İnternet), dönem filtresi ve büyük **“Yeni İcat Ara”** bölümü.
- **Detay Sayfası:** İcadın tarihi, mucidi/uygarlığı, kökeni, keşif–icat farkı, amacı, geliştirilme süreci, çalışma prensibi, insanlığa faydaları, zaman içerisindeki gelişimi, günümüz kullanım alanları, ilginç bilgiler ve kaynaklar.
- **Wikipedia & Wikimedia Commons Entegrasyonu:** Öncelikli Türkçe Wikipedia, gerektiğinde İngilizce Wikipedia. Görseller yalnızca **Public Domain**, **CC0**, **CC BY** ve **CC BY-SA** lisanslı Wikimedia Commons kayıtlarından alınır ve her görselin altında kaynak, eser sahibi ve lisans bilgisi gösterilir.
- **Yapay Zekâ Destekli Arama:** Yazım hataları (`telfon` → `Telefon`), Türkçe karakter düzeltme (`ampül` → `Elektrikli ampul`), otomatik tamamlama önerileri ve benzer icatlar.
- **İcatlarla Sohbet (“Bu İcat Hakkında Soru Sor”):** 8 hazır soru butonu + serbest soru yazma. Sohbet geçmişi her icat için ayrı ayrı `localStorage` üzerinde saklanır.
- **Tarihî Gazete Oluşturma:** İcadın ortaya çıktığı döneme göre otomatik değişen 7 farklı tasarım (Tarih Öncesi, Antik Çağ, Orta Çağ, 1450–1800, 1800–1950, 1950–2000, 2000 ve sonrası), tam ekran modu, yazdırma ve PDF kaydetme.
- **Gazeteyi Sesli Oku:** Google Cloud Text-to-Speech (`tr-TR-Wavenet-E`) doğal Türkçe ses. Servis kullanılamadığında otomatik olarak tarayıcının `SpeechSynthesis` özelliğine geçer ve hangi sistemin kullanıldığını kullanıcıya bildirir.
- **Zaman Çizelgesi:** 7 tarihsel dönem üzerinden kronolojik keşif.
- **Koleksiyon & Yerel Saklama:** Favoriler, son incelenen icatlar, oluşturulan gazeteler, açık/koyu tema — veritabanı veya hesap gerektirmeden `localStorage` ile.
- **Güvenlik:** API anahtarları yalnızca Vercel Serverless Functions ortam değişkenlerinde tutulur; frontend kodunda hiçbir gizli anahtar bulunmaz.

---

## Proje Yapısı

```text
icatlar/
├── api/
│   ├── _utils/
│   │   ├── gemini.js        # Gemini REST API yardımcısı
│   │   ├── googleAuth.js    # Opsiyonel Google Cloud OAuth2 servis hesabı JWT
│   │   ├── http.js          # Doğrulama, hız sınırı (rate limit), önbellek
│   │   └── wikimedia.js     # Wikipedia ve lisans filtreli Commons API
│   ├── chat.js              # POST /api/chat
│   ├── invention.js         # GET  /api/invention
│   ├── newspaper.js         # POST /api/newspaper
│   ├── search.js            # GET  /api/search
│   └── tts.js               # POST /api/tts
├── src/
│   ├── components/          # Layout, InventionCard, InventionImage, SearchSection, ChatPanel, NewspaperModal, TtsPlayer
│   ├── data/                # 10 temel icat, dönemler ve hazır sorular
│   ├── pages/               # HomePage, InventionDetailPage, TimelinePage, CollectionPage, NewspapersPage
│   ├── services/            # API istemcisi ve localStorage yardımcıları
│   ├── App.jsx
│   ├── index.css            # Tasarım sistemi, 7 gazete teması ve yazdırma/PDF kuralları
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```

---

## 1. Gereksinimler ve Yerel Kurulum

1. Bilgisayarınıza **Node.js (v18 veya üzeri)** kurun: https://nodejs.org
2. Proje klasörüne girin ve bağımlılıkları yükleyin:
   ```bash
   npm install
   ```
3. `.env.example` dosyasını `.env.local` adıyla kopyalayın ve API anahtarlarınızı ekleyin:
   ```bash
   cp .env.example .env.local
   ```
4. Uygulamayı başlatın:
   - Sadece arayüz + Wikipedia/Commons (serverless olmadan):
     ```bash
     npm run dev
     ```
   - **Tüm serverless API endpointleri dahil (önerilen):**
     ```bash
     npm install -g vercel
     vercel dev
     ```
5. Üretim derlemesi almak için:
   ```bash
   npm run build
   ```
   Çıktı klasörü: `dist`

---

## 2. API Anahtarlarını Alma

### Google Gemini API (`GEMINI_API_KEY`)
1. [Google AI Studio](https://aistudio.google.com/app/apikey) adresine gidin.
2. Google hesabınızla giriş yapıp **Create API key** butonuna tıklayın.
3. Oluşturulan anahtarı `.env.local` dosyasında veya Vercel ortam değişkenlerinde `GEMINI_API_KEY` değerine yapıştırın.
4. İsteğe bağlı olarak `GEMINI_MODEL` değişkenini değiştirebilirsiniz (varsayılan: `gemini-3.8-flash`).

### Google Cloud Text-to-Speech API (`GOOGLE_TTS_API_KEY` veya servis hesabı)
1. [Google Cloud Console](https://console.cloud.google.com/) üzerinde bir proje seçin veya oluşturun.
2. **APIs & Services → Library** bölümünden **Cloud Text-to-Speech API** servisini etkinleştirin.
3. **Kimlik doğrulama yöntemi (iki seçenek):**
   - **Yöntem A (Kolay):** **Credentials → Create Credentials → API Key** ile anahtar oluşturup yalnızca *Cloud Text-to-Speech API* için kısıtlayın ve `GOOGLE_TTS_API_KEY` olarak tanımlayın.
   - **Yöntem B (Daha güvenli kurumsal yöntem):** Bir **Service Account** oluşturup JSON anahtarını indirin ve tek satır JSON metni olarak `GOOGLE_TTS_SERVICE_ACCOUNT_JSON` değişkenine ekleyin. Sunucu otomatik olarak OAuth2 JWT kimlik doğrulaması kullanır.
4. Google TTS tanımlı değilse uygulama otomatik olarak tarayıcının `SpeechSynthesis` özelliğini kullanır ve bunu kullanıcıya açıkça bildirir.

---

## 3. GitHub'a Yükleme (`icat-atlasi`)

Yerel Git deposu `main` dalı üzerinde başlatılmıştır. GitHub'a yüklemek için:

1. [GitHub](https://github.com/new) üzerinde **`icat-atlasi`** adında yeni ve boş bir depo oluşturun (*README, .gitignore veya License eklemeyin*).
2. Depo bağlantısını ekleyip `main` dalını gönderin:

```bash
git remote add origin https://github.com/KULLANICI_ADINIZ/icat-atlasi.git
git push -u origin main
```

Eğer GitHub CLI (`gh`) kurulu ve oturum açılmışsa doğrudan oluşturup gönderebilirsiniz:

```bash
gh auth login
gh repo create icat-atlasi --public --source=. --remote=origin --push
```

> **Güvenlik Kontrolü:** `.env`, `.env.*` (`.env.example` hariç), `*service-account*.json`, `*credentials*.json`, `*.pem` ve `*.key` dosyaları `.gitignore` içerisindedir. API anahtarlarınızı kesinlikle GitHub'a yüklemeyin.

---

## 4. Vercel'da Yayınlama

1. [Vercel](https://vercel.com/) hesabınıza giriş yapın.
2. **Add New → Project** seçip GitHub deponuzu (`icat-atlasi`) içe aktarın.
3. Build ayarlarını doğrulayın (`vercel.json` ile otomatik gelir):
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. **Environment Variables** bölümüne şu değişkenleri ekleyin:
   - `GEMINI_API_KEY`
   - `GOOGLE_TTS_API_KEY` *(opsiyonel)*
   - `GOOGLE_TTS_SERVICE_ACCOUNT_JSON` *(opsiyonel, API key yerine)*
5. **Deploy** butonuna tıklayın.

`vercel.json` yapılandırması sayesinde:
- `/api/*` istekleri Vercel Serverless Functions'a gider ve SPA yönlendirmesi tarafından engellenmez.
- `/icat/telefon`, `/zaman-cizelgesi`, `/koleksiyon`, `/gazeteler` gibi React rotaları doğrudan açıldığında **404 hatası oluşmaz**.

---

## Lisans ve Sorumluluk Notu

- Görseller yalnızca Wikimedia Commons'ın açık lisanslı (`Public Domain`, `CC0`, `CC BY`, `CC BY-SA`) kayıtlarından çekilir.
- Oluşturulan tarihî gazeteler yapay zekâ tarafından hazırlanmış **temsili** içeriklerdir; gerçek dışı röportaj veya uydurma tarihsel alıntılar içermez.
