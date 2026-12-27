export const ERAS = [
  { id: 'tumu', label: 'Tüm Dönemler', range: 'Tarih Öncesi – Günümüz', styleKey: '1800-1950' },
  { id: 'tarih-oncesi', label: 'Tarih Öncesi', range: 'MÖ 3000 Öncesi', styleKey: 'tarih-oncesi' },
  { id: 'ilk-cag', label: 'İlk Çağ', range: 'MÖ 3000 – MS 500', styleKey: 'antik-cag' },
  { id: 'orta-cag', label: 'Orta Çağ', range: '500 – 1450', styleKey: 'orta-cag' },
  { id: 'yeni-cag', label: 'Yeni Çağ', range: '1450 – 1750', styleKey: '1450-1800' },
  { id: 'sanayi-devrimi', label: 'Sanayi Devrimi', range: '1750 – 1900', styleKey: '1800-1950' },
  { id: '20-yuzyil', label: '20. Yüzyıl', range: '1900 – 2000', styleKey: '1950-2000' },
  { id: '21-yuzyil', label: '21. Yüzyıl', range: '2000 – Günümüz', styleKey: '2000-sonrasi' },
];

export const PRESET_QUESTIONS = [
  'Neden icat edildi?',
  'Nasıl icat edildi?',
  'Kimler geliştirilmesinde çalıştı?',
  'İlk hali nasıldı?',
  'Nasıl çalışıyor?',
  'İnsanlığın hayatını nasıl değiştirdi?',
  'Bu icat olmasaydı ne olurdu?',
  'Günümüzde nasıl kullanılıyor?',
];

export const FEATURED_INVENTIONS = [
  {
    slug: 'tekerlek',
    name: 'Tekerlek',
    enName: 'Wheel',
    date: 'MÖ 3500 civarı',
    yearSort: -3500,
    era: 'tarih-oncesi',
    newspaperEra: 'tarih-oncesi',
    category: 'Ulaşım ve Mühendislik',
    isDiscoveryOrInvention: 'İcat',
    discoveryVsInventionNote:
      'Yuvarlanan bir kütüğün hareketi doğada gözlemlenebilen bir olgudur; ancak sabit bir aks etrafında dönen tekerleği tasarlayıp arabalara ve çömlekçi çarklarına uyarlamak bir icattır.',
    inventor: 'Mezopotamya uygarlıkları (Kesin mucidi bilinmemektedir)',
    contributorsNote:
      'Arkeolojik bulgular tekerleğin ilk kez Mezopotamya’da çömlekçi çarkı olarak kullanıldığını, ardından Avrupa ve Orta Asya’da da kısa sürede yaygınlaştığını gösterir. Tek bir mucide atfedilemez.',
    origin: 'Mezopotamya (bugünkü Irak ve çevresi)',
    shortDescription:
      'Ağır yüklerin taşınmasını ve zanaat üretimini kökten değiştiren, insanlık tarihinin en temel mekanik buluşu.',
    purpose:
      'Öncelikle çömlekçilikte kil kapları simetrik biçimde şekillendirmek, kısa süre sonra ise tarım ürünleri ve ağır yükleri daha az insan/hayvan gücüyle taşımak amacıyla geliştirildi.',
    howDeveloped:
      'İlk tekerlekler büyük ihtimalle tek parça ahşap disklerden oluşuyordu ve oldukça ağırdı. Daha sonra birkaç tahta parçanın birleştirildiği modeller ve MÖ 2000 civarında daha hafif olan telli (parmaklıklı) tekerlekler ortaya çıktı. Demir çemberler ve günümüzde kauçuk lastiklerle dayanıklılık ve konfor artırıldı.',
    howItWorks:
      'Tekerlek, sürtünmeyi kayma sürtünmesinden yuvarlanma sürtünmesine çevirir. Merkezindeki mil (aks) etrafında döndüğü için yükün zemine doğrudan sürtünmesi engellenir ve aynı kuvvetle çok daha ağır nesneler kolayca hareket ettirilebilir.',
    benefits: [
      'Ağır yüklerin uzun mesafelere taşınmasını sağladı.',
      'Ticaret yollarının, şehirlerin ve tarım toplumlarının büyümesini hızlandırdı.',
      'Çark, dişli, değirmen ve makine mühendisliğinin temelini oluşturdu.',
      'Modern otomobil, tren ve uçak iniş takımlarının vazgeçilmez parçası oldu.',
    ],
    evolution: [
      { period: 'MÖ 3500 civarı', title: 'Çömlekçi Çarkı ve Masif Ahşap Disk', description: 'Mezopotamya’da kil kap yapımında ve ağır yük arabalarında kullanıldı.' },
      { period: 'MÖ 2000 civarı', title: 'Parmaklıklı (Telli) Tekerlek', description: 'Daha hafif ve hızlı olduğu için savaş ve ulaşım arabalarında yayıldı.' },
      { period: '1888', title: 'Havalı Kauçuk Lastik', description: 'John Boyd Dunlop’un geliştirdiği pnömatik lastik sürüş konforunu artırdı.' },
      { period: 'Günümüz', title: 'Akıllı ve Kompozit Tekerlekler', description: 'Yüksek hızlı trenlerden Mars keşif araçlarına kadar özel alaşımlar kullanılıyor.' },
    ],
    modernUses: [
      'Otomobil, bisiklet, tren ve uçak iniş takımları',
      'Endüstriyel makineler, dişliler ve konveyör sistemleri',
      'Tarımsal araçlar, el arabaları ve bavul tekerlekleri',
      'Uzay keşif araçları (örneğin Mars gezginleri)',
    ],
    funFacts: [
      'Bilinen en eski ahşap tekerleklerden biri Slovenya’daki Ljubljana Bataklığı’nda bulunmuştur ve yaklaşık 5.200 yaşındadır.',
      'Amerika kıtasındaki bazı uygarlıklar tekerleği oyuncaklarda kullanmış, ancak uygun koşum hayvanlarının bulunmaması nedeniyle ulaşımda yaygınlaştırmamıştır.',
      'Tekerleğin icadından önce insanlar ağır yükleri kızaklar ve yuvarlanan kütükler üzerinde taşıyordu.',
    ],
    sources: [
      { label: 'Türkçe Vikipedi: Tekerlek', url: 'https://tr.wikipedia.org/wiki/Tekerlek' },
      { label: 'İngilizce Wikipedia: Wheel', url: 'https://en.wikipedia.org/wiki/Wheel' },
    ],
  },
  {
    slug: 'yazi',
    name: 'Yazı',
    enName: 'Writing',
    date: 'MÖ 3200 civarı',
    yearSort: -3200,
    era: 'ilk-cag',
    newspaperEra: 'antik-cag',
    category: 'İletişim ve Bilgi',
    isDiscoveryOrInvention: 'İcat',
    discoveryVsInventionNote:
      'Konuşma insanın doğal bir yeteneğiyle gelişmiştir; ancak konuşmayı kalıcı sembollere dönüştüren yazı sistemleri bilinçli olarak icat edilmiş bir bilgi teknolojisidir.',
    inventor: 'Sümerler (ve bağımsız olarak Mısır, Çin ve Mezoamerika uygarlıkları)',
    contributorsNote:
      'Tek bir kişi tarafından değil; Sümerler çivi yazısıyla, Antik Mısırlılar hiyerogliflerle, Fenikeliler alfabenin öncüsüyle ve farklı uygarlıklar kendi sistemleriyle yazının gelişimine katkı sunmuştur.',
    origin: 'Sümer (Güney Mezopotamya)',
    shortDescription:
      'Düşüncelerin, yasaların ve bilginin kuşaktan kuşağa aktarılmasını sağlayarak tarih çağlarını başlatan sistem.',
    purpose:
      'İlk olarak tapınaklardaki tahıl, hayvan ve ticaret kayıtlarını tutmak için ortaya çıktı. Zamanla yasalar, mektuplar, bilim metinleri ve edebiyat eserleri yazılmaya başlandı.',
    howDeveloped:
      'Sümerler ıslak kil tabletler üzerine kamış kalemlerle resme dayalı işaretler (piktogramlar) çizerek başladı. Bu işaretler zamanla soyutlaşarak çivi yazısına dönüştü. Mısırlılar hiyeroglifleri, Fenikeliler ise sesleri temsil eden daha pratik bir alfabeyi geliştirdi. Yunanlılar bu alfabeye ünlü harfleri ekleyerek modern alfabelerin temelini attı.',
    howItWorks:
      'Yazı, konuşulan dildeki anlamları veya sesleri üzerinde uzlaşılmış görsel sembollerle kodlar. Bu semboller kil, taş, papirüs, parşömen, kâğıt veya dijital ekranlara kaydedildiğinde, bilgi zaman ve mekândan bağımsız olarak okunabilir hâle gelir.',
    benefits: [
      'Tarih öncesi çağları sona erdirip kayıtlı tarihi başlattı.',
      'Bilimsel ve kültürel birikimin nesilden nesile aktarılmasını sağladı.',
      'Hukuk kurallarının ve devlet yönetiminin kalıcı olmasını mümkün kıldı.',
      'Ticaretin, eğitimin ve edebiyatın temelini oluşturdu.',
    ],
    evolution: [
      { period: 'MÖ 3200 civarı', title: 'Sümer Çivi Yazısı', description: 'Kil tabletlere ekonomik kayıtlar tutmak için kullanıldı.' },
      { period: 'MÖ 3000 civarı', title: 'Mısır Hiyeroglifleri', description: 'Taş anıtlarda ve papirüslerde kutsal ve resmî metinlerde yer aldı.' },
      { period: 'MÖ 1050 civarı', title: 'Fenike Alfabesi', description: 'Sese dayalı az sayıda harf sayesinde okuryazarlığı kolaylaştırdı.' },
      { period: 'Günümüz', title: 'Dijital Yazı ve Unicode', description: 'Bilgisayarlar ve telefonlarla tüm dünya alfabeleri anında paylaşılıyor.' },
    ],
    modernUses: [
      'Kitaplar, gazeteler, belgeler ve eğitim materyalleri',
      'E-posta, anlık mesajlaşma ve sosyal medya',
      'Bilgisayar programlama dilleri ve bilimsel makaleler',
      'Hukuk metinleri ve uluslararası anlaşmalar',
    ],
    funFacts: [
      'Yazının icadı, tarihçiler tarafından “Tarih Öncesi” ile “Tarihî Çağlar” arasındaki sınır kabul edilir.',
      'Dünyanın bilinen en eski yazılı edebiyat eserlerinden biri olan Gılgamış Destanı çivi yazısıyla kil tabletlere yazılmıştır.',
      'İnsanlık tarihinde yazı birbirinden bağımsız olarak en az dört farklı bölgede (Mezopotamya, Mısır, Çin ve Mezoamerika) ortaya çıkmıştır.',
    ],
    sources: [
      { label: 'Türkçe Vikipedi: Yazı', url: 'https://tr.wikipedia.org/wiki/Yaz%C4%B1' },
      { label: 'İngilizce Wikipedia: History of writing', url: 'https://en.wikipedia.org/wiki/History_of_writing' },
    ],
  },
  {
    slug: 'kagit',
    name: 'Kâğıt',
    enName: 'Paper',
    date: 'MS 105 civarı',
    yearSort: 105,
    era: 'ilk-cag',
    newspaperEra: 'antik-cag',
    category: 'Bilgi ve Kültür',
    isDiscoveryOrInvention: 'İcat',
    discoveryVsInventionNote:
      'Bitki lifleri doğada bulunur; ancak bu lifleri su içinde ezip eleklerle ince ve dayanıklı bir yazı yüzeyine dönüştürmek kâğıt yapım icadıdır.',
    inventor: 'Cai Lun (geliştiren ve yaygınlaştıran) — Antik Çin',
    contributorsNote:
      'Arkeolojik kanıtlar Cai Lun’dan daha önce de ilkel kâğıt benzeri yüzeylerin var olduğunu gösterir; ancak Cai Lun MS 105 yılında ağaç kabuğu, kenevir, paçavra ve balık ağı lifleriyle üretimi standartlaştırarak yaygınlaştırdı.',
    origin: 'Çin (Han Hanedanlığı)',
    shortDescription:
      'Papirüs ve parşömenden çok daha ucuz ve hafif olan, bilginin yayılmasını hızlandıran yazı malzemesi.',
    purpose:
      'Bambu şeritlerinin ağır, ipek kumaşların ise çok pahalı olması nedeniyle daha hafif, ucuz ve kullanışlı bir yazı yüzeyi elde etmek için geliştirildi.',
    howDeveloped:
      'Çin’de geliştirilen kâğıt üretim tekniği yüzyıllar içinde Kore ve Japonya’ya, ardından İpek Yolu ve 8. yüzyıldaki Talas Savaşı sonrasında İslam dünyasına ulaştı. Semerkant ve Bağdat önemli üretim merkezleri oldu. 12. yüzyıldan itibaren Endülüs ve İtalya üzerinden Avrupa’ya yayıldı. 19. yüzyılda odun hamuru kullanılarak seri üretim başladı.',
    howItWorks:
      'Bitki lifleri (selüloz) su içinde ezilip parçalanarak hamur hâline getirilir. Bu hamur ince bir elekle süzülür; lifler birbirine kenetlenip preslenir ve kurutulur. Ortaya çıkan ince, esnek ve mürekkebi emebilen tabaka kâğıttır.',
    benefits: [
      'Kitap ve belgelerin üretim maliyetini büyük ölçüde düşürdü.',
      'Matbaanın verimli kullanılmasını sağlayarak bilgi devrimine zemin hazırladı.',
      'Haritacılık, eğitim, bilim ve ticaretin gelişmesini hızlandırdı.',
      'Günümüzde ambalaj, hijyen ve geri dönüştürülebilir ürünlerde kullanılıyor.',
    ],
    evolution: [
      { period: 'MS 105', title: 'Cai Lun’un Kâğıdı', description: 'Bitki lifleri ve paçavralardan standart kâğıt üretimi yapıldı.' },
      { period: '8. Yüzyıl', title: 'İslam Dünyasında Yayılım', description: 'Semerkant ve Bağdat’ta büyük kâğıt atölyeleri kuruldu.' },
      { period: '12.–15. Yüzyıl', title: 'Avrupa Kâğıt Değirmenleri', description: 'Matbaa öncesinde Avrupa’da kâğıt üretimi hızlandı.' },
      { period: '19. Yüzyıl', title: 'Odun Hamuru ve Makineli Üretim', description: 'Sanayi Devrimi ile ucuz ve bol kâğıt üretildi.' },
    ],
    modernUses: [
      'Kitaplar, defterler, gazeteler ve ders materyalleri',
      'Karton kutular ve çevre dostu ambalajlar',
      'Kağıt havlu, peçete ve filtreler',
      'Sanat, mimari çizim ve resmî belgeler',
    ],
    funFacts: [
      'Kâğıt üretiminden önce Avrupa’da önemli el yazmaları için koyun ve keçi derisinden yapılan pahalı parşömen kullanılıyordu.',
      'Tarihte bilinen en eski matbu kitaplar kâğıt üzerine basılmıştır.',
      'Bir ton kâğıdın geri dönüştürülmesi önemli miktarda su ve enerji tasarrufu sağlar.',
    ],
    sources: [
      { label: 'Türkçe Vikipedi: Kâğıt', url: 'https://tr.wikipedia.org/wiki/K%C3%A2%C4%9F%C4%B1t' },
      { label: 'İngilizce Wikipedia: Paper', url: 'https://en.wikipedia.org/wiki/Paper' },
    ],
  },
  {
    slug: 'matbaa',
    name: 'Matbaa',
    enName: 'Printing press',
    date: '1440 civarı (Avrupa’da hareketli metal harfli)',
    yearSort: 1440,
    era: 'yeni-cag',
    newspaperEra: '1450-1800',
    category: 'Bilgi ve İletişim',
    isDiscoveryOrInvention: 'İcat',
    discoveryVsInventionNote:
      'Mürekkep baskısının iz bırakma özelliği biliniyordu; ancak değiştirilebilir metal harfleri vida presiyle birleştirip seri baskı makinesi tasarlamak bir icattır.',
    inventor: 'Johannes Gutenberg (öncüleri: Çin’de Bi Sheng, Kore’de Jikji üreticileri)',
    contributorsNote:
      'Hareketli harflerle baskı ilk kez 11. yüzyılda Çinli Bi Sheng tarafından kil harflerle, 1377’de ise Kore’de metal harflerle uygulanmıştır. Johannes Gutenberg ise metal alaşımlı döküm harfler, yağ bazlı mürekkep ve vida presini birleştirerek Avrupa’da büyük ölçekli baskı devrimini başlatmıştır.',
    origin: 'Mainz, Almanya (öncü teknikler: Çin ve Kore)',
    shortDescription:
      'Kitapların hızla ve ucuza çoğaltılmasını sağlayarak Rönesans, Bilimsel Devrim ve modern eğitimin önünü açan buluş.',
    purpose:
      'El yazmasıyla aylarca süren ve çok pahalı olan kitap çoğaltma işlemini hızlandırmak, doğru ve çok sayıda kopya üretebilmek amacıyla geliştirildi.',
    howDeveloped:
      'Gutenberg, bir kuyumcu olarak metal işçiliğinden yararlandı. Her harfi ayrı metal kalıplara dökerek sayfalar hâlinde dizdi, kolay dağılmayan yağ bazlı mürekkep geliştirdi ve tarımsal üzüm/zeytin preslerinden esinlenen ahşap baskı presini kurdu. Daha sonra 19. yüzyılda buharlı döner baskı makineleri ve 20. yüzyılda ofset baskı geliştirildi.',
    howItWorks:
      'Dizgi kasasında yan yana getirilen ters metal harfler bir çerçeveye sabitlenir. Harflerin üzerine merdaneyle mürekkep sürülür, üstüne kâğıt yerleştirilir ve pres mekanizmasıyla yüksek basınç uygulanarak metin kâğıda aktarılır. Harfler sökülüp başka sayfalarda tekrar kullanılabilir.',
    benefits: [
      'Bilginin çok daha geniş kitlelere ulaşmasını sağladı.',
      'Okuryazarlık oranını ve üniversite eğitimini büyüttü.',
      'Bilimsel bulguların hızla doğrulanıp paylaşılmasına imkân verdi.',
      'Gazete, dergi ve modern yayıncılığın doğmasını sağladı.',
    ],
    evolution: [
      { period: '11. Yüzyıl', title: 'Bi Sheng’in Kil Harfleri', description: 'Çin’de ilk hareketli harfli baskı denemeleri yapıldı.' },
      { period: '1377', title: 'Kore’de Jikji', description: 'Metal hareketli harflerle basılan bilinen en eski eser üretildi.' },
      { period: '1440–1455', title: 'Gutenberg Matbaası', description: 'Avrupa’da seri baskı başladı; Gutenberg İncili basıldı.' },
      { period: '19. Yüzyıl – Günümüz', title: 'Rotatif, Ofset ve Dijital Baskı', description: 'Buharlı makinelerden lazer ve 3B yazıcılara ulaşıldı.' },
    ],
    modernUses: [
      'Kitap, dergi, gazete ve ders kitabı basımı',
      'Ambalaj, etiket ve afiş üretimi',
      'Dijital ve ofset endüstriyel baskı',
      '3B baskı (eklemeli imalat) teknolojisinin tarihsel mirası',
    ],
    funFacts: [
      'Matbaanın icadından önce Avrupa’daki tüm kütüphanelerdeki kitap sayısı oldukça sınırlıydı; baskı başladıktan sonraki 50 yılda milyonlarca kitap basıldı.',
      'Osmanlı İmparatorluğu’nda ilk Türk matbaası 1727 yılında İbrahim Müteferrika tarafından kuruldu.',
      'Gutenberg’in kullandığı metal harfler kurşun, kalay ve antimon alaşımından yapıldığı için kolay aşınmıyordu.',
    ],
    sources: [
      { label: 'Türkçe Vikipedi: Matbaa', url: 'https://tr.wikipedia.org/wiki/Matbaa' },
      { label: 'İngilizce Wikipedia: Printing press', url: 'https://en.wikipedia.org/wiki/Printing_press' },
    ],
  },
  {
    slug: 'buhar-makinesi',
    name: 'Buhar Makinesi',
    enName: 'Steam engine',
    date: '1712 (Newcomen) / 1769–1776 (Watt iyileştirmesi)',
    yearSort: 1769,
    era: 'sanayi-devrimi',
    newspaperEra: '1450-1800',
    category: 'Enerji ve Sanayi',
    isDiscoveryOrInvention: 'İcat',
    discoveryVsInventionNote:
      'Suyun ısınınca buhara dönüşüp genleşmesi fiziksel bir keşiftir; bu genleşmeyi piston ve çarklarla mekanik güce çeviren sistem ise bir icattır.',
    inventor: 'Thomas Savery, Thomas Newcomen ve James Watt (çok aşamalı gelişim)',
    contributorsNote:
      'Antik İskenderiye’de Heron buharla dönen aeolipile düzeneğini tasarlamıştı. 1698’de Thomas Savery ilk buharlı pompayı, 1712’de Thomas Newcomen ilk pratik pistonlu buhar makinesini yaptı. James Watt ise 1769’da ayrı yoğunlaştırıcıyı ekleyerek yakıt verimliliğini katladı ve Sanayi Devrimi’ni ateşledi.',
    origin: 'İngiltere ve İskoçya (Birleşik Krallık)',
    shortDescription:
      'Isı enerjisini mekanik harekete dönüştürerek fabrikaların, trenlerin ve buharlı gemilerin çağını başlatan motor.',
    purpose:
      'İlk olarak kömür madenlerinde biriken suyu pompalamak için geliştirildi; ardından tekstil fabrikalarını, değirmenleri, lokomotifleri ve gemileri çalıştırmakta kullanıldı.',
    howDeveloped:
      'Newcomen’in makinesi büyük miktarda kömür tüketiyordu çünkü silindir her çevrimde ısınıp soğuyordu. James Watt, buharı ayrı bir yoğunlaştırıcı haznede soğutarak enerji kaybını ciddi oranda azalttı ve dönme hareketi üreten dişli mekanizmaları ekledi. Böylece buhar makinesi maden dışındaki her fabrikaya girebildi.',
    howItWorks:
      'Kömür veya başka bir yakıtla kazandaki su ısıtılır ve yüksek basınçlı buhar elde edilir. Buhar silindire girdiğinde pistonu iter; pistonun ileri-geri hareketi biyel kolu ve krank mekanizmasıyla dönme hareketine çevrilir. İşini tamamlayan buhar yoğunlaştırıcıda suya dönüştürülerek döngü sürdürülür.',
    benefits: [
      'Kas, rüzgâr ve akarsu gücüne bağımlılığı azaltarak üretimi büyüttü.',
      'Demiryolları ve buharlı gemilerle küresel ulaşımı hızlandırdı.',
      'Sanayi Devrimi’nin temel enerji kaynağı oldu.',
      'Termodinamik biliminin gelişmesini tetikledi.',
    ],
    evolution: [
      { period: 'MS 1. Yüzyıl', title: 'Heron’un Aeolipile’i', description: 'Buhar gücünün dönme hareketi üretebildiğini gösteren erken düzenek.' },
      { period: '1712', title: 'Newcomen Motoru', description: 'Madenlerden su pompalamak için kullanıldı.' },
      { period: '1769–1776', title: 'James Watt Geliştirmesi', description: 'Ayrı yoğunlaştırıcı sayesinde verim arttı, sanayide yaygınlaştı.' },
      { period: '19. Yüzyıl – Günümüz', title: 'Lokomotifler ve Buhar Türbinleri', description: 'Modern elektrik santrallerinde hâlâ buhar türbinleri kullanılıyor.' },
    ],
    modernUses: [
      'Termik, nükleer ve jeotermal elektrik santrallerindeki buhar türbinleri',
      'Endüstriyel tesislerde yüksek basınçlı buhar enerjisi',
      'Tarihî ve turistik buharlı trenler ile gemiler',
      'Termodinamik ve enerji mühendisliği eğitimi',
    ],
    funFacts: [
      'James Watt, makinelerinin gücünü atların gücüyle karşılaştırmak için “beygir gücü (horsepower)” kavramını yaygınlaştırdı.',
      'İlk buharlı lokomotiflerin hızı saatte birkaç kilometreyle sınırlıydı, ancak dönemin insanları için çok etkileyiciydi.',
      'Elektrik üretiminin büyük bir kısmı günümüzde hâlâ buharın türbin kanatlarını döndürmesi prensibiyle çalışır.',
    ],
    sources: [
      { label: 'Türkçe Vikipedi: Buhar makinesi', url: 'https://tr.wikipedia.org/wiki/Buhar_makinesi' },
      { label: 'İngilizce Wikipedia: Steam engine', url: 'https://en.wikipedia.org/wiki/Steam_engine' },
    ],
  },
  {
    slug: 'telefon',
    name: 'Telefon',
    enName: 'Telephone',
    date: '1876 (ilk patent)',
    yearSort: 1876,
    era: 'sanayi-devrimi',
    newspaperEra: '1800-1950',
    category: 'İletişim',
    isDiscoveryOrInvention: 'İcat',
    discoveryVsInventionNote:
      'Ses dalgalarının titreşim olması ve elektrik akımının tellerde ilerlemesi bilimsel keşiflerdir; sesi elektrik sinyaline çevirip uzakta yeniden sese dönüştüren telefon ise bir icattır.',
    inventor: 'Alexander Graham Bell (katkı sağlayanlar: Antonio Meucci, Elisha Gray)',
    contributorsNote:
      'Alexander Graham Bell 1876’da ilk ABD patentini aldı. Ancak İtalyan mucit Antonio Meucci daha önce benzer bir düzenek (“teletrofono”) geliştirmiş, Elisha Gray de aynı gün patent başvurusuna yakın bir bildirimde bulunmuştur. ABD Kongresi 2002’de Meucci’nin katkısını resmen tanımıştır.',
    origin: 'ABD ve Kanada (Bell İskoç asıllıdır)',
    shortDescription:
      'İnsan sesini elektrik sinyalleriyle uzak mesafelere anında ileterek küresel iletişimi değiştiren icat.',
    purpose:
      'Sadece mors alfabesiyle yazılı mesaj gönderebilen telgrafın ötesine geçip insanların uzak mesafeden doğrudan sesle konuşabilmesini sağlamak.',
    howDeveloped:
      'Önce telgraf hatlarında birden fazla mesajı aynı anda iletme çalışmaları yapıldı. Bell, ses titreşimlerinin bir diyaframı hareket ettirerek elektrik akımını değiştirebileceğini gösterdi. Sonraki yıllarda santraller, çevirmeli ve tuşlu telefonlar, 1973’te ilk taşınabilir cep telefonu denemesi ve 2000’lerde akıllı telefonlar ortaya çıktı.',
    howItWorks:
      'Konuşulduğunda ses dalgaları mikrofondaki ince diyaframı titreştirir. Bu titreşimler değişken elektrik sinyallerine dönüştürülür ve kablo ya da kablosuz ağ üzerinden karşı tarafa iletilir. Karşıdaki hoparlör bu sinyalleri tekrar titreşime çevirerek sesi yeniden oluşturur.',
    benefits: [
      'Uzak mesafedeki insanların anında iletişim kurmasını sağladı.',
      'Acil durum, sağlık ve güvenlik hizmetlerini çok daha hızlı hâle getirdi.',
      'Ticaret ve diplomasi süreçlerini hızlandırdı.',
      'Modern mobil iletişimin ve akıllı telefon çağının temelini attı.',
    ],
    evolution: [
      { period: '1876', title: 'İlk Patentli Telefon', description: 'Bell, sesin tel üzerinden aktarımını patentledi.' },
      { period: '1890’lar–1960’lar', title: 'Santralli ve Çevirmeli Telefonlar', description: 'Evlerde ve iş yerlerinde yaygınlaştı.' },
      { period: '1973–1990’lar', title: 'Cep Telefonu', description: 'Kablodan bağımsız mobil iletişim başladı.' },
      { period: '2007 – Günümüz', title: 'Akıllı Telefonlar', description: 'Kamera, internet ve bilgisayarı tek cihazda birleştirdi.' },
    ],
    modernUses: [
      'Sesli ve görüntülü görüşme',
      'İnternet erişimi, eğitim ve uzaktan çalışma',
      'Acil yardım çağrıları ve navigasyon',
      'Bankacılık, fotoğrafçılık ve günlük bilgi erişimi',
    ],
    funFacts: [
      'Alexander Graham Bell, telefonun ilk görüşmelerinde “Ahoy!” kelimesinin kullanılmasını önermişti; “Hello” kelimesini ise Thomas Edison yaygınlaştırdı.',
      'Bell’in annesi ve eşi işitme engelliydi; bu durum onun ses ve işitme teknolojilerine ilgi duymasında büyük rol oynadı.',
      '1876’dan günümüze sabit telefon hatlarından milyarlarca akıllı telefona ulaşıldı.',
    ],
    sources: [
      { label: 'Türkçe Vikipedi: Telefon', url: 'https://tr.wikipedia.org/wiki/Telefon' },
      { label: 'İngilizce Wikipedia: Telephone', url: 'https://en.wikipedia.org/wiki/Telephone' },
    ],
  },
  {
    slug: 'elektrikli-ampul',
    name: 'Elektrikli Ampul',
    enName: 'Incandescent light bulb',
    date: '1879 (ticari olarak uzun ömürlü sürüm)',
    yearSort: 1879,
    era: 'sanayi-devrimi',
    newspaperEra: '1800-1950',
    category: 'Enerji ve Günlük Yaşam',
    isDiscoveryOrInvention: 'İcat',
    discoveryVsInventionNote:
      'Elektriğin bir telden geçerken ısı ve ışık yayması fiziksel bir keşiftir; bu etkiyi vakumlu cam balon içinde uzun ömürlü, güvenli bir aydınlatma aracına dönüştürmek icattır.',
    inventor: 'Thomas Edison ve Joseph Swan (öncüleri: Humphry Davy, Warren de la Rue)',
    contributorsNote:
      'Ampulü tek başına bir kişi icat etmedi. 19. yüzyıl boyunca Humphry Davy, Warren de la Rue, Heinrich Göbel ve özellikle İngiltere’de Joseph Swan önemli çalışmalar yaptı. Thomas Edison ve ekibi 1879’da karbonize bambu/pamuk filaman, yüksek vakum ve elektrik dağıtım ağıyla ticari olarak pratik ampulü yaygınlaştırdı.',
    origin: 'ABD ve İngiltere',
    shortDescription:
      'Geceyi güvenli ve temiz ışıkla aydınlatarak çalışma, eğitim ve şehir yaşamını kökten dönüştüren buluş.',
    purpose:
      'Duman çıkaran, yangın riski taşıyan ve çabuk biten mum, gaz lambası ve yağ kandillerinin yerine güvenli, parlak ve sürekli elektrikli aydınlatma sağlamak.',
    howDeveloped:
      'İlk elektrikli lamba denemelerinde filamanlar birkaç dakika içinde yanıp kopuyordu. Edison’un laboratuvarı binlerce farklı malzemeyi deneyerek oksijeni alınmış cam ampul içinde saatlerce parlayabilen karbon filamanı buldu. Sonradan tungsten filamanlı ampuller, ardından floresan ve günümüzde çok daha verimli LED lambalar geliştirildi.',
    howItWorks:
      'Klasik akkor ampulde elektrik akımı ince tungsten telden (filaman) geçer. Telin direnci yüksek olduğu için çok ısınır ve akkor hâle gelerek ışık yayar. Cam balonun içinde oksijen bulunmadığı (veya asal gaz olduğu) için tel hemen yanıp kül olmaz.',
    benefits: [
      'Yangın ve duman riski yüksek gaz lambalarının yerini aldı.',
      'Gece saatlerinde eğitim, okuma ve üretim yapmayı kolaylaştırdı.',
      'Şehir sokaklarını daha güvenli hâle getirdi.',
      'Modern elektrik şebekelerinin evlere ulaşmasını hızlandırdı.',
    ],
    evolution: [
      { period: '1802', title: 'Ark Lambası Deneyi', description: 'Humphry Davy elektrikle ilk parlak ışık kaynağını gösterdi.' },
      { period: '1878–1879', title: 'Swan ve Edison Ampulleri', description: 'Uzun ömürlü vakumlu karbon filamanlı ampuller üretildi.' },
      { period: '1900’ler', title: 'Tungsten Filaman', description: 'Daha parlak ve dayanıklı akkor ampuller yaygınlaştı.' },
      { period: '2000’ler – Günümüz', title: 'LED Aydınlatma', description: 'Çok daha az enerji harcayan ve uzun ömürlü LED ampuller öne çıktı.' },
    ],
    modernUses: [
      'Ev, okul, hastane ve ofis aydınlatması',
      'Sokak lambaları ve trafik ışıkları',
      'Araç farları ve stüdyo aydınlatmaları',
      'Akıllı ev sistemlerinde renk ve parlaklık ayarlı LED’ler',
    ],
    funFacts: [
      'ABD’nin Kaliforniya eyaletinde bulunan “Centennial Light” ampulü 1901’den beri neredeyse kesintisiz yanmasıyla ünlüdür.',
      'Klasik akkor ampuller enerjisinin büyük kısmını ısıya, yalnızca küçük bir kısmını ışığa çevirir; LED ampuller ise çok daha verimlidir.',
      'Edison’un en büyük katkısı yalnızca ampul değil, onu evlere bağlayan eksiksiz elektrik dağıtım sistemiydi.',
    ],
    sources: [
      { label: 'Türkçe Vikipedi: Ampul', url: 'https://tr.wikipedia.org/wiki/Ampul' },
      { label: 'İngilizce Wikipedia: Incandescent light bulb', url: 'https://en.wikipedia.org/wiki/Incandescent_light_bulb' },
    ],
  },
  {
    slug: 'ucak',
    name: 'Uçak',
    enName: 'Airplane',
    date: '17 Aralık 1903',
    yearSort: 1903,
    era: '20-yuzyil',
    newspaperEra: '1800-1950',
    category: 'Ulaşım',
    isDiscoveryOrInvention: 'İcat',
    discoveryVsInventionNote:
      'Havanın kaldırma kuvveti ve aerodinamik yasaları doğanın keşfedilen özellikleridir; motor, kanat ve kontrol yüzeylerini birleştirip kontrollü uçan araç yapmak icattır.',
    inventor: 'Orville ve Wilbur Wright (Wright Kardeşler)',
    contributorsNote:
      'Uçuş fikri yüzyıllar boyunca Leonardo da Vinci’nin çizimlerinden Hezarfen Ahmed Çelebi’nin anlatılarına ve Otto Lilienthal’in planör uçuşlarına kadar pek çok kişinin çalışmasına dayanır. İlk motorlu, kontrollü ve insanlı uçuşu 17 Aralık 1903’te Wright Kardeşler gerçekleştirmiştir.',
    origin: 'Kitty Hawk, Kuzey Karolina, ABD',
    shortDescription:
      'İnsanlığı gökyüzüyle buluşturarak kıtalar arası yolculuğu haftalardan saatlere indiren havacılık devrimi.',
    purpose:
      'İnsanın doğadaki kuşların uçuşunu örnek alarak kontrollü, güvenli ve motorlu biçimde havada yol alabilmesini sağlamak.',
    howDeveloped:
      'Wright Kardeşler, bisiklet ustası olarak edindikleri denge ve mühendislik bilgisiyle rüzgâr tünelinde yüzlerce kanat profili test etti. Kanat bükme sistemiyle dönüş ve denge kontrolünü çözdüler. 1903’te “Wright Flyer” 12 saniyede 36 metre uçtu. İlerleyen on yıllarda metal gövdeler, jet motorları ve bilgisayarlı uçuş kontrol sistemleri geliştirildi.',
    howItWorks:
      'Motorlar ve pervaneler (veya jet türbinleri) uçağı ileri doğru iter. Hava, özel eğimli kanatların altından ve üstünden farklı hızlarda akar; bu basınç farkı uçağı yukarı kaldıran taşıma kuvvetini (lift) oluşturur. Pilot, kanatçık ve kuyruk dümenleriyle uçağın yönünü, yüksekliğini ve dengesini yönetir.',
    benefits: [
      'Uzak ülkeler ve kıtalar arası seyahati çok hızlı hâle getirdi.',
      'Acil yardım, organ nakli ve yangın söndürme görevlerinde hayat kurtardı.',
      'Küresel ticaret ve kültür alışverişini büyüttü.',
      'Uzay teknolojilerinin gelişmesine zemin hazırladı.',
    ],
    evolution: [
      { period: '1890’lar', title: 'Planör Denemeleri', description: 'Otto Lilienthal aerodinamik denge üzerine kritik veriler topladı.' },
      { period: '1903', title: 'Wright Flyer', description: 'İlk kontrollü, motorlu ve insanlı uçuş gerçekleşti.' },
      { period: '1930’lar–1950’ler', title: 'Metal Gövde ve Jet Motoru', description: 'Yolcu uçakları daha hızlı, yüksek ve güvenli hâle geldi.' },
      { period: 'Günümüz', title: 'Kompozit ve İnsansız Hava Araçları', description: 'Yakıt tasarruflu dev uçaklar ve otonom İHA’lar kullanılıyor.' },
    ],
    modernUses: [
      'Ticari yolcu ve kargo taşımacılığı',
      'Yangın söndürme, arama kurtarma ve hava ambulansı',
      'Bilimsel gözlem ve haritalama',
      'İnsansız hava araçları (İHA) ile tarım ve fotoğrafçılık',
    ],
    funFacts: [
      'Wright Kardeşler’in ilk uçuşu sadece 12 saniye sürmüş ve 36 metre mesafe katetmiştir — bu mesafe modern bir yolcu uçağının kanat açıklığından bile kısadır!',
      'Aynı gün yaptıkları dördüncü uçuşta 59 saniyede 260 metreye ulaşmayı başardılar.',
      'Modern uçakların kokpitinde kullanılan üç eksenli kontrol fikri (yalpa, yunuslama, sapma) Wright Kardeşler’in mirasıdır.',
    ],
    sources: [
      { label: 'Türkçe Vikipedi: Uçak', url: 'https://tr.wikipedia.org/wiki/U%C3%A7ak' },
      { label: 'İngilizce Wikipedia: Wright brothers', url: 'https://en.wikipedia.org/wiki/Wright_brothers' },
    ],
  },
  {
    slug: 'bilgisayar',
    name: 'Bilgisayar',
    enName: 'Computer',
    date: '1930’lar–1946 (elektronik programlanabilir)',
    yearSort: 1945,
    era: '20-yuzyil',
    newspaperEra: '1800-1950',
    category: 'Bilgi İşlem',
    isDiscoveryOrInvention: 'İcat',
    discoveryVsInventionNote:
      'Matematiksel mantık ve elektrik akımı özellikleri keşfedilmiş ilkelerdir; bu ilkelerle veri işleyen ve program çalıştıran makineyi tasarlamak ise bir icattır.',
    inventor: 'Çok sayıda öncü: Charles Babbage, Ada Lovelace, Alan Turing, John von Neumann',
    contributorsNote:
      'Tek bir mucidi yoktur. Charles Babbage mekanik hesaplama makinesi tasarladı, Ada Lovelace ilk algoritmalardan birini yazdı, Alan Turing modern bilgisayar kuramını kurdu, Konrad Zuse, Tommy Flowers ve ENIAC ekibi (J. Presper Eckert ve John Mauchly) ilk programlanabilir makineleri geliştirdi.',
    origin: 'İngiltere, Almanya ve ABD',
    shortDescription:
      'Karmaşık hesaplamaları saniyeler içinde yaparak bilim, iletişim ve günlük yaşamın dijital çağını başlatan makine.',
    purpose:
      'İlk olarak uzun süren matematiksel tabloları, bilimsel hesaplamaları ve şifre çözme işlemlerini hatasız ve hızlı biçimde gerçekleştirmek için geliştirildi.',
    howDeveloped:
      'Mekanik dişli hesap makinelerinden vakum tüplü dev odaları kaplayan ENIAC’a (1945), oradan 1947’de icat edilen transistöre ve 1958’de geliştirilen entegre devreye (mikroçipe) geçildi. 1970’lerde kişisel bilgisayarlar (PC) evlere girdi; günümüzde ceplerimizde eski süper bilgisayarlardan milyonlarca kat güçlü cihazlar taşıyoruz.',
    howItWorks:
      'Bilgisayarlar tüm bilgileri 0 ve 1’lerden oluşan ikili sayı sistemiyle temsil eder. İşlemci (CPU) milyarlarca küçük anahtar olan transistörler sayesinde bu sayıları hızla işler. Bellek (RAM) geçici verileri, depolama birimleri (SSD) kalıcı verileri tutar; yazılımlar donanıma ne yapacağını söyler.',
    benefits: [
      'Bilimsel araştırmaları, hava tahminlerini ve tıp teşhislerini hızlandırdı.',
      'Eğitime, bilgiye ve üretime erişimi kolaylaştırdı.',
      'Mühendislik, tasarım ve uzay keşiflerinde karmaşık simülasyonları mümkün kıldı.',
      'İnternet ve yapay zekâ teknolojilerinin temel altyapısını oluşturdu.',
    ],
    evolution: [
      { period: '1837', title: 'Analitik Makine Tasarımı', description: 'Babbage programlanabilir mekanik bilgisayar fikrini ortaya attı.' },
      { period: '1936', title: 'Turing Makinesi Kuramı', description: 'Alan Turing genel amaçlı hesaplamanın matematiksel modelini çizdi.' },
      { period: '1945', title: 'ENIAC', description: 'Oda büyüklüğündeki ilk genel amaçlı elektronik bilgisayarlardan biri çalıştı.' },
      { period: '1970’ler – Günümüz', title: 'Mikroişlemciler ve Yapay Zekâ', description: 'Kişisel bilgisayarlar, dizüstüler ve akıllı cihazlar hayatın merkezinde.' },
    ],
    modernUses: [
      'Eğitim, araştırma ve yazılım geliştirme',
      'Sağlık görüntüleme, ameliyat robotları ve ilaç tasarımı',
      'İletişim, bankacılık ve e-ticaret',
      'Yapay zekâ, oyun, tasarım ve uzay görevleri',
    ],
    funFacts: [
      '1945’te tamamlanan ENIAC yaklaşık 27 ton ağırlığındaydı ve bir odanın tamamını kaplıyordu.',
      'Bilgisayarlarda kullanılan “bug (böcek)” terimi, 1947’de Harvard Mark II bilgisayarına sıkışan gerçek bir güve bulunduğunda popülerleşmiştir.',
      'Ada Lovelace, bilgisayarlar henüz üretilmemişken makinelerin yalnızca sayı değil müzik ve sembol de işleyebileceğini öngörmüştür.',
    ],
    sources: [
      { label: 'Türkçe Vikipedi: Bilgisayar', url: 'https://tr.wikipedia.org/wiki/Bilgisayar' },
      { label: 'İngilizce Wikipedia: Computer', url: 'https://en.wikipedia.org/wiki/Computer' },
    ],
  },
  {
    slug: 'internet',
    name: 'İnternet',
    enName: 'Internet',
    date: '1969 (ARPANET) / 1989 (World Wide Web)',
    yearSort: 1969,
    era: '20-yuzyil',
    newspaperEra: '1950-2000',
    category: 'İletişim ve Bilgi',
    isDiscoveryOrInvention: 'İcat',
    discoveryVsInventionNote:
      'Elektromanyetik dalgalar ve ışık iletiminin fiziksel kuralları keşiftir; milyonlarca bilgisayarı ortak protokollerle birbirine bağlayan küresel ağ mimarisi ise bir icattır.',
    inventor: 'Vint Cerf, Bob Kahn, Tim Berners-Lee ve çok sayıda ağ mühendisi',
    contributorsNote:
      'İnternet tek bir kişi tarafından icat edilmemiştir. Paul Baran ve Donald Davies paket anahtarlama fikrini geliştirdi, 1969’da ARPANET kuruldu, Vint Cerf ve Bob Kahn TCP/IP protokollerini tasarladı. Tim Berners-Lee ise 1989’da CERN’de World Wide Web’i (WWW) icat ederek interneti herkesin kolayca kullanabileceği hâle getirdi.',
    origin: 'ABD (ARPANET) ve İsviçre/Avrupa (CERN – WWW)',
    shortDescription:
      'Dünyanın dört bir yanındaki bilgisayarları ve insanları birbirine bağlayan küresel bilgi ve iletişim ağı.',
    purpose:
      'Araştırma kurumlarının ve üniversitelerin bilgilerini, bilgisayar kaynaklarını ve mesajlarını güvenilir bir ağ üzerinden paylaşabilmesini sağlamak.',
    howDeveloped:
      '1969’da dört üniversitenin bağlandığı ARPANET ile başladı. 1970’lerde TCP/IP protokolleri farklı ağların birleşmesini sağladı ve “ağların ağı” anlamındaki İnternet ortaya çıktı. 1989’da World Wide Web, HTML ve web tarayıcılarıyla 1990’larda evlere hızla yayıldı. Fiber optik kablolar ve 5G ile veri hızı katlandı.',
    howItWorks:
      'Bir bilgi (yazı, fotoğraf veya video) internetten gönderilirken küçük “paketlere” bölünür. Her pakette hedef IP adresi bulunur. Yönlendiriciler (router) bu paketleri fiber optik kablolar, denizaltı hatları veya kablosuz ağlar üzerinden en uygun yolla hedef cihaza ulaştırır ve cihaz paketleri yeniden birleştirir.',
    benefits: [
      'Dünya genelinde bilgiye ve eğitime saniyeler içinde erişim sağladı.',
      'Bilimsel iş birliğini ve açık kaynak kültürünü büyüttü.',
      'Uzaktan çalışma, e-ticaret ve anlık iletişimi mümkün kıldı.',
      'İnsanların farklı kültürleri tanımasını kolaylaştırdı.',
    ],
    evolution: [
      { period: '1969', title: 'ARPANET', description: 'İlk paket anahtarlamalı ağ bağlantısı kuruldu.' },
      { period: '1983', title: 'TCP/IP Standartlaşması', description: 'Modern internetin ortak dili kabul edildi.' },
      { period: '1989–1991', title: 'World Wide Web (WWW)', description: 'Tim Berners-Lee web sayfalarını ve bağlantıları kullanıma sundu.' },
      { period: '2000’ler – Günümüz', title: 'Mobil İnternet ve Bulut Bilişim', description: 'Fiber optik, akıllı cihazlar ve yapay zekâ hizmetleri yaygınlaştı.' },
    ],
    modernUses: [
      'Web siteleri, çevrim içi ansiklopediler ve eğitim platformları',
      'Video görüşme, e-posta ve anlık mesajlaşma',
      'Bulut depolama, yazılım güncellemeleri ve yapay zekâ servisleri',
      'Bankacılık, kamu hizmetleri ve nesnelerin interneti (IoT)',
    ],
    funFacts: [
      'İnternet trafiğinin çok büyük bir bölümü uydulardan değil, okyanus tabanına döşenmiş dev fiber optik kablolardan geçer.',
      'Tim Berners-Lee, World Wide Web’i patentlemeyip ücretsiz olarak tüm insanlığın kullanımına sundu.',
      'ARPANET üzerinden 1969’da gönderilen ilk mesaj “LOGIN” olacaktı ancak sistem “LO” harflerinden sonra çöktü.',
    ],
    sources: [
      { label: 'Türkçe Vikipedi: İnternet', url: 'https://tr.wikipedia.org/wiki/%C4%B0nternet' },
      { label: 'İngilizce Wikipedia: Internet', url: 'https://en.wikipedia.org/wiki/Internet' },
    ],
  },
];

export function getInventionBySlug(slug) {
  return FEATURED_INVENTIONS.find((item) => item.slug === slug) || null;
}

export function getEraInfo(eraId) {
  return ERAS.find((e) => e.id === eraId) || ERAS[0];
}

export function getNewspaperEraKey(yearSort) {
  const year = Number(yearSort);
  if (!Number.isFinite(year)) return '1800-1950';
  if (year < -3000) return 'tarih-oncesi';
  if (year < 500) return 'antik-cag';
  if (year < 1450) return 'orta-cag';
  if (year < 1800) return '1450-1800';
  if (year < 1950) return '1800-1950';
  if (year < 2000) return '1950-2000';
  return '2000-sonrasi';
}

export const NEWSPAPER_ERA_LABELS = {
  'tarih-oncesi': 'Tarih Öncesi – Taş ve Mağara Yazıtı',
  'antik-cag': 'Antik Çağ – Papirüs Kaydı',
  'orta-cag': 'Orta Çağ – Parşömen El Yazması',
  '1450-1800': '1450–1800 – Erken Matbaa Baskısı',
  '1800-1950': '1800–1950 – Klasik Siyah-Beyaz Gazete',
  '1950-2000': '1950–2000 – Modern Basılı Gazete',
  '2000-sonrasi': '2000 ve Sonrası – Dijital Haber Platformu',
};
