import {
  BlackwaterApproach,
  CampRole,
  GangMember,
  MemberId,
  PersistedCampState,
} from '../types/story';

export const HERO_CAMP_IMAGE = '/src/assets/images/hero_camp_1882_1798249527433.jpg';

export const GANG_MEMBERS: GangMember[] = [
  {
    id: 'arthur',
    name: 'Arthur Morgan',
    nickname: 'Genç Kan',
    birthYear: 1863,
    age1899: 36,
    age1882: 19,
    age1885: 22,
    joinDateLabel: 'Eylül 1877',
    joinAgeLabel: '14 yaşında · İlk yetiştirilen üye',
    joinSummary:
      'Sokaklarda tek başına kaldığı günlerde Dutch ve Hosea tarafından bulundu; okumayı da nişancılığı da burada öğrendi.',
    joinStory:
      'Annesini küçük yaşta kaybettikten ve suçlu babası Lyle Morgan’la zorlu geçen çocukluğunun ardından 1877 Eylülünde henüz on dört yaşındayken sokaklarda tek başına hayatta kalmaya çalışıyordu. Bir akşam ahır arkasında ateş yakmaya uğraşırken Dutch ve Hosea onu fark etti. Dutch ona kalacak bir çadır ve bir aile fikri verdi, Hosea ise eline ilk defterini tutuşturup okuma yazmayı ve etrafı sessizce ölçmeyi öğretti.',
    pastEvents: [
      {
        dateLabel: 'Eylül 1877',
        title: 'İlk Defter ve İlk Altıpatlar',
        detail:
          'Kampa kabul edildiği ilk hafta Hosea’dan okuma yazma ve not tutmayı, Dutch’tan at terbiyesi ve nişan almayı öğrenmeye başladı.',
      },
      {
        dateLabel: '1879 Sonbaharı',
        title: 'Kettering Köprüsü Koruma Ateşi',
        detail:
          'On altı yaşındayken Kettering çıkışında takipçilerin atlarını oyalayıp Dutch ile Hosea’nın ganimetle köprüyü geçmesini tek başına sağladı.',
      },
      {
        dateLabel: '1881 Kışı',
        title: 'Kar Fırtınasında Kayıp Erzak Arabası',
        detail:
          'Tipi altında izi silinen erzak vagonunu üç gün tek başına takip edip kampı kış ortasında açlıktan kurtardı.',
      },
    ],
    portraitUrl: '/assets/aistudio/image_bc8f5396.png',
    archetype: 'Baş Anlatıcı ve Güvenilir Sağ Kol',
    summary:
      'Henüz on dokuz yaşında ama sırtında sokakların ve soğuk gecelerin ağırlığını taşıyor. Dutch onu bir baba gibi görüp yetiştiriyor, Hosea ise ona kalem tutmayı ve susup dinlemeyi öğretiyor.',
    arthurNote:
      'Ellerim hala biraz aceleci ama gözlerim artık eskisinden daha çabuk ölçüyor. Dutch büyük bir şeyden bahsediyor; Hosea ise önce ateşin sönmemesini söylüyor.',
    campfireQuote:
      '“Bu tepeden bakınca Blackwater ışıkları sadece para gibi parlıyor. Oysa yakına inince her ışığın arkasında bir şerif var.”',
    traits: ['Gözlemci', 'Sadık', 'Hızlı Öğrenen', 'İnatçı'],
    recommendedRoleIds: ['enforcer', 'left_hand', 'camp_guard', 'scout', 'quartermaster'],
    cautionRoleIds: ['leader'],
    defaultRoleId: 'enforcer',
    defaultDutyNote: 'Kamp çevresinin emniyeti, gece nöbeti ve Blackwater yolunun sessiz takibi.',
    relationships: [
      { targetName: 'Dutch', dynamic: 'Usta-çırak ve derin bir aile bağı; Dutch’ın her cümlesini tartıyor.' },
      { targetName: 'Hosea', dynamic: 'Sesini yükseltmeden öğreten tek akıl hocası.' },
      { targetName: 'Micah', dynamic: 'İlk günden beri gözünün tutmadığı, sabırsız ve tehlikeli bir yabancı.' },
    ],
  },
  {
    id: 'dutch',
    name: 'Dutch van der Linde',
    nickname: 'Hatip',
    birthYear: 1855,
    age1899: 44,
    age1882: 27,
    age1885: 30,
    joinDateLabel: 'İlkbahar 1876',
    joinAgeLabel: '21 yaşında · Kurucu',
    joinSummary:
      'Chicago yolundaki bir handa Hosea ile birbirini soymaya çalışırken çetenin temelini attı.',
    joinStory:
      '1876 ilkbaharında henüz yirmi bir yaşındayken Chicago’ya giden taşra yolunda Hosea Matthews ile karşılaştı. İkisi de aynı gece birbirinin cep saatini ve çantasını çalmaya çalışırken yakalandı; kavga etmek yerine kahkaha atıp ortak olmaya karar verdiler. Dutch’ın büyük idealleri ve ikna gücü, çeteyi sıradan bir haydut grubundan “özgür kanunsuzlar” kardeşliğine dönüştürdü.',
    pastEvents: [
      {
        dateLabel: 'İlkbahar 1876',
        title: 'Chicago Yolu Kavşağı Anlaşması',
        detail:
          'Birbirini soymaya çalışan iki açıkgöz, sabaha kadar kamp ateşinde konuşup Van der Linde ortaklığının ilk sözünü verdi.',
      },
      {
        dateLabel: '1879 Sonbaharı',
        title: 'Kettering Bankası Vurgunu',
        detail:
          'Ohio’da tek kurşun sıkmadan üç bin doların üzerinde altın ve tahville çıkarak çetenin adını ilk kez duyurdu.',
      },
      {
        dateLabel: '1882 Yaz Sonu',
        title: 'Blackwater Hedefinin Seçilmesi',
        detail:
          'Batı sınırına indiklerinde feribot iskelelerindeki yüksek nakit trafiğini görüp tüm ekibi sırt tepesine topladı.',
      },
    ],
    portraitUrl: '/assets/aistudio/image_b8c94ce6.png',
    archetype: 'Kurucu Lider ve Fikir Babası',
    summary:
      'Yirmi yedi yaşında karizması ve keskin diliyle çevresindekileri bir arada tutuyor. Henüz acımasızlaşmamış; özgürlük, onur ve yeni bir düzen hayali kampın ateşini diri tutuyor.',
    arthurNote:
      'Dutch konuştuğunda dört kişilik bir kamp bile koca bir ordu gibi hissediliyor. Sorun şu ki bazen o hayalin bedelini hesaplarken gözleri parlıyor.',
    campfireQuote:
      '“Acelemiz yok, Arthur. Şimdilik dinleneceğiz. Ama Blackwater günü geldiğinde dünyaya kimin hür olduğunu göstereceğiz.”',
    traits: ['Karizmatik', 'İkna Edici', 'Hırslı', 'Korumacı'],
    recommendedRoleIds: ['leader', 'diplomat'],
    cautionRoleIds: ['gunslinger'],
    defaultRoleId: 'leader',
    defaultDutyNote: 'Çete içi disiplini sağlamak, büyük planın çerçevesini çizmek ve morali yüksek tutmak.',
    relationships: [
      { targetName: 'Arthur', dynamic: 'En güvendiği genç adam; onun omuzlarına gelecekteki liderliği bırakmaya hazır.' },
      { targetName: 'Hosea', dynamic: 'Eski dostu ve tek dengeleyici sesi; fikir ayrılıklarında bile ona saygı duyuyor.' },
      { targetName: 'Micah', dynamic: 'Gözü kara cesaretini ilginç buluyor ama Hosea’nın uyarılarını da duyuyor.' },
    ],
  },
  {
    id: 'hosea',
    name: 'Hosea Matthews',
    nickname: 'Tilki',
    birthYear: 1844,
    age1899: 55,
    age1882: 38,
    age1885: 38,
    joinDateLabel: 'İlkbahar 1876',
    joinAgeLabel: '32 yaşında · Kurucu Ortak',
    joinSummary:
      'Chicago yolunda genç Dutch’la denk geldikten sonra kaba kuvveti akıl ve kılık değiştirmeyle dengeleyen kurucu ortak oldu.',
    joinStory:
      '1876 yılında otuz iki yaşındayken tiyatro dolandırıcılığı ve sahte tapu işleriyle tek başına dolaşıyordu. Chicago yakınlarındaki handa kendisinden on bir yaş küçük Dutch’ın kendi cebine uzandığını fark edince onu terslemek yerine masasına oturttu. O gece kurulan ortaklıkta işin hesap kitap, istihbarat ve silahsız kaçış tarafını üstlendi.',
    pastEvents: [
      {
        dateLabel: 'İlkbahar 1876',
        title: 'Kurucu Ortaklığın İlanı',
        detail:
          'Dutch’ın kontrolsüz öfkesini ve cüretini büyük soygun planlarına yönlendiren akıl hocası haline geldi.',
      },
      {
        dateLabel: '1878 Yazı',
        title: 'St. Louis Tiyatro ve Hisse Oyunu',
        detail:
          'Kendini demiryolu müfettişi diye tanıtıp zengin tüccarlara sahte arazi hisseleri satarak ekibin ilk atlarını aldı.',
      },
      {
        dateLabel: '1880 İlkbaharı',
        title: 'Deer Creek Kuşatmasından Tek Kurşunsuz Çıkış',
        detail:
          'Kampı basan iki eyalet şerifini gezgin vaiz rolüyle yanılıp tüm ekibi at sırtında sessizce öbür vadiye geçirdi.',
      },
    ],
    portraitUrl: '/assets/aistudio/image_17014acd.png',
    archetype: 'Baş Stratejist ve Usta Dolandırıcı',
    summary:
      'Otuz sekiz yaşında çetenin en tecrübeli ismi. Silah patlamadan çözülebilen her işi kaba kuvvete tercih eder. Blackwater planının en kritik açıklarını herkesten önce o görüyor.',
    arthurNote:
      'Hosea eline kalemi alıp haritaya baktığında koca bir kasaba bir anda satranç tahtasına dönüyor. Dutch’ı yavaşlatabilen tek kişi o.',
    campfireQuote:
      '“İyi soygun gürültüyle değil, kimse cüzdanının eksildiğini anlamadan atlara binildiğinde biter.”',
    traits: ['Soğukkanlı', 'Zeki', 'Sabırlı', 'Tedbirli'],
    recommendedRoleIds: ['strategist', 'diplomat', 'quartermaster'],
    cautionRoleIds: ['gunslinger'],
    defaultRoleId: 'strategist',
    defaultDutyNote: 'Defter tutmak, kasaba dedikodularını toplamak ve çıkış rotalarını hesaplamak.',
    relationships: [
      { targetName: 'Dutch', dynamic: 'Ateşi harlayan ortakla onu kontrol altında tutan aklın dengesi.' },
      { targetName: 'Arthur', dynamic: 'Genç Arthur’da kendi gençliğinden daha dürüst bir irade görüyor.' },
      { targetName: 'Micah', dynamic: 'Gereksiz risk alan her adam gibi Micah’ı kamptan uzak tutmak istiyor.' },
    ],
  },
  {
    id: 'micah',
    name: 'Micah Bell',
    nickname: 'Kızıl Yılan',
    birthYear: 1860,
    age1899: 39,
    age1882: 22,
    age1885: 25,
    joinDateLabel: 'Ağustos 1882',
    joinAgeLabel: '22 yaşında · En yeni üye (2 ay önce)',
    joinSummary:
      'Calloway Hanı baskınında Dutch’ın yanını kollayarak iki ay önce kampa girdi; hızlı tetiğiyle kendine yer açtı.',
    joinStory:
      'Kampın en yeni yüzü olarak 1882 Ağustosunda ekibe dahil oldu. Babasından kalan kanunsuz şöhretle tek başına gezerken kuzey sınırındaki Calloway Hanı’nda beş ödül avcısının ortasında kalan Dutch’ın yanına sırtını dayayıp iki altıpatlarla yolu açtı. Hosea’nın bütün temkinli uyarılarına rağmen Dutch bu gözü kara hızı ödüllendirip onu Blackwater sırtındaki kampa getirdi.',
    pastEvents: [
      {
        dateLabel: 'Ağustos 1882',
        title: 'Calloway Hanı Çatışması',
        detail:
          'Pusu altındaki Dutch’a sırtını verip beş ödül avcısını saniyeler içinde dağıtarak çeteye giriş biletini aldı.',
      },
      {
        dateLabel: 'Eylül 1882',
        title: 'Nehir Kıyısı Posta Arabası Baskını',
        detail:
          'Katılışının üçüncü haftasında tek başına yüklü bir posta arabasını soydu; iyi para getirdi ama kasaba devriyesini alarma geçirdi.',
      },
      {
        dateLabel: 'Ekim 1882',
        title: 'Blackwater Tepesinde İlk Büyük Sabırsızlık',
        detail:
          'İki aydır beklediği büyük soygun için kamp ateşinde fırsat kolluyor; üç yaş küçük Arthur’u dengi bir rakip veya ortak olarak ölçüyor.',
      },
    ],
    portraitUrl: '/assets/aistudio/image_8a96f38e.png',
    archetype: 'Yeni Katılan Tetikçi ve Sabırsız Öncü',
    summary:
      'Yirmi iki yaşında bile gözü dönmüş bir nişancı. Çeteye yeni katıldığı için kendini kanıtlama derdinde. Dinlenme aşaması onu sıkıyor; bir an önce barut kokusu ve hızlı para istiyor.',
    arthurNote:
      'Micah’ın gülüşü kamp ateşinden değil, soğuk namlunun ucundan geliyor. Gözüm hep onun eyer çantasında ve elinin gittiği yerde.',
    campfireQuote:
      '“Ne zamana kadar bu kayalıkta fasulye yiyip vapuru izleyeceğiz? Blackwater uyurken girip almak bir saat sürer.”',
    traits: ['Hızlı Silah', 'Acımasız', 'Sabırsız', 'Kışkırtıcı'],
    recommendedRoleIds: ['gunslinger', 'scout', 'left_hand'],
    cautionRoleIds: ['leader', 'diplomat', 'quartermaster'],
    defaultRoleId: 'gunslinger',
    defaultDutyNote: 'Silah bakımı, dış çevre devriyesi ve sadece acil durumda devreye girecek ateş desteği.',
    relationships: [
      { targetName: 'Dutch', dynamic: 'Liderin kulağına büyük ama tehlikeli fikirler fısıldayarak yer edinmeye çalışıyor.' },
      { targetName: 'Arthur', dynamic: 'Arthur’la aralarında yalnızca üç yaş var; denk iki silah arkadaşı olarak yöntemleri çatışsa da küçümsemeden sert bir rekabet yürütüyor.' },
      { targetName: 'Hosea', dynamic: 'Yaşlı tilkinin planlarını “fazla yumuşak” buluyor.' },
    ],
  },
  {
    id: 'caleb',
    name: 'Caleb Vance',
    nickname: 'Demir Kasa',
    birthYear: 1859,
    age1899: 40,
    age1882: 23,
    age1885: 26,
    eraStartChapter: 44,
    joinDateLabel: 'Kasım 1883',
    joinAgeLabel: '24 yaşında · Kasa Kırıcı ve İkmalci',
    joinSummary:
      'Red Fork tren garında kendi patronunu satıp Wells Fargo yük vagonunu içeriden açarak %20 pay karşılığı ekibe katıldı.',
    joinStory:
      'Eski bir demiryolu güvenlik ve kasa muhafızıydı; yıllarca şirketin zırhlı vagon kilitlerini kontrol ettikten sonra patronunun maaş kesintilerine ve ağır borçlara öfkelenip taraf değiştirdi. 1883 Kasımında Red Fork yük garında Dutch, Arthur ve Micah rayları keserken vagonun çelik kapısını içeriden açıp muhafız şefini kendi levyesiyle yere serdi. Duygusal bağ kurmaz; tek sadakati düzenli pay ve sağlam tutulmuş mühimmat defteridir.',
    pastEvents: [
      {
        dateLabel: 'Kasım 1883',
        title: 'Red Fork Tren Garı İçeriden Açılışı',
        detail:
          '24 yaşındayken çalıştığı demiryolu kumpanyasının bordro vagonunu içeriden açtı ve %20 pay şartıyla Van der Linde kampına katıldı.',
      },
      {
        dateLabel: 'Ağustos 1884',
        title: 'Cheyenne Posta Kasa Vurgunu',
        detail:
          'İki dakikanın altında bir sürede çift sürgülü demir kasayı delip şerif gelmeden tahvilleri eyerlere yükletti.',
      },
      {
        dateLabel: '1885 Kışı',
        title: 'Kansas Sınırı Erzak ve Kasa Düzeni',
        detail:
          'Çetenin büyüyen ikmal defterini soğuk bir muhasebeyle yeniden kurdu; kimsenin ortak kasadan izinsiz kuruş çekmesine göz yummuyor.',
      },
    ],
    portraitUrl: '/assets/aistudio/image_5ff217be.png',
    archetype: 'Soğukkanlı Kasa Kırıcı ve Sert İkmalci',
    summary:
      'Yirmi altı yaşında, az konuşan ve her şeyi nakit değeriyle ölçen eski bir demiryolu muhafızı. Kilit, barut ve vagon ağırlığı onun işidir; kampta kimseye sırtını tam dönmez.',
    arthurNote:
      'Caleb sabahları kimseyle sohbet etmez, doğrudan fişek sandıklarını ve at yemlerini sayar. Duygusu yok ama kasayı onun kadar hızlı açabilen adam da görmedim.',
    campfireQuote:
      '“Bu masada kardeşlik masalını geçin. Benim payım eksiksiz çıktığı sürece her çelik kapıyı iki dakikada açarım.”',
    traits: ['Soğukkanlı', 'Çıkar Odaklı', 'Kasa Ustası', 'Disiplinli'],
    recommendedRoleIds: ['quartermaster', 'camp_guard', 'strategist', 'enforcer'],
    cautionRoleIds: ['leader'],
    defaultRoleId: 'quartermaster',
    defaultDutyNote: 'Ortak kasa muhasebesi, ağır vagon kilitleri, mühimmat stoku ve demiryolu yük saatleri.',
    relationships: [
      { targetName: 'Arthur', dynamic: 'Sözünü tutan tek kıdemli olarak tartıyor; iş ciddiye binince onun soğukkanlılığına güveniyor.' },
      { targetName: 'Dutch', dynamic: 'Büyük nutuklara değil sadece kasadan çıkacak altın oranına inanıyor.' },
      { targetName: 'Micah', dynamic: 'Gürültülü baskınlarının kasa işini bozmasından hoşlanmıyor; gözü hep onun üzerinde.' },
    ],
  },
  {
    id: 'clara',
    name: 'Clara Boone',
    nickname: 'Kızıl Maça',
    birthYear: 1861,
    age1899: 38,
    age1882: 21,
    age1885: 24,
    eraStartChapter: 44,
    joinDateLabel: 'Haziran 1884',
    joinAgeLabel: '23 yaşında · Kumarbaz ve İstihbaratçı',
    joinSummary:
      'Deadwood yolundaki bir salonun arka odasında sığır tüccarını vurduktan sonra şerif telgraf tarifesini alıp kampa ortak oldu.',
    joinStory:
      '1884 Haziranında henüz yirmi üç yaşındayken Kansas–Deadwood hattındaki salonların arka odalarında yüksek bahisli poker masalarında oynuyordu. Hileyle parasını çalmaya kalkan zengin bir sığır tüccarını masanın altından çektiği kısa namlulu tabancayla vurup kasadaki şerif telgraf nöbet çizelgesini de yanına aldı. Peşindeki kanun adamları yüzünden nehir kıyısındaki kampa geldiğinde Dutch’tan koruma değil, getirilecek her istihbarattan eşit pay talep etti.',
    pastEvents: [
      {
        dateLabel: 'Haziran 1884',
        title: 'Deadwood Yolu Arka Oda Hesaplaşması',
        detail:
          'Ünlü bir sığır tüccarını vurup çaldığı şerif telgraf şifreleriyle birlikte Dutch’ın önüne masaya oturdu ve eşit ortaklık kopardı.',
      },
      {
        dateLabel: 'Ekim 1884',
        title: 'Fort Worth Banka Kurye Sızıntısı',
        detail:
          'Şehirli tüccar eşi kılığında iki akşam handa oturup tahsilat arabasının gizli saatini kimse şüphelenmeden çeteye getirdi.',
      },
      {
        dateLabel: 'Mayıs 1885',
        title: 'Nehir Buharlısı Winchester Koruması',
        detail:
          'İskele baskını ters döndüğünde çatıdan seri Winchester atışıyla atlara giden çıkışı açtı; kimseye borçlu kalmayı sevmez.',
      },
    ],
    portraitUrl: '/assets/aistudio/image_b0cbcedf.png',
    archetype: 'Keskin Dilli Kumarbaz, İstihbaratçı ve Tüfek Nişancısı',
    summary:
      'Yirmi dört yaşında ama bakışları on yıl fazlasını görmüş gibi soğuk. Kasaba salonlarında bilgi toplar, kılıktan kılığa girer; sıkıştığında Winchester tüfeğini hiç tereddüt etmeden ateşler.',
    arthurNote:
      'Clara konuşurken insanın yüzüne değil elinin gittiği yere bakar. Masaya getirdiği telgraf saatleri altın değerinde ama aramızdaki tek bağ sadece karşılıklı çıkar.',
    campfireQuote:
      '“Beni burada korumaya çalışan ilk adamın ya parmağı kırılır ya atı çalınır. Payımı verin, size kasabanın tüm arka kapılarını getireyim.”',
    traits: ['Zeki', 'Kurnaz', 'Keskin Nişancı', 'Acımasız'],
    recommendedRoleIds: ['diplomat', 'strategist', 'gunslinger', 'left_hand'],
    cautionRoleIds: ['quartermaster'],
    defaultRoleId: 'diplomat',
    defaultDutyNote: 'Kasaba salonlarından telgraf ve sevkiyat istihbaratı toplama, sivil sızma ve tüfek desteği.',
    relationships: [
      { targetName: 'Arthur', dynamic: 'Arthur’u fazla yakışıklı ve taş gibi ciddi bulsa da çetedeki diğer erkeklerden az konuştuğu için mesafeli ve verimli bir iş ortaklığı yürütüyor.' },
      { targetName: 'Dutch', dynamic: 'İdeallerini alayla dinliyor; Dutch onu kontrol etmek istedikçe o masaya soğuk rakamlar koyuyor.' },
      { targetName: 'Micah', dynamic: 'Birbirlerinden açıkça tiksiniyorlar; silah çekmedikleri tek sebep ikisinin de pay peşinde olması.' },
    ],
  },
  {
    id: 'silas',
    name: 'Silas “Demir” Graves',
    nickname: 'Demir',
    birthYear: 1853,
    age1899: 46,
    age1882: 29,
    age1885: 32,
    eraStartChapter: 44,
    joinDateLabel: 'Şubat 1885',
    joinAgeLabel: '32 yaşında · Eski Ödül Avcısı ve İz Sürücü',
    joinSummary:
      'St. Louis’li bir alacaklının Micah’ın başına koyduğu ödül için dağ kulübesine kadar geldi; daha yüksek pay görünce rozetini sobaya atıp saf değiştirdi.',
    joinStory:
      'Yıllarca sınır eyaletlerinde ödül avcılığı ve kanyon iz sürücülüğü yaptı; yüzündeki yanık izi ve demir gibi soğuk tavrı oradan kalmadır. 1885 Şubatında Micah’ı teslim almak üzere Bitterroot Geçidi’ndeki karlı kulübeyi bastığında iki tarafın elindeki kârı tarttı: Micah’ın kellesine verilen iki yüz dolardansa çetenin bahar soygunlarından düşecek çeyrek pay daha ağırdı. Eski rozetini demir sobanın içine atıp kapıyı içeriden sürgüledi ve en tehlikeli iz sürücü olarak kampa katıldı.',
    pastEvents: [
      {
        dateLabel: 'Şubat 1885',
        title: 'Bitterroot Geçidi Saf Değiştirmesi',
        detail:
          '32 yaşındayken peşine düştüğü Micah’ı vurmak yerine alacaklının gönderdiği iki yardımcıyı indirdi ve çeyrek pay karşılığı ekibe geçti.',
      },
      {
        dateLabel: 'Nisan 1885',
        title: 'Kırmızı Kanyon Takipçi İmhası',
        detail:
          'Çetenin peşine takılan üç eyalet şerif yardımcısının izini tersten sürüp kampın yirmi mil ötesinde izlerini tamamen kaybettirdi.',
      },
      {
        dateLabel: 'Temmuz 1885',
        title: 'Blackwater Güney Sırtları Sessiz Keşfi',
        detail:
          'Ekip üç yıl sonra bölgeye dönerken tüm eski devriye noktalarını ve kaçış derelerini tek başına haritaladı.',
      },
    ],
    portraitUrl: '/assets/aistudio/image_bc096681.png',
    archetype: 'Eski Ödül Avcısı, Acımasız İz Sürücü ve Ön Hat Gücü',
    summary:
      'Otuz iki yaşında çetenin en yaşlı ve en sert yüzü. Eski kanun bağlarını para için yakmış biri; iz sürerken tek ses çıkarmaz, anlaşma bozulduğunda da acıma göstermez.',
    arthurNote:
      'Silas’la bir kanyona girerken arkamı dönüp kontrol etmeyi hiç bırakmadım. Bir gün başka biri daha yüksek fiyat verirse aynı soğukkanlılıkla bizi de satabilir — şimdilik aynı taraftayız.',
    campfireQuote:
      '“Rozet sadece teneke parçasıydı. Peşinizde kim var biliyorum, çünkü geçen kış ben de onlardan biriydim.”',
    traits: ['İz Sürücü', 'Gözü Pek', 'Çıkarcı', 'Sert'],
    recommendedRoleIds: ['scout', 'gunslinger', 'camp_guard', 'enforcer'],
    cautionRoleIds: ['diplomat', 'leader'],
    defaultRoleId: 'scout',
    defaultDutyNote: 'Kanyon iz sürme, peşimizdeki ödül avcılarını yanıltma ve uzak keşif hattı.',
    relationships: [
      { targetName: 'Arthur', dynamic: 'Birbirlerini iki tehlikeli kurt gibi tartıyorlar; yaşlı olmasına rağmen Arthur’un lider ağırlığını kabul ediyor.' },
      { targetName: 'Dutch', dynamic: 'Dutch’ın felsefesine hiç kulak asmıyor; sadece nakit ve kaçış hattı soruyor.' },
      { targetName: 'Micah', dynamic: 'Kaderin garip oyunu: onu avlamaya gelip ortağı oldu ama ikisi de fırsat bulsa diğerini harcamaktan çekinmez.' },
    ],
  },
];

export interface GangChronologyEvent {
  id: string;
  dateLabel: string;
  location: string;
  title: string;
  involvedNames: string;
  summary: string;
  eraStartChapter?: number;
}

export const GANG_CHRONOLOGY: GangChronologyEvent[] = [
  {
    id: 'chron-1876-chicago',
    dateLabel: 'İlkbahar 1876',
    location: 'Chicago Yolu',
    title: 'İki Kurucunun Birbirini Soymaya Çalıştığı Gece',
    involvedNames: 'Dutch (21) · Hosea (32)',
    summary:
      'Dutch van der Linde ile Hosea Matthews aynı handa birbirinin cep saatini çalmaya çalışırken yakalandı. Kavga yerine kahkahayla biten o akşam, çetenin kuruluş sözü verildi.',
  },
  {
    id: 'chron-1877-arthur',
    dateLabel: 'Eylül 1877',
    location: 'Batı Sınırı Ahırları',
    title: 'On Dört Yaşındaki Arthur Morgan’ın Bulunması',
    involvedNames: 'Arthur (14) · Dutch (22) · Hosea (33)',
    summary:
      'Sokaklarda tek başına hayatta kalmaya çalışan Arthur kampa kabul edildi. Dutch ona sığınak ve silah eğitimi, Hosea ise ilk çizim defteri ile okuma yazma verdi.',
  },
  {
    id: 'chron-1878-stlouis',
    dateLabel: '1878 – 1879',
    location: 'St. Louis & Kettering, Ohio',
    title: 'Sahte Arazi Senetleri ve İlk Büyük Banka İşi',
    involvedNames: 'Hosea · Dutch · Arthur',
    summary:
      'St. Louis’de sahte demiryolu hisseleriyle kazanılan parayla ilk sağlam atlar alındı; ardından Kettering’den tek kurşun atmadan çıkılarak adları ilk kez eyalet gazetelerine düştü.',
  },
  {
    id: 'chron-1880-deercreek',
    dateLabel: 'İlkbahar 1880',
    location: 'Deer Creek Vadisi',
    title: 'Şerif Kuşatmasından Tek Kurşunsuz Kaçış',
    involvedNames: 'Hosea · Dutch · Arthur',
    summary:
      'Kamp şafak vakti sarıldığında Hosea gezgin vaiz kılığıyla şerifleri yanlış vadiye yönlendirdi; üçlü tek fişek harcamadan eyalet sınırını aştı.',
  },
  {
    id: 'chron-1882-calloway',
    dateLabel: 'Ağustos 1882',
    location: 'Calloway Hanı',
    title: 'Micah Bell’in Pusu Altındaki Çeteye Katılışı',
    involvedNames: 'Micah (22) · Dutch (27)',
    summary:
      'Beş ödül avcısının ortasında kalan Dutch’a sırtını verip yolu açan Micah, Hosea’nın tüm kuşkularına rağmen kampa dördüncü üye olarak dahil edildi.',
  },
  {
    id: 'chron-1882-october',
    dateLabel: '14 Ekim 1882',
    location: 'Blackwater Üst Sırtları',
    title: 'Büyük Soygun Öncesi Dinlenme ve Hesaplaşma',
    involvedNames: 'Tüm Dörtlü (Arthur, Dutch, Hosea, Micah)',
    summary:
      'Eylül ayındaki gürültülü posta arabası soygunundan sonra kasaba devriyesi sıkılaştı. Dört kişi şimdi tepe kampında görev paylaşımı yapıp doğru anı kolluyor.',
  },
  {
    id: 'chron-1882-hosea-death',
    dateLabel: '25 Ekim 1882',
    location: 'Blackwater Sırt Kampı',
    title: 'Yağmurlu Çamurda Düello ve Hosea Matthews’un Ölümü',
    involvedNames: 'Hosea (38 †) · Micah (22) · Arthur (19) · Dutch (27)',
    summary:
      'Kamptaki bıçaklı düelloda Arthur ve Dutch karışmadı; Micah bıçağıyla Hosea’yı boğazından vurup öldürdü. Çete o gece üç kişiye indi ve ertesi şafak güneybatıya dağıldı.',
    eraStartChapter: 44,
  },
  {
    id: 'chron-1883-caleb',
    dateLabel: 'Kasım 1883',
    location: 'Red Fork Tren Garı',
    title: 'Kasa Kırıcı Caleb Vance’in Çeteye Katılışı',
    involvedNames: 'Caleb (24) · Arthur (20) · Dutch (28)',
    summary:
      'Eski demiryolu muhafızı Caleb Vance kendi patronunun bordro vagonunu içeriden açıp %20 pay karşılığı ekibe katıldı; dağınık kamplar ilk kez düzenli mühimmat ve kasa hesabına kavuştu.',
    eraStartChapter: 44,
  },
  {
    id: 'chron-1884-clara',
    dateLabel: 'Haziran 1884',
    location: 'Deadwood Yolu & Nehir Kampı',
    title: 'Kumarbaz Clara Boone’un Eşit Payla Ortaklığı',
    involvedNames: 'Clara (23) · Dutch (29) · Arthur (21)',
    summary:
      'Bir sığır tüccarını vurduktan sonra şerif telgraf tarifesiyle kampa sığınan Clara, koruma değil doğrudan istihbarat ve eşit pay karşılığı ortaklık kurdu.',
    eraStartChapter: 44,
  },
  {
    id: 'chron-1885-silas',
    dateLabel: 'Şubat 1885',
    location: 'Bitterroot Geçidi',
    title: 'Eski Ödül Avcısı Silas “Demir” Graves’in Saf Değiştirmesi',
    involvedNames: 'Silas (32) · Micah (25) · Arthur (22)',
    summary:
      'Micah’ı avlamak için gönderilen Silas Graves, iki tarafın vereceği parayı tartıp rozetini sobaya attı ve çeyrek pay karşılığı ekibin kanyon iz sürücüsü oldu.',
    eraStartChapter: 44,
  },
  {
    id: 'chron-1885-return',
    dateLabel: 'Ağustos 1885',
    location: 'Blackwater Güneybatı Sırtları',
    title: 'Üç Yıl Sonra Altı Kişilik Sert Ortaklık',
    involvedNames: 'Arthur (22) · Dutch (30) · Micah (25) · Caleb (26) · Clara (24) · Silas (32)',
    summary:
      'Üç yıl boyunca hep omuz omuza at sürüp paha biçilemez bir bağ kuran Arthur, Dutch ve Micah, yanlarına aldıkları üç soğukkanlı ortakla yeniden büyük kasaların peşine düştü.',
    eraStartChapter: 44,
  },
];

export const CAMP_ROLES: CampRole[] = [
  {
    id: 'leader',
    title: 'Çete Lideri',
    shortDesc: 'Son sözü söyler, morali ve yönü belirler.',
    campDuty: 'Akşam meclisini yönetir, anlaşmazlıkları yatıştırır ve büyük kararların sorumluluğunu taşır.',
    blackwaterImpact: 'Soygunun zamanlamasını ve kimin ne zaman geri çekileceğini tayin eder.',
    moraleDelta: 14,
    stealthDelta: 4,
    readinessDelta: 10,
    riskLevel: 'Orta',
  },
  {
    id: 'strategist',
    title: 'Planlayıcı ve Defterdar',
    shortDesc: 'Haritaları, zaman çizelgesini ve çıkış yollarını kurar.',
    campDuty: 'Kamp defterini tutar, erzak giderlerini hesaplar ve kasabadan gelen haberleri tartar.',
    blackwaterImpact: 'Blackwater liman ve banka çıkışlarını hatasızlaştırır, gereksiz çatışmayı azaltır.',
    moraleDelta: 6,
    stealthDelta: 16,
    readinessDelta: 15,
    riskLevel: 'Düşük',
  },
  {
    id: 'enforcer',
    title: 'Kamp Muhafızı ve Sağ Kol',
    shortDesc: 'Ağır işleri ve güvenlik düzenini üstlenir.',
    campDuty: 'Gece nöbeti tutar, kampın düzenli kalmasını sağlar ve gerginliği bastırır.',
    blackwaterImpact: 'İşler ters giderse çeteyi tek parça halinde atlara taşıyacak güvencedir.',
    moraleDelta: 10,
    stealthDelta: 6,
    readinessDelta: 12,
    riskLevel: 'Orta',
  },
  {
    id: 'camp_guard',
    title: 'Kamp Muhafızı',
    shortDesc: 'Kamp çevresini, nöbet hatlarını ve erzak sandıklarını korur.',
    campDuty: 'Vardiya saatlerini yönetir, yaklaşan yabancıları erkenden durdurur ve kamp sınırını kollar.',
    blackwaterImpact: 'Ekip kasabaya indiğinde geride kalan kampı, atları ve yedek cephaneliği güvende tutar.',
    moraleDelta: 8,
    stealthDelta: 10,
    readinessDelta: 11,
    riskLevel: 'Düşük',
  },
  {
    id: 'left_hand',
    title: 'Sol Kol',
    shortDesc: 'Liderin gölge ortağı; kanatları tutar, sahada ikinci komuta hattıdır.',
    campDuty: 'Kritik kararlarda dengeyi sağlar, saha ekiplerini koordine eder ve kirli işleri sessizce çözer.',
    blackwaterImpact: 'Baskın anında ikinci kanadı yöneterek çetenin dağılmadan hedefe odaklanmasını sağlar.',
    moraleDelta: 9,
    stealthDelta: 8,
    readinessDelta: 14,
    riskLevel: 'Orta',
  },
  {
    id: 'scout',
    title: 'Öncü Gözcü',
    shortDesc: 'Kasaba yollarını, devriyeleri ve nehir kıyısını izler.',
    campDuty: 'Uzak sırtları tarar, şerif devriyelerinin saatlerini not eder ve kampı saklı tutar.',
    blackwaterImpact: 'Blackwater’daki nöbet değişimlerini ve gizli patikaları önceden ortaya çıkarır.',
    moraleDelta: 4,
    stealthDelta: 14,
    readinessDelta: 14,
    riskLevel: 'Orta',
  },
  {
    id: 'quartermaster',
    title: 'İkmal ve At Sorumlusu',
    shortDesc: 'Erzak, mühimmat, eyer ve atların bakımını yürütür.',
    campDuty: 'Atların nallarını, kuru gıdayı ve çadırların sağlamlığını kontrol altında tutar.',
    blackwaterImpact: 'Kaçış günü yorgun düşmeyecek atlar ve eksiksiz erzak sağlar.',
    moraleDelta: 12,
    stealthDelta: 8,
    readinessDelta: 11,
    riskLevel: 'Düşük',
  },
  {
    id: 'diplomat',
    title: 'İstihbarat ve Diplomasi',
    shortDesc: 'Kasabada dikkat çekmeden konuşup bilgi sızdırır.',
    campDuty: 'Han ve rıhtımda sıradan bir yolcu gibi dolaşıp değerli söylentileri toplar.',
    blackwaterImpact: 'Kasa taşıma gününü ve güvenlik açığını silah çekmeden öğrenir.',
    moraleDelta: 5,
    stealthDelta: 15,
    readinessDelta: 13,
    riskLevel: 'Orta',
  },
  {
    id: 'gunslinger',
    title: 'Tetikçi ve Ateş Desteği',
    shortDesc: 'Zor anlarda namluya sarılan sert güç.',
    campDuty: 'Silahların yağlanmasını sağlar ve tehlike anında dış hattı tutar.',
    blackwaterImpact: 'Çatışma çıkarsa caydırıcıdır; ancak dikkatsiz davranırsa tüm kasabayı uyandırır.',
    moraleDelta: -2,
    stealthDelta: -8,
    readinessDelta: 16,
    riskLevel: 'Yüksek',
  },
];

export const BLACKWATER_APPROACHES: BlackwaterApproach[] = [
  {
    id: 'rest_observe',
    title: 'Şimdilik Dinlen ve İzle',
    phaseLabel: 'Mevcut Dinlenme Aşaması',
    description:
      'Hiçbir hamle yapmadan iki hafta daha sırtta kalınır. Atlar güçlenir, kamp düzeni sağlamlaşır ve Blackwater’daki devriye saatleri uzaktan ezberlenir.',
    riskLabel: 'Düşük Risk',
    estimatedWindow: 'Sonbahar Sonu, 1882',
    requiredRoles: ['strategist', 'enforcer'],
    stealthModifier: 18,
    readinessModifier: 8,
  },
  {
    id: 'ferry_recon',
    title: 'Nehir Vapuru Sessiz Keşif',
    phaseLabel: 'İleri Planlama',
    description:
      'Hosea ve genç Arthur sivil kıyafetlerle iskeleye inip yük vagonu hareketlerini izler. Silah kullanılmaz; tek amaç kasa saatini doğrulamaktır.',
    riskLabel: 'Orta Risk',
    estimatedWindow: 'Sisli Şafak Saatleri',
    requiredRoles: ['strategist', 'scout', 'diplomat'],
    stealthModifier: 10,
    readinessModifier: 18,
  },
  {
    id: 'merchant_ledger',
    title: 'Tüccar Kasası Ön İncelemesi',
    phaseLabel: 'Masaüstü Taslak',
    description:
      'Dutch kasabadaki büyük tüccarlarla sohbet kurarken arka sokaktaki kasa odasının kilit düzeni not edilir. Sabır isteyen ama temiz bir çıkış vadeden plan.',
    riskLabel: 'Orta Risk',
    estimatedWindow: 'Pazar Haftası',
    requiredRoles: ['leader', 'diplomat', 'strategist'],
    stealthModifier: 12,
    readinessModifier: 15,
  },
  {
    id: 'stagecoach_diversion',
    title: 'Posta Arabası Saptırması',
    phaseLabel: 'Yüksek Gerilim Taslağı',
    description:
      'Micah’ın önerdiği gürültülü plan. Kasaba dışındaki köprüde şaşırtmaca çıkarıp güvenlik gücünü dağıtmayı hedefler. Hızlı para, büyük risk taşır.',
    riskLabel: 'Yüksek Risk',
    estimatedWindow: 'Yağmurlu Gece',
    requiredRoles: ['gunslinger', 'enforcer', 'scout'],
    stealthModifier: -12,
    readinessModifier: 22,
  },
];

export const ROLE_EVALUATIONS: Record<string, string> = {
  'arthur:enforcer': 'Genç Arthur’un omuzları güçlü, soğukkanlılığı yerinde. Kampın gerçek omurgası olur.',
  'arthur:camp_guard': 'Arthur kamp çevresini ve nöbet çizelgesini sıkı tutar; hiçbir iz veya yabancı gözünden kaçmaz.',
  'arthur:left_hand': 'Sağ koldan farksız bir soğukkanlılıkla ikinci kanadı taşır; Dutch’ın kararlarını sahada eksiksiz uygular.',
  'arthur:scout': '19 yaşında keskin gözlü ve çevik; Blackwater sırtlarında gölge gibi hareket eder.',
  'arthur:quartermaster': 'Atlarla arası çok iyi ama sıcak bir anda cephede ona ihtiyaç duyabilirsiniz.',
  'arthur:leader': 'Uyarı: Arthur henüz 19 yaşında; Dutch hayattayken liderliği üstlenmesi kampta gerginlik yaratır.',
  'dutch:leader': 'Doğal yerini alır. Ses tonu bu dört kişilik küçük grubu aileye çevirir.',
  'dutch:diplomat': 'Kelimeleri ustaca kullanır; fakat liderlik koltuğu boş kalırsa disiplin zayıflayabilir.',
  'hosea:strategist': 'En dengeli karar. Blackwater öncesi tüm kör noktaları önceden yakalar.',
  'hosea:diplomat': 'Şehirli kılığında kimse ondan şüphelenmez; temiz istihbarat getirir.',
  'micah:gunslinger': 'Ateş gücü yüksek ama sabırsızlığı yüzünden gizlilik düşer. Dizginlenmesi gerekir.',
  'micah:left_hand': 'Hızlı karar alır, kanat baskısında tereddüt etmez; özellikle ateş altında sağlam bir ikinci el olur.',
  'micah:camp_guard': 'Nöbet tutarken sabırsızlanabilir ama kamp sınırına yaklaşan yabancıya göz açtırmaz.',
  'micah:scout': 'Hızlı ve tehlikeli; fakat yalnız kaldığında gereksiz kavga çıkarma ihtimali yüksektir.',
  'micah:leader': 'Uyarı: Micah’ın komutası çeteyi erkenden kana bulayabilir. Arthur ve Hosea güvenmez.',
  'micah:diplomat': 'Uyarı: İnce diplomasi Micah’a göre değil; konuşmaya başladığı yer çatışmayla biter.',
  'micah:quartermaster': 'Uyarı: Kamp kasasını veya erzak düzenini ona bırakmak büyük huzursuzluk yaratır.',
  'caleb:quartermaster': 'Doğal yerindedir: Eski demiryolu muhafızı olarak kasa, cephane ve vagon düzenini kuruşu kuruşuna tutar.',
  'caleb:camp_guard': 'Eski muhafız disipliniyle kamp sınırını ve kasa sandıklarını kusursuz korur.',
  'caleb:strategist': 'Kilit ve zaman çizelgesi konusunda keskin; duygusuz matematiği soygun riskini azaltır.',
  'caleb:leader': 'Uyarı: Caleb kimseye ilham vermez; sadece kendi payı için komuta etmeye kalkar.',
  'clara:diplomat': 'Kasaba salonları ve telgraf hatlarından bilgi sızdırmada çetenin en keskin aklı.',
  'clara:left_hand': 'Arka plan koordinasyonunu soğuk hesapla yürütür; çıkış yollarını ve kanatları elinde tutar.',
  'clara:strategist': 'Kamp dışı ağları ve telgraf saatlerini soğuk bir çıkarcılıkla, yüksek doğrulukla yönetir.',
  'clara:gunslinger': 'Gerekirse seri Winchester atışıyla hattı temizler; ama asıl değeri istihbarattadır.',
  'clara:quartermaster': 'Uyarı: İkmal ve erzak defteri tutmak Clara’yı kampta hapseder; içeriden bilgi akışı kesilir.',
  'silas:scout': 'Eski ödül avcısı olarak takipçilerin nasıl düşündüğünü bilir; kanyonları en iyi o okur.',
  'silas:camp_guard': 'Gece nöbetinde eski bir iz sürücüyü atlatmak imkânsızdır; kampın güvenliğini demir gibi tutar.',
  'silas:gunslinger': 'İri gövdesi ve demir gibi soğukkanlılığıyla ön hatta caydırıcı güç sağlar.',
  'silas:enforcer': 'Kampta korkuyla düzen sağlar ancak diğer ortaklarla sürtüşme riski taşır.',
  'silas:diplomat': 'Uyarı: Yara izli yüzü ve eski ödül avcısı şöhreti kasabada dikkat çeker.',
  'silas:leader': 'Uyarı: Silas’a tam yetki verirsen ilk yüksek teklifte herkesi satabilir.',
};

import {
  RESTORED_ASSIGNMENTS,
  RESTORED_CHOICES_BY_SCENE,
  RESTORED_CUSTOM_CHOICES,
  RESTORED_CUSTOM_RESPONSES,
  RESTORED_GENERATED_SCENES,
  RESTORED_JOURNAL_ENTRIES,
} from './restoredCampaign';

export function createDefaultState(): PersistedCampState {
  return {
    assignments: { ...RESTORED_ASSIGNMENTS },
    choicesByScene: { ...RESTORED_CHOICES_BY_SCENE },
    customChoicesByScene: { ...RESTORED_CUSTOM_CHOICES },
    customResponsesByScene: { ...RESTORED_CUSTOM_RESPONSES },
    generatedScenes: [...RESTORED_GENERATED_SCENES],
    journalEntries: [...RESTORED_JOURNAL_ENTRIES],
    selectedApproachId: 'stagecoach_diversion',
    charterLocked: true,
    strongboxBalance: 520,
    supplyLevels: {
      food: 82,
      ammo: 95,
      medicine: 64,
      horseCare: 88,
    },
    scoutedLocationIds: ['loc-camp-ridge', 'loc-blackwater-docks', 'loc-canyon-pass', 'loc-quarry-road'],
  };
}

export function getMemberById(id: MemberId): GangMember {
  return GANG_MEMBERS.find((m) => m.id === id) ?? GANG_MEMBERS[0];
}

export function getVisibleMembers(era1885Reached: boolean): GangMember[] {
  return GANG_MEMBERS.filter((m) => !m.eraStartChapter || era1885Reached);
}

export function getMemberDisplayAge(member: GangMember, era1885Reached: boolean): number {
  if (!era1885Reached) return member.age1882;
  return member.age1885 ?? member.age1882;
}

export function getVisibleChronology(era1885Reached: boolean): GangChronologyEvent[] {
  return GANG_CHRONOLOGY.filter((ev) => !ev.eraStartChapter || era1885Reached);
}

export function getRoleById(id: string): CampRole {
  return CAMP_ROLES.find((r) => r.id === id) ?? CAMP_ROLES[0];
}

export function getApproachById(id: string): BlackwaterApproach {
  return BLACKWATER_APPROACHES.find((a) => a.id === id) ?? BLACKWATER_APPROACHES[0];
}
