# Hac ve Umre Rehberi

Mihmandar Hasan Hoca ve kafileyle hac ve umreyi durak durak yaptıran, Türkçe 3B rehber.

- **Umre (12 durak):** Mikat, niyet ve telbiye, Mescid-i Harâm, Kâbe, Hacerülesved, tavaf, Makâm-ı İbrâhim, zemzem, Safâ, sa'y, Merve, tıraş
- **Hac (13 durak, temettu):** ihram, niyet, Mina, Arafat, vakfe, Müzdelife, Akabe Cemresi, kurban ve tıraş, ziyaret tavafı, sa'y, üç cemre, veda tavafı

## GitHub'da yayınlama

1. Bu klasörün **içindekileri** (index.html en üstte kalacak şekilde) bir depoya yükle.
2. Depoda **Settings → Pages → Branch: main / root** seç ve kaydet.
3. Verilen adresi aç. Kurulum, derleme ya da internetten kütüphane gerekmez.

Bilgisayarda `index.html` dosyasına çift tıklayarak da açılır.

## Kumanda

| İşlem | Bilgisayar | Telefon / tahta |
|---|---|---|
| Yürü | Yön tuşları, WASD ya da yere tıkla (Shift: hızlı) | Ekrandaki yön düğmeleri ya da yere dokun |
| Etrafa bak | Fareyle sürükle | Parmakla sürükle |
| Yakınlaş / uzaklaş | Tekerlek, + ve − | İki parmak, + ve − |
| Anlatımı duraklat | Boşluk | ❚❚ |
| Kamera: takip, kahraman gözü, drone | V ya da ekrandaki düğmeler | **Kahraman gözü**, **Drone çekimi** |
| Tam ekran | F ya da **Tam ekran** düğmesi | **Tam ekran** düğmesi |

iPhone'da Safari tam ekrana izin vermez; aynı düğme yan pencereleri gizler. Gerçek tam ekran için sayfayı Paylaş → Ana Ekrana Ekle ile ekleyip simgesinden aç.

**Ayarlar** içinde söylenen yazının arka planı (Sarı, Yeşil, Kapalı), alt yazı, kamera, günün vakti, pencere saydamlığı (Az, Orta, Çok) ve görüntü kalitesi (Düşük, Orta, Yüksek) seçilir. Akıllı tahtada takılırsa Düşük seç.

## Klasörler

- `js/veri.js` bütün anlatım, dua ve fotoğraf künyeleri
- `js/mekan-harem.js`, `js/mekan-diger.js` 3B mekânlar
- `js/insan.js`, `js/kuslar.js` kafile, kalabalık, anka kuşları
- `js/doku.js` Kâbe örtüsü ve kapısının fotoğraf dokuları, `js/son.js` ışıma ve gölge işlemi
- `manifest.webmanifest`, `simge/` ana ekrana ekleme bilgileri
- `js/harita.js`, `js/ses.js`, `js/uygulama.js` haritalar, ses, oyun akışı
- `ses/` anlatım ve dualar (MP3), `foto/` gerçek fotoğraflar, `font/` yazı tipleri

`veri.js` içinde bir metni değiştirirsen `ses/` klasöründeki kaydı da yenile ya da ayarlardan "Cihaz sesi"ni seç.

## Kaynak ve sınırlar

Adımlar temettu haccı ve umre için Diyanet Hac İlmihali'ne dayanan sıralamayı, hükümler Hanefî mezhebini izler. Uygulama öğretim içindir; özel durumlar için din görevlisine danışın. Mekânlar gerçeğe benzetilmiş, yürüyüş için kısaltılmış modellerdir.

Seslerin tamamı yapaydır (Piper: Türkçe `fahrettin`, Arapça `kareem`). Kur'an âyetlerinde tilavet yerine geçmez.

## Kâbe örtüsünün dokuları

Örtüdeki ve kapıdaki yazıların hiçbiri elle yazılmadı; gerçek fotoğraflar düzleştirilip renkleri eşitlendi. `js/doku.js` bu fotoğraflardan türetildiği için CC BY-SA 4.0 ile paylaşılır.

- Kuzeybatı ve güneybatı yüzleri, köşe madalyonları, kapı yüzünün sağ ucu: Moataz Egbaria, "Kaaba, Makkah" dizisi, CC BY-SA 3.0
- Güneydoğu yüzü: Adli Wahid, düzenleme Basile Morin, "The Kaaba during Hajj - edited", CC BY-SA 4.0
- Kapı, kapı perdesi ve kapı yüzündeki kuşağın büyük bölümü: "The Door of the Holy Kaaba (2025)", CC BY-SA 4.0
- Kapı yüzündeki levha ve kandil: Abdullah Shakoor, "Kiswah, Kaaba - 7 May 2016", CC0

Dokular farklı yılların örtülerinden birleştirildi. Kapı yüzündeki kuşağın sağ ucu düşük çözünürlüklü bir fotoğraftan geldiği için bulanıktır.

## Fotoğraf künyeleri (Wikimedia Commons)

Fotoğrafların kenarları kırpılmış ve boyutları küçültülmüştür. Her fotoğraf kendi lisansıyla kullanılır.

- `cidde.jpg` Cidde Hac Terminali: Yousefmadari, Kamu malı, [Haj terminal.jpg](https://commons.wikimedia.org/wiki/File:Haj_terminal.jpg)
- `mikat.jpg` Zülhuleyfe Mikatı (Medine): Aiman titi, CC BY-SA 3.0, [Miqat Almadinah.jpg](https://commons.wikimedia.org/wiki/File:Miqat_Almadinah.jpg)
- `aise.jpg` Ten'im, Hz. Âişe Mescidi: Imam Khairul Annas, CC BY-SA 4.0, [Masjid Aisha (1).jpg](https://commons.wikimedia.org/wiki/File:Masjid_Aisha_(1).jpg)
- `ihram.jpg` İhram kıyafeti, Mescid-i Harâm avlusu: Rammaum, CC BY-SA 3.0, [Ihram for umrah.JPG](https://commons.wikimedia.org/wiki/File:Ihram_for_umrah.JPG)
- `kapi.jpg` Mescid-i Harâm kapısı ve minareler: Tevfik Teker, CC BY 3.0, [Al Masjid Al Haram - panoramio.jpg](https://commons.wikimedia.org/wiki/File:Al_Masjid_Al_Haram_-_panoramio.jpg)
- `havadan.jpg` Mescid-i Harâm'ın havadan görünüşü: Wurzelgnohm, CC0, [Masjidul-HaramAerialView (cropped).jpg](https://commons.wikimedia.org/wiki/File:Masjidul-HaramAerialView_(cropped).jpg)
- `kabe.jpg` Kâbe ve Hatîm: Moataz Egbaria, CC BY-SA 3.0, [Kaaba, Makkah3.jpg](https://commons.wikimedia.org/wiki/File:Kaaba%2C_Makkah3.jpg)
- `kabekapi.jpg` Kâbe'nin kapısı ve saat kulesi: Bilinmiyor, CC BY-SA 4.0, [The Door of the Holy Kaaba (2025).jpg](https://commons.wikimedia.org/wiki/File:The_Door_of_the_Holy_Kaaba_(2025).jpg)
- `hacer.jpg` Hacerülesved: Bilinmiyor, CC BY-SA 4.0, [Black stone.jpg](https://commons.wikimedia.org/wiki/File:Black_stone.jpg)
- `yemani.jpg` Rükn-i Yemânî: Bilinmiyor, CC BY-SA 4.0, [The Yemeni Corner of the Holy Kaaba (2025).jpg](https://commons.wikimedia.org/wiki/File:The_Yemeni_Corner_of_the_Holy_Kaaba_(2025).jpg)
- `hatim.jpg` Hatîm (Hicr-i İsmâil): Moataz Egbaria, CC BY-SA 3.0, [Hajr Ismail, Makkah.jpg](https://commons.wikimedia.org/wiki/File:Hajr_Ismail%2C_Makkah.jpg)
- `tavafgrup.jpg` Tavaf eden bir kafile: Mohammad Hossein Velayati (Fars), CC BY 4.0, [Tawaf around Kaaba 02.jpg](https://commons.wikimedia.org/wiki/File:Tawaf_around_Kaaba_02.jpg)
- `makam.jpg` Makâm-ı İbrâhim: Moataz Egbaria, CC BY-SA 3.0, [Maqam Ibrahim, Makkah.jpg](https://commons.wikimedia.org/wiki/File:Maqam_Ibrahim%2C_Makkah.jpg)
- `zemzem.jpg` Zemzem muslukları: M sh شراونة محمد, CC BY-SA 4.0, [ماء زمزم مبرد للشرب في المسجد الحرام بمكة.jpg](https://commons.wikimedia.org/wiki/File:%D9%85%D8%A7%D8%A1_%D8%B2%D9%85%D8%B2%D9%85_%D9%85%D8%A8%D8%B1%D8%AF_%D9%84%D9%84%D8%B4%D8%B1%D8%A8_%D9%81%D9%8A_%D8%A7%D9%84%D9%85%D8%B3%D8%AC%D8%AF_%D8%A7%D9%84%D8%AD%D8%B1%D8%A7%D9%85_%D8%A8%D9%85%D9%83%D8%A9.jpg)
- `safa.jpg` Safâ tepesi: Swerveut, CC BY-SA 3.0, [Mount Safa Mecca.jpg](https://commons.wikimedia.org/wiki/File:Mount_Safa_Mecca.jpg)
- `masa.jpg` Mes'â ve yeşil ışıklar: Tahir mq, CC BY-SA 4.0, [Mas'aa3.jpg](https://commons.wikimedia.org/wiki/File:Mas'aa3.jpg)
- `merve.jpg` Merve tepesi: Aiman titi, CC BY-SA 3.0, [Al-Marwah 2.JPG](https://commons.wikimedia.org/wiki/File:Al-Marwah_2.JPG)
- `tiras.jpg` İhramdan çıkış tıraşı: Al Jazeera English, CC BY-SA 2.0, [After casting their stones the first day, pilgrims trim (or ](https://commons.wikimedia.org/wiki/File:After_casting_their_stones_the_first_day%2C_pilgrims_trim_(or_shave_if_they_are_men)_their_hair_and_remove_their_ihram_clothes._-_Flickr_-_Al_Jazeera_English.jpg)
- `kabehac.jpg` Hac mevsiminde Kâbe: Adli Wahid, düzenleme: Basile Morin, CC BY-SA 4.0, [The Kaaba during Hajj - edited.jpg](https://commons.wikimedia.org/wiki/File:The_Kaaba_during_Hajj_-_edited.jpg)
- `minayol.jpg` Mina'ya gelen hacılar: Omar Chatriwala, Al Jazeera English, CC BY-SA 2.0, [Pilgrims stream into Mina ahead of the day of Arafat - Flick](https://commons.wikimedia.org/wiki/File:Pilgrims_stream_into_Mina_ahead_of_the_day_of_Arafat_-_Flickr_-_Al_Jazeera_English.jpg)
- `mina.jpg` Mina çadırları: Arisdp, CC BY-SA 3.0, [Mina's tents.JPG](https://commons.wikimedia.org/wiki/File:Mina's_tents.JPG)
- `rahme.jpg` Cebel-i Rahme, Arafat: Fahad Faisal, CC BY-SA 4.0, [Jabal-e-Rehmat (Mount of Mercy) Mount Arafat.jpg](https://commons.wikimedia.org/wiki/File:Jabal-e-Rehmat_(Mount_of_Mercy)_Mount_Arafat.jpg)
- `nemire.jpg` Nemire Mescidi: Tevfik Teker, CC BY 3.0, [Masjid Namirah - panoramio.jpg](https://commons.wikimedia.org/wiki/File:Masjid_Namirah_-_panoramio.jpg)
- `ayrilis.jpg` Gün batımında Arafat'tan ayrılış: Al Jazeera English, CC BY-SA 2.0, [Hajj pilgrims leaving Arafat in droves for Muzdalifah at sun](https://commons.wikimedia.org/wiki/File:Hajj_pilgrims_leaving_Arafat_in_droves_for_Muzdalifah_at_sunset_-_Flickr_-_Al_Jazeera_English.jpg)
- `muzgece.jpg` Müzdelife'de gece: Arisdp, CC BY-SA 3.0, [Mabit in Muzdalifah.JPG](https://commons.wikimedia.org/wiki/File:Mabit_in_Muzdalifah.JPG)
- `muzsafak.jpg` Müzdelife'de sabah vakti: Arisdp, CC BY-SA 4.0, [Fajr in Muzdalifah.jpg](https://commons.wikimedia.org/wiki/File:Fajr_in_Muzdalifah.jpg)
- `cemerat.jpg` Cemerat'a yürüyen hacılar: Aiman titi, CC BY-SA 4.0, [Jamarat Bridge 22.JPG](https://commons.wikimedia.org/wiki/File:Jamarat_Bridge_22.JPG)
- `cemregece.jpg` Büyük Cemre, sabahın ilk saatleri: Al Jazeera English, CC BY-SA 2.0, [Pilgrims begin casting pebbles at the big jamarah (symbolic ](https://commons.wikimedia.org/wiki/File:Pilgrims_begin_casting_pebbles_at_the_big_jamarah_(symbolic_devil)_early_in_the_morning_for_hajj_-_Flickr_-_Al_Jazeera_English.jpg)
- `cemretas.jpg` Taşların atıldığı cemre duvarı: Al Jazeera English, CC BY-SA 2.0, [The ritual is a symbolic rite in which pebbles are thrown at](https://commons.wikimedia.org/wiki/File:The_ritual_is_a_symbolic_rite_in_which_pebbles_are_thrown_at_pillars_that_represent_the_temptations_of_Satan._-_Flickr_-_Al_Jazeera_English.jpg)
- `ziyaret.jpg` Hac tavafı ve Makâm-ı İbrâhim (2025): Bilinmiyor, CC BY-SA 4.0, [Pilgrims begin this year's Hajj rituals with a circumambulat](https://commons.wikimedia.org/wiki/File:Pilgrims_begin_this_year's_Hajj_rituals_with_a_circumambulation_of_the_Kaaba_(2025)_(2).jpg)

Kütüphane: three.js (MIT). Yazı tipleri: Alexandria, Amiri (SIL OFL 1.1).
