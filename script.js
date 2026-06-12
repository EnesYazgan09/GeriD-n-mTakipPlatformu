// =============================================
// Geri Dönüşüm Takip ve Oyunlaştırma Platformu
// JavaScript Dosyası
// =============================================

// =============================================
// BÖLÜM 1: DOM ELEMANLARI SEÇİMİ
// getElementById ile tüm elemanları seçiyoruz
// =============================================

// Ana sayfa - Atık kayıt formu elemanları
const atikTuruSecimi = document.getElementById('atikTuru');
const konumSecimi = document.getElementById('konumSecimi');
const kaydetButonu = document.getElementById('kaydetButonu');
const atikListesi = document.getElementById('taskList');
const puanGostergesi = document.getElementById('puanGosterge');
const rutbeGostergesi = document.getElementById('rutbeGosterge');
const bosListeMesaji = document.getElementById('bosListeMesaji');
const atikFormu = document.getElementById('atikFormu');
const atikFotografInput = document.getElementById('atikFotograf');

// Karbon ayak izi hesaplayıcı elemanları
const gunlukAracKmGirisi = document.getElementById('gunlukAracKm');
const topluTasimaSaatGirisi = document.getElementById('topluTasimaSaat');
const yillikUcakSayisiGirisi = document.getElementById('yillikUcakSayisi');
const aylikElektrikFaturaGirisi = document.getElementById('aylikElektrikFatura');
const aylikDogalgazFaturaGirisi = document.getElementById('aylikDogalgazFatura');
const gunlukSuTuketimiGirisi = document.getElementById('gunlukSuTuketimi');
const beslenmeSecimiGirisi = document.getElementById('beslenmeSecimi');
const gunlukEkranSaatiGirisi = document.getElementById('gunlukEkranSaati');
const aylikOnlineAlisverisGirisi = document.getElementById('aylikOnlineAlisveris');
const karbonHesaplaButonu = document.getElementById('karbonHesaplaButonu');
const karbonSonucAlani = document.getElementById('karbonSonucAlani');
const karbonSonucDegeri = document.getElementById('karbonSonucDeger');
const karbonSonucYorumu = document.getElementById('karbonSonucYorum');
const karbonSonucIpucu = document.getElementById('karbonSonucIpucu');

// Atık rehberi - arama kutusu
const atikAramaKutusu = document.getElementById('atikAramaKutusu');
const rehberTabloGovdesi = document.getElementById('rehberTabloGovdesi');

// Belediye formu elemanları
const belediyeAtikTuruSecimi = document.getElementById('belediyeAtikTuru');
const belediyeAdresGirisi = document.getElementById('belediyeAdres');
const belediyeNotGirisi = document.getElementById('belediyeNot');
const belediyeGonderButonu = document.getElementById('belediyeGonderButonu');
const belediyeSonucMesaji = document.getElementById('belediyeSonucMesaji');

// Takas panosu elemanları
const takasEsyaAdiGirisi = document.getElementById('takasEsyaAdi');
const takasKategoriSecimi = document.getElementById('takasKategori');
const takasDurumSecimi = document.getElementById('takasDurum');
const takasEkleButonu = document.getElementById('takasEkleButonu');
const takasPanosu = document.getElementById('takasPanosu');

// Rozet elemanları
const rozetIlkAdim = document.getElementById('rozetIlkAdim');
const rozetDogaDostu = document.getElementById('rozetDogaDostu');
const rozetYesilElci = document.getElementById('rozetYesilElci');
const rozetDogaSovalyesi = document.getElementById('rozetDogaSovalyesi');
const rozetEfsaneKoruyucu = document.getElementById('rozetEfsaneKoruyucu');
const rozetKoleksiyoncu = document.getElementById('rozetKoleksiyoncu');

// Kullanıcı Yönetimi Elemanları
const girisModali = document.getElementById('girisModali');
const kullaniciAdiInput = document.getElementById('kullaniciAdiInput');
const girisButonu = document.getElementById('girisButonu');
const aktifKullaniciAlani = document.getElementById('aktifKullaniciAlani');
const aktifKullaniciIsim = document.getElementById('aktifKullaniciIsim');
const cikisButonu = document.getElementById('cikisButonu');

// Tab navigasyonu elemanları
const tumTabButonlari = document.querySelectorAll('.tab-btn');
const tumTabSayfalari = document.querySelectorAll('.tab-page');

// =============================================
// BÖLÜM 2: GLOBAL DEĞİŞKENLER VE KULLANICI
// =============================================

// Toplam puan sayısını ve atık sayısını tutan değişkenler
let toplamPuanSayisi = 0;
let kayitliAtikSayisi = 0;

let aktifKullanici = null;
let kullaniciVerileri = JSON.parse(localStorage.getItem('kullaniciVerileri')) || {};

// =============================================
// BÖLÜM 2.1: KULLANICI GİRİŞ/ÇIKIŞ VE VERİ KAYDI
// =============================================
function verileriKaydet() {
    if(aktifKullanici) {
        kullaniciVerileri[aktifKullanici].puan = toplamPuanSayisi;
        kullaniciVerileri[aktifKullanici].atikSayisi = kayitliAtikSayisi;
        localStorage.setItem('kullaniciVerileri', JSON.stringify(kullaniciVerileri));
    }
}

if (girisButonu) {
    girisButonu.addEventListener('click', function() {
        const girilenAd = kullaniciAdiInput.value.trim();
        if (girilenAd === '') {
            alert('Lütfen bir ad giriniz!');
            return;
        }
        
        aktifKullanici = girilenAd;
        
        if (!kullaniciVerileri[aktifKullanici]) {
            kullaniciVerileri[aktifKullanici] = {
                puan: 0,
                atikSayisi: 0,
                kayitliAtiklar: []
            };
        }
        
        toplamPuanSayisi = kullaniciVerileri[aktifKullanici].puan;
        kayitliAtikSayisi = kullaniciVerileri[aktifKullanici].atikSayisi;
        
        aktifKullaniciIsim.textContent = aktifKullanici;
        aktifKullaniciAlani.classList.remove('gizli');
        girisModali.style.opacity = '0';
        girisModali.style.visibility = 'hidden';
        
        puanVeRutbeGuncelle();
        
        // Eski atıkları temizle ve ekrana yükle
        atikListesi.innerHTML = '';
        const eskiAtiklar = kullaniciVerileri[aktifKullanici].kayitliAtiklar;
        if (eskiAtiklar && eskiAtiklar.length > 0) {
            eskiAtiklar.forEach(atik => {
                atikSatiriEkranaEkle(atik.id, atik.metin, atik.puan, atik.fotoUrl, false);
            });
        }
        bosListeMesajiKontrol();
    });
}

if (cikisButonu) {
    cikisButonu.addEventListener('click', function() {
        aktifKullanici = null;
        aktifKullaniciAlani.classList.add('gizli');
        girisModali.style.opacity = '1';
        girisModali.style.visibility = 'visible';
        kullaniciAdiInput.value = '';
    });
}

// =============================================
// BÖLÜM 3: ATIK AYRIŞTIRMA SÖZLÜĞÜ VERİLERİ
// Rehber tablosunda gösterilecek atık bilgileri
// =============================================
const atikRehberVerileri = [
    {
        atikAdi: '🧴 Pet Şişe',
        geriDonusumDurumu: '✅ Plastik Kutusuna',
        durumSinifi: 'durum-evet',
        hazirlama: 'İçi boşaltılmalı ve hafifçe durulanmalı. Kapak takılı bırakılabilir.'
    },
    {
        atikAdi: '🍶 Cam Kavanoz',
        geriDonusumDurumu: '✅ Cam Kutusuna',
        durumSinifi: 'durum-evet',
        hazirlama: 'İçi hafifçe durulanmalı, metal kapak ayrılmalı.'
    },
    {
        atikAdi: '🔋 Piller',
        geriDonusumDurumu: '⚠️ Özel Pil Kutusuna',
        durumSinifi: 'durum-ozel',
        hazirlama: 'Çöpe atılmamalı, market/okullardaki kırmızı kutulara.'
    },
    {
        atikAdi: '🍕 Pizza Kutusu',
        geriDonusumDurumu: '❌ Geri Dönüştürülemez (Yağlıysa)',
        durumSinifi: 'durum-hayir',
        hazirlama: 'Yağlı kısımlar çöpe, temiz kapak kısmı kağıt kutusuna.'
    },
    {
        atikAdi: '📄 Gazete / Dergi',
        geriDonusumDurumu: '✅ Kağıt Kutusuna',
        durumSinifi: 'durum-evet',
        hazirlama: 'Islak olmadığından emin olun, katlanarak koyulabilir.'
    },
    {
        atikAdi: '🥫 Konserve Kutusu',
        geriDonusumDurumu: '✅ Metal Kutusuna',
        durumSinifi: 'durum-evet',
        hazirlama: 'İçi durulanmalı, kapağı içine kıvrılmalı.'
    },
    {
        atikAdi: '🛍️ Poşet (Naylon)',
        geriDonusumDurumu: '❌ Geri Dönüştürülemez',
        durumSinifi: 'durum-hayir',
        hazirlama: 'Çöpe atılmalı. Bez çanta kullanımı tercih edilmeli.'
    },
    {
        atikAdi: '💊 İlaç Kutusu',
        geriDonusumDurumu: '⚠️ Eczaneye İade',
        durumSinifi: 'durum-ozel',
        hazirlama: 'Kullanılmayan ilaçlar eczaneye teslim edilmeli.'
    },
    {
        atikAdi: '📱 Eski Telefon',
        geriDonusumDurumu: '⚠️ E-Atık Noktasına',
        durumSinifi: 'durum-ozel',
        hazirlama: 'Belediye e-atık toplama noktalarına bırakılmalı.'
    },
    {
        atikAdi: '🧃 Meyve Suyu Kutusu (Tetra Pak)',
        geriDonusumDurumu: '✅ Kağıt Kutusuna',
        durumSinifi: 'durum-evet',
        hazirlama: 'İçi boşaltılıp durulanmalı, düzleştirilmeli.'
    },
    {
        atikAdi: '💡 Ampul (Normal)',
        geriDonusumDurumu: '❌ Geri Dönüştürülemez',
        durumSinifi: 'durum-hayir',
        hazirlama: 'Normal çöpe atılmalı. Enerji tasarruflu olanlar e-atık.'
    },
    {
        atikAdi: '🧴 Şampuan Şişesi',
        geriDonusumDurumu: '✅ Plastik Kutusuna',
        durumSinifi: 'durum-evet',
        hazirlama: 'İçi boşaltılıp durulanmalı, kapak takılı bırakılabilir.'
    },
    {
        atikAdi: '🍌 Meyve Kabukları',
        geriDonusumDurumu: '✅ Kompost / Organik Atık',
        durumSinifi: 'durum-evet',
        hazirlama: 'Organik atık kutusuna veya kompost yapılabilir.'
    },
    {
        atikAdi: '🎽 Eski Kıyafetler',
        geriDonusumDurumu: '⚠️ Tekstil Kumbarası',
        durumSinifi: 'durum-ozel',
        hazirlama: 'Temiz ve kuru şekilde tekstil kumbarasına bırakılmalı.'
    },
    {
        atikAdi: '🪥 Diş Fırçası',
        geriDonusumDurumu: '❌ Geri Dönüştürülemez',
        durumSinifi: 'durum-hayir',
        hazirlama: 'Karışık malzeme olduğu için normal çöpe atılmalı.'
    },
    // Yeni eklenen atık türleri
    {
        atikAdi: '🥤 Plastik Bardak',
        geriDonusumDurumu: '❌ Geri Dönüştürülemez',
        durumSinifi: 'durum-hayir',
        hazirlama: 'Tek kullanımlık plastik bardaklar genellikle geri dönüştürülemez. Termos kullanmayı tercih edin.'
    },
    {
        atikAdi: '🧊 Strafor (Köpük)',
        geriDonusumDurumu: '❌ Geri Dönüştürülemez',
        durumSinifi: 'durum-hayir',
        hazirlama: 'Geri dönüşüm tesislerinde kabul edilmez, normal çöpe atılmalı.'
    },
    {
        atikAdi: '🍼 Bebek Bezi',
        geriDonusumDurumu: '❌ Geri Dönüştürülemez',
        durumSinifi: 'durum-hayir',
        hazirlama: 'Hijyenik atık olarak çöpe atılmalı. Çevre için bez bebek bezi düşünülebilir.'
    },
    {
        atikAdi: '🖨️ Toner / Kartuş',
        geriDonusumDurumu: '⚠️ Üretici Geri Alım',
        durumSinifi: 'durum-ozel',
        hazirlama: 'Üretici firma veya yetkili bayilere teslim edilmeli.'
    },
    {
        atikAdi: '🛢️ Motor Yağı',
        geriDonusumDurumu: '⚠️ Tehlikeli Atık',
        durumSinifi: 'durum-ozel',
        hazirlama: 'Kesinlikle lavaboya dökülmemeli. Belediyelerin atık yağ toplama noktalarına götürülmeli.'
    },
    {
        atikAdi: '🍳 Bitkisel Atık Yağ',
        geriDonusumDurumu: '⚠️ Atık Yağ Toplama',
        durumSinifi: 'durum-ozel',
        hazirlama: 'Pet şişeye doldurulup belediyelerin atık yağ kumbaralarına bırakılmalı.'
    },
    {
        atikAdi: '📦 Karton Kutu',
        geriDonusumDurumu: '✅ Kağıt Kutusuna',
        durumSinifi: 'durum-evet',
        hazirlama: 'Düzleştirilmeli, bant ve etiketler mümkünse sökülmeli.'
    },
    {
        atikAdi: '🧽 Sünger',
        geriDonusumDurumu: '❌ Geri Dönüştürülemez',
        durumSinifi: 'durum-hayir',
        hazirlama: 'Normal çöpe atılmalı. Doğal lif alternatifleri tercih edilebilir.'
    },
    {
        atikAdi: '💻 Eski Bilgisayar',
        geriDonusumDurumu: '⚠️ E-Atık Noktasına',
        durumSinifi: 'durum-ozel',
        hazirlama: 'Kişisel veriler silinmeli, belediye e-atık noktasına teslim edilmeli.'
    },
    {
        atikAdi: '🧤 Lateks Eldiven',
        geriDonusumDurumu: '❌ Geri Dönüştürülemez',
        durumSinifi: 'durum-hayir',
        hazirlama: 'Tıbbi atık olarak değerlendirilmeli, normal çöpe atılmalı.'
    }
];

// =============================================
// BÖLÜM 4: PUAN VE RÜTBE FONKSİYONLARI
// =============================================

// Atık türüne göre puan hesaplama fonksiyonu
function atikPuaniHesapla(secilenAtikTuru) {
    // if/else bloğu ile puan belirleme
    if (secilenAtikTuru === 'Plastik') {
        return 10;
    } else if (secilenAtikTuru === 'Cam') {
        return 20;
    } else if (secilenAtikTuru === 'Pil') {
        return 50;
    } else if (secilenAtikTuru === 'Kagit') {
        return 5;
    } else if (secilenAtikTuru === 'Metal') {
        return 15;
    } else {
        // Bilinmeyen atık türü için varsayılan puan
        return 0;
    }
}

// Puana göre rütbe belirleme fonksiyonu
function rutbeBelirle(mevcutPuanSayisi) {
    if (mevcutPuanSayisi >= 500) {
        return '👑 Efsane Koruyucu';
    } else if (mevcutPuanSayisi >= 200) {
        return '🛡️ Doğa Şövalyesi';
    } else if (mevcutPuanSayisi >= 100) {
        return '🌳 Geri Dönüşüm Ustası';
    } else if (mevcutPuanSayisi >= 50) {
        return '🌿 Doğa Dostu';
    } else {
        return '🌱 Çaylak';
    }
}

// Puan ve rütbe bilgilerini ekranda güncelleme fonksiyonu
function puanVeRutbeGuncelle() {
    // Puan göstergesini güncelliyoruz
    puanGostergesi.textContent = toplamPuanSayisi;

    // Rütbeyi hesaplayıp göstergesini güncelliyoruz
    const yeniRutbe = rutbeBelirle(toplamPuanSayisi);
    rutbeGostergesi.textContent = yeniRutbe;

    // Rozetleri kontrol edip güncelliyoruz
    rozetleriGuncelle();
}

// =============================================
// BÖLÜM 5: ROZET SİSTEMİ
// Puan ve atık sayısına göre rozetleri aç/kapat
// =============================================
function rozetleriGuncelle() {
    // İlk Adım rozeti - en az 1 atık kaydedilmişse açılır
    if (kayitliAtikSayisi >= 1) {
        rozetIlkAdim.classList.remove('badge-locked');
        rozetIlkAdim.classList.add('badge-unlocked');
    } else {
        rozetIlkAdim.classList.add('badge-locked');
        rozetIlkAdim.classList.remove('badge-unlocked');
    }

    // Doğa Dostu rozeti - 50 puan ve üzeri
    if (toplamPuanSayisi >= 50) {
        rozetDogaDostu.classList.remove('badge-locked');
        rozetDogaDostu.classList.add('badge-unlocked');
    } else {
        rozetDogaDostu.classList.add('badge-locked');
        rozetDogaDostu.classList.remove('badge-unlocked');
    }

    // Yeşil Elçi rozeti - 100 puan ve üzeri
    if (toplamPuanSayisi >= 100) {
        rozetYesilElci.classList.remove('badge-locked');
        rozetYesilElci.classList.add('badge-unlocked');
    } else {
        rozetYesilElci.classList.add('badge-locked');
        rozetYesilElci.classList.remove('badge-unlocked');
    }

    // Doğa Şövalyesi rozeti - 200 puan ve üzeri
    if (toplamPuanSayisi >= 200) {
        rozetDogaSovalyesi.classList.remove('badge-locked');
        rozetDogaSovalyesi.classList.add('badge-unlocked');
    } else {
        rozetDogaSovalyesi.classList.add('badge-locked');
        rozetDogaSovalyesi.classList.remove('badge-unlocked');
    }

    // Efsane Koruyucu rozeti - 500 puan ve üzeri
    if (toplamPuanSayisi >= 500) {
        rozetEfsaneKoruyucu.classList.remove('badge-locked');
        rozetEfsaneKoruyucu.classList.add('badge-unlocked');
    } else {
        rozetEfsaneKoruyucu.classList.add('badge-locked');
        rozetEfsaneKoruyucu.classList.remove('badge-unlocked');
    }

    // Koleksiyoncu rozeti - 10 ve üzeri atık kaydı
    if (kayitliAtikSayisi >= 10) {
        rozetKoleksiyoncu.classList.remove('badge-locked');
        rozetKoleksiyoncu.classList.add('badge-unlocked');
    } else {
        rozetKoleksiyoncu.classList.add('badge-locked');
        rozetKoleksiyoncu.classList.remove('badge-unlocked');
    }
}

// =============================================
// BÖLÜM 6: YARDIMCI FONKSİYONLAR
// =============================================

// Atık türüne göre uygun emoji döndüren fonksiyon
function atikEmojisiGetir(secilenAtikTuru) {
    if (secilenAtikTuru === 'Plastik') {
        return '🧴';
    } else if (secilenAtikTuru === 'Cam') {
        return '🍶';
    } else if (secilenAtikTuru === 'Pil') {
        return '🔋';
    } else if (secilenAtikTuru === 'Kagit') {
        return '📄';
    } else if (secilenAtikTuru === 'Metal') {
        return '🥫';
    } else {
        return '♻️';
    }
}

// Atık türünün görünen adını döndüren fonksiyon
function atikGorunenAdi(secilenAtikTuru) {
    if (secilenAtikTuru === 'Kagit') {
        return 'Kağıt';
    } else {
        return secilenAtikTuru;
    }
}

// Boş liste mesajının görünürlüğünü kontrol eden fonksiyon
function bosListeMesajiKontrol() {
    if (kayitliAtikSayisi > 0) {
        // Listede atık var, boş mesajını gizle
        bosListeMesaji.classList.add('gizli');
    } else {
        // Liste boş, mesajı göster
        bosListeMesaji.classList.remove('gizli');
    }
}

// Uyarı mesajı gösterme fonksiyonu
function uyariMesajiGoster(hedefForm, mesajMetni) {
    // Daha önce gösterilen mesaj varsa kaldırıyoruz
    const eskiMesaj = hedefForm.querySelector('.uyari-mesaji');
    if (eskiMesaj) {
        eskiMesaj.remove();
    }

    // Yeni uyarı mesajı oluşturuyoruz
    const uyariElementi = document.createElement('div');
    uyariElementi.className = 'uyari-mesaji';
    uyariElementi.textContent = mesajMetni;

    // Mesajı formun üstüne ekliyoruz
    hedefForm.insertBefore(uyariElementi, hedefForm.firstChild);

    // 3 saniye sonra mesajı otomatik kaldırıyoruz
    setTimeout(function () {
        uyariElementi.remove();
    }, 3000);
}

// Başarı mesajı gösterme fonksiyonu
function basariMesajiGoster(hedefForm, mesajMetni) {
    // Daha önce gösterilen mesaj varsa kaldırıyoruz
    const eskiMesaj = hedefForm.querySelector('.basari-mesaji');
    if (eskiMesaj) {
        eskiMesaj.remove();
    }

    // Yeni başarı mesajı oluşturuyoruz
    const basariElementi = document.createElement('div');
    basariElementi.className = 'basari-mesaji';
    basariElementi.textContent = mesajMetni;

    // Mesajı formun üstüne ekliyoruz
    hedefForm.insertBefore(basariElementi, hedefForm.firstChild);

    // 3 saniye sonra mesajı otomatik kaldırıyoruz
    setTimeout(function () {
        basariElementi.remove();
    }, 3000);
}

// =============================================
// BÖLÜM 7: TAB NAVİGASYONU
// Sekme butonlarına tıklanınca sayfa değiştirme
// =============================================

// Her tab butonuna addEventListener ile tıklama olayı ekliyoruz
tumTabButonlari.forEach(function (tabButonu) {
    tabButonu.addEventListener('click', function () {
        // Tıklanan butonun data-tab değerini alıyoruz
        const hedefSekmeAdi = tabButonu.getAttribute('data-tab');

        // Tüm tab butonlarından aktif sınıfını kaldırıyoruz
        tumTabButonlari.forEach(function (btn) {
            btn.classList.remove('tab-active');
        });

        // Tıklanan butona aktif sınıfı ekliyoruz
        tabButonu.classList.add('tab-active');

        // Tüm tab sayfalarını gizliyoruz
        tumTabSayfalari.forEach(function (sayfa) {
            sayfa.classList.remove('tab-page-active');
        });

        // Hedef sekme sayfasını gösteriyoruz
        // Template Literals ile eleman ID'si oluşturuyoruz
        const hedefSayfaIdsi = `sekmeSayfa${hedefSekmeAdi.charAt(0).toUpperCase() + hedefSekmeAdi.slice(1)}`;
        const hedefSayfa = document.getElementById(hedefSayfaIdsi);

        if (hedefSayfa) {
            hedefSayfa.classList.add('tab-page-active');
        }
    });
});

// =============================================
// BÖLÜM 8: ATIK KAYIT İŞLEMİ VE DOM EKLEME
// =============================================

// Ekrana atık satırı ekleme fonksiyonu (Ortak kullanım)
function atikSatiriEkranaEkle(atikId, metin, puanDegeri, fotoUrl, yeniKayitMi) {
    const yeniAtikSatiri = document.createElement('li');
    
    // Eğer fotoğraf URL'i varsa (Eski kayıtlarda veya yeni seçilmişse) listeye ekle
    if (fotoUrl) {
        const fotoElementi = document.createElement('img');
        fotoElementi.src = fotoUrl;
        fotoElementi.className = 'atik-foto-thumbnail';
        yeniAtikSatiri.appendChild(fotoElementi);
    }
    
    const bilgiMetniElementi = document.createElement('span');
    bilgiMetniElementi.className = 'task-text';
    bilgiMetniElementi.textContent = metin;

    const puanEtiketiElementi = document.createElement('span');
    puanEtiketiElementi.className = 'puan-badge';
    puanEtiketiElementi.textContent = `+${puanDegeri} Puan`;

    const silButonu = document.createElement('button');
    silButonu.className = 'delete-btn';
    silButonu.textContent = 'Sil';

    silButonu.addEventListener('click', function () {
        toplamPuanSayisi = toplamPuanSayisi - puanDegeri;
        if (toplamPuanSayisi < 0) toplamPuanSayisi = 0;
        
        kayitliAtikSayisi = kayitliAtikSayisi - 1;
        
        // Diziden atığı çıkarma işlemi
        if (aktifKullanici && kullaniciVerileri[aktifKullanici]) {
            kullaniciVerileri[aktifKullanici].kayitliAtiklar = kullaniciVerileri[aktifKullanici].kayitliAtiklar.filter(function(a) {
                return a.id !== atikId;
            });
        }

        yeniAtikSatiri.remove();
        puanVeRutbeGuncelle();
        bosListeMesajiKontrol();
        verileriKaydet();
    });

    yeniAtikSatiri.appendChild(bilgiMetniElementi);
    yeniAtikSatiri.appendChild(puanEtiketiElementi);
    yeniAtikSatiri.appendChild(silButonu);

    // Listeye ekle (yeniyse en başa, eskiyse en sona)
    if (yeniKayitMi) {
        atikListesi.insertBefore(yeniAtikSatiri, atikListesi.firstChild);
    } else {
        atikListesi.appendChild(yeniAtikSatiri);
    }
}

kaydetButonu.addEventListener('click', function () {
    const secilenAtikTuru = atikTuruSecimi.value;
    const secilenKonum = konumSecimi.value;
    const secilenFotograf = atikFotografInput.files[0];

    if (secilenAtikTuru === '') {
        uyariMesajiGoster(atikFormu, '⚠️ Lütfen bir atık türü seçiniz!');
        return;
    }

    if (secilenKonum === '') {
        uyariMesajiGoster(atikFormu, '⚠️ Lütfen bir konum seçiniz!');
        return;
    }
    
    if (!secilenFotograf) {
        uyariMesajiGoster(atikFormu, '📸 Lütfen atığı attığınızı kanıtlayan bir fotoğraf yükleyin!');
        return;
    }
    
    if (!aktifKullanici) {
        uyariMesajiGoster(atikFormu, '⚠️ Lütfen önce giriş yapınız!');
        return;
    }

    // Dosyayı asenkron okuma (Base64)
    const reader = new FileReader();
    reader.onload = function(e) {
        const fotoDataUrl = e.target.result;
        
        const kazanilanPuanSayisi = atikPuaniHesapla(secilenAtikTuru);
        toplamPuanSayisi = toplamPuanSayisi + kazanilanPuanSayisi;
        kayitliAtikSayisi = kayitliAtikSayisi + 1;

        const atikEmojisi = atikEmojisiGetir(secilenAtikTuru);
        const gorunenAtikAdi = atikGorunenAdi(secilenAtikTuru);
        
        const suankiTarih = new Date();
        const tarihMetni = `${suankiTarih.toLocaleDateString('tr-TR')} ${suankiTarih.toLocaleTimeString('tr-TR')}`;
        const atikMetni = `${atikEmojisi} ${gorunenAtikAdi} - ${secilenKonum} (${tarihMetni})`;
        const atikId = Date.now().toString();

        // Veri yapısına ekle
        kullaniciVerileri[aktifKullanici].kayitliAtiklar.push({
            id: atikId,
            metin: atikMetni,
            puan: kazanilanPuanSayisi,
            fotoUrl: fotoDataUrl
        });

        // Ekrana ekle
        atikSatiriEkranaEkle(atikId, atikMetni, kazanilanPuanSayisi, fotoDataUrl, true);

        puanVeRutbeGuncelle();
        bosListeMesajiKontrol();
        verileriKaydet();

        basariMesajiGoster(atikFormu, `✅ ${gorunenAtikAdi} başarıyla kaydedildi! +${kazanilanPuanSayisi} puan kazandınız!`);

        // Seçimleri sıfırlıyoruz
        atikTuruSecimi.value = '';
        konumSecimi.value = '';
        atikFotografInput.value = ''; // Seçilen dosyayı temizliyoruz
    };
    
    reader.readAsDataURL(secilenFotograf);
});

// =============================================
// BÖLÜM 9: KARBON AYAK İZİ HESAPLAYICISI
// Ulaşım, enerji ve beslenme verilerine göre
// yıllık karbon ayak izini hesaplıyoruz
// =============================================
karbonHesaplaButonu.addEventListener('click', function () {
    // Kullanıcının girdiği değerleri alıyoruz
    const gunlukAracKilometresSayisi = parseFloat(gunlukAracKmGirisi.value) || 0;
    const gunlukTopluTasimaSaatSayisi = parseFloat(topluTasimaSaatGirisi.value) || 0;
    const yillikUcakYolculukSayisi = parseFloat(yillikUcakSayisiGirisi.value) || 0;
    const aylikElektrikFaturaTutari = parseFloat(aylikElektrikFaturaGirisi.value) || 0;
    const aylikDogalgazFaturaTutari = parseFloat(aylikDogalgazFaturaGirisi.value) || 0;
    const gunlukDusSuresiDakika = parseFloat(gunlukSuTuketimiGirisi.value) || 0;
    const beslenmeAliskanligiSecimi = beslenmeSecimiGirisi.value;
    const gunlukEkranKullanimSaati = parseFloat(gunlukEkranSaatiGirisi.value) || 0;
    const aylikOnlineAlisverisAdedi = parseFloat(aylikOnlineAlisverisGirisi.value) || 0;

    // Ulaşım karbon hesabı (kg CO₂/yıl)
    // Ortalama araç: 0.21 kg CO₂ / km
    const aracKarbonMiktari = gunlukAracKilometresSayisi * 0.21 * 365;
    // Toplu taşıma: 0.08 kg CO₂ / km, yaklaşık saatte 30 km
    const topluTasimaKarbonMiktari = gunlukTopluTasimaSaatSayisi * 30 * 0.08 * 365;
    // Uçak yolculuğu: ortalama iç hat uçuş başına ~250 kg CO₂
    const ucakKarbonMiktari = yillikUcakYolculukSayisi * 250;

    // Enerji karbon hesabı (kg CO₂/yıl)
    // Yaklaşık hesaplama: her 100 TL elektrik ≈ 50 kg CO₂/ay
    const elektrikKarbonMiktari = (aylikElektrikFaturaTutari / 100) * 50 * 12;
    // Her 100 TL doğalgaz ≈ 80 kg CO₂/ay
    const dogalgazKarbonMiktari = (aylikDogalgazFaturaTutari / 100) * 80 * 12;
    // Duş: dakikada yaklaşık 0.1 kg CO₂ (su ısıtma enerji maliyeti)
    const suTuketimiKarbonMiktari = gunlukDusSuresiDakika * 0.1 * 365;

    // Beslenme karbon hesabı (kg CO₂/yıl)
    let beslenmeKarbonMiktari = 0;
    if (beslenmeAliskanligiSecimi === 'cok-etli') {
        beslenmeKarbonMiktari = 3300;
    } else if (beslenmeAliskanligiSecimi === 'orta-etli') {
        beslenmeKarbonMiktari = 2500;
    } else if (beslenmeAliskanligiSecimi === 'az-etli') {
        beslenmeKarbonMiktari = 1900;
    } else if (beslenmeAliskanligiSecimi === 'vejeteryan') {
        beslenmeKarbonMiktari = 1700;
    } else if (beslenmeAliskanligiSecimi === 'vegan') {
        beslenmeKarbonMiktari = 1500;
    }

    // Dijital alışkanlıklar karbon hesabı (kg CO₂/yıl)
    // İnternet kullanımı: saatte yaklaşık 0.036 kg CO₂
    const dijitalKarbonMiktari = gunlukEkranKullanimSaati * 0.036 * 365;
    // Online alışveriş kargo: her kargo yaklaşık 0.5 kg CO₂
    const kargoKarbonMiktari = aylikOnlineAlisverisAdedi * 0.5 * 12;

    // Toplam yıllık karbon ayak izi
    const toplamKarbonAyakIziMiktari = Math.round(
        aracKarbonMiktari + topluTasimaKarbonMiktari + ucakKarbonMiktari +
        elektrikKarbonMiktari + dogalgazKarbonMiktari + suTuketimiKarbonMiktari +
        beslenmeKarbonMiktari +
        dijitalKarbonMiktari + kargoKarbonMiktari
    );

    // Sonucu ekrana yazdırıyoruz
    karbonSonucDegeri.textContent = toplamKarbonAyakIziMiktari.toLocaleString('tr-TR');

    // Sonuca göre yorum belirliyoruz
    let karbonYorumMetni = '';
    let karbonIpucuMetni = '';

    if (toplamKarbonAyakIziMiktari <= 4000) {
        karbonYorumMetni = '🌿 Harika! Karbon ayak izin düşük seviyede.';
        karbonIpucuMetni = 'Böyle devam et! Doğaya olan katkın çok değerli.';
    } else if (toplamKarbonAyakIziMiktari <= 8000) {
        karbonYorumMetni = '🌍 Ortalama seviyede. İyileştirme yapabilirsin!';
        karbonIpucuMetni = 'Toplu taşıma kullanımını artırarak, duş süresini kısaltarak ve enerji tasarrufu yaparak izi azaltabilirsin.';
    } else if (toplamKarbonAyakIziMiktari <= 12000) {
        karbonYorumMetni = '⚠️ Karbon ayak izin yüksek sayılır.';
        karbonIpucuMetni = 'Araç yerine toplu taşıma kullan, uçak yolculuklarını azalt, kargo siparişlerini birleştir.';
    } else {
        karbonYorumMetni = '🔴 Karbon ayak izin çok yüksek!';
        karbonIpucuMetni = 'Acil önlemler al: Uçak yerine tren tercih et, enerji tüketimini düşür, bitkisel beslenmeyi artır, gereksiz online siparişlerden kaçın.';
    }

    karbonSonucYorumu.textContent = karbonYorumMetni;
    karbonSonucIpucu.textContent = karbonIpucuMetni;

    // Sonuç alanını görünür yapıyoruz
    karbonSonucAlani.classList.remove('gizli');
});

// =============================================
// BÖLÜM 10: ATIK REHBERİ TABLOSU DOLDURMA
// Sayfa yüklendiğinde rehber tablosunu dolduruyoruz
// =============================================
function rehberTablosunuDoldur(filtreMetni) {
    // Tablo gövdesini temizliyoruz
    rehberTabloGovdesi.innerHTML = '';

    // Filtreyi küçük harfe çeviriyoruz
    const kucukHarfFiltre = filtreMetni.toLowerCase();

    // Filtrelenmiş veri sayısını tutacak değişken
    let eslesmeSayisi = 0;

    // Her bir atık verisi için satır oluşturuyoruz
    atikRehberVerileri.forEach(function (atikVerisi) {
        // Arama filtresiyle eşleşiyor mu kontrol ediyoruz
        const atikAdiKucukHarf = atikVerisi.atikAdi.toLowerCase();
        const hazirlamaKucukHarf = atikVerisi.hazirlama.toLowerCase();

        if (atikAdiKucukHarf.indexOf(kucukHarfFiltre) !== -1 || hazirlamaKucukHarf.indexOf(kucukHarfFiltre) !== -1) {
            // Tablo satırı oluşturuyoruz
            const tabloSatiri = document.createElement('tr');

            // Atık adı hücresi
            const atikAdiHucresi = document.createElement('td');
            atikAdiHucresi.textContent = atikVerisi.atikAdi;

            // Geri dönüşüm durumu hücresi
            const durumHucresi = document.createElement('td');
            durumHucresi.textContent = atikVerisi.geriDonusumDurumu;
            durumHucresi.className = atikVerisi.durumSinifi;

            // Hazırlama bilgisi hücresi
            const hazirlamaHucresi = document.createElement('td');
            hazirlamaHucresi.textContent = atikVerisi.hazirlama;

            // Hücreleri satıra ekliyoruz (appendChild ile)
            tabloSatiri.appendChild(atikAdiHucresi);
            tabloSatiri.appendChild(durumHucresi);
            tabloSatiri.appendChild(hazirlamaHucresi);

            // Satırı tabloya ekliyoruz
            rehberTabloGovdesi.appendChild(tabloSatiri);

            eslesmeSayisi = eslesmeSayisi + 1;
        }
    });

    // Eğer hiç sonuç bulunamadıysa mesaj gösteriyoruz
    if (eslesmeSayisi === 0) {
        const bosSatir = document.createElement('tr');
        const bosHucre = document.createElement('td');
        bosHucre.setAttribute('colspan', '3');
        bosHucre.className = 'arama-sonuc-yok';
        bosHucre.textContent = 'Aramanızla eşleşen atık bulunamadı.';
        bosSatir.appendChild(bosHucre);
        rehberTabloGovdesi.appendChild(bosSatir);
    }
}

// Sayfa ilk açıldığında tabloyu dolduruyoruz (filtre olmadan)
rehberTablosunuDoldur('');

// Arama kutusuna yazıldıkça tabloyu filtreliyoruz
atikAramaKutusu.addEventListener('input', function () {
    const aramaMetni = atikAramaKutusu.value;
    rehberTablosunuDoldur(aramaMetni);
});

// =============================================
// BÖLÜM 11: BELEDİYE ATIK TOPLAMA TALEBİ
// Belediye formunun gönderilmesi
// =============================================
belediyeGonderButonu.addEventListener('click', function () {
    const secilenBelediyeAtikTuru = belediyeAtikTuruSecimi.value;
    const girilenAdresBilgisi = belediyeAdresGirisi.value;

    // Boş alan kontrolü
    if (secilenBelediyeAtikTuru === '') {
        uyariMesajiGoster(document.getElementById('belediyeFormu'), '⚠️ Lütfen atık/eşya türünü seçiniz!');
        return;
    }

    if (girilenAdresBilgisi.trim() === '') {
        uyariMesajiGoster(document.getElementById('belediyeFormu'), '⚠️ Lütfen adres bilginizi giriniz!');
        return;
    }

    // Başarı mesajı gösteriyoruz (Template Literals ile)
    basariMesajiGoster(
        document.getElementById('belediyeFormu'),
        `✅ ${secilenBelediyeAtikTuru} için atık toplama talebiniz oluşturuldu! Belediye en kısa sürede sizinle iletişime geçecektir.`
    );

    // Formu temizliyoruz
    belediyeAtikTuruSecimi.value = '';
    belediyeAdresGirisi.value = '';
    belediyeNotGirisi.value = '';
});

// =============================================
// BÖLÜM 12: EŞYA TAKAS PANOSU
// Yeni ilan ekleme işlemi
// =============================================

// Kategori emojisi döndüren yardımcı fonksiyon
function takasKategoriEmojisiGetir(kategoriAdi) {
    if (kategoriAdi === 'Elektronik') {
        return '💡';
    } else if (kategoriAdi === 'Mobilya') {
        return '🪑';
    } else if (kategoriAdi === 'Kitap') {
        return '📚';
    } else if (kategoriAdi === 'Giyim') {
        return '👕';
    } else if (kategoriAdi === 'Mutfak') {
        return '🍳';
    } else {
        return '📦';
    }
}

// İlan ekle butonuna tıklanınca çalışacak fonksiyon
takasEkleButonu.addEventListener('click', function () {
    const girilenEsyaAdi = takasEsyaAdiGirisi.value;
    const secilenKategoriAdi = takasKategoriSecimi.value;
    const secilenDurumBilgisi = takasDurumSecimi.value;

    // Boş alan kontrolü
    if (girilenEsyaAdi.trim() === '') {
        uyariMesajiGoster(document.getElementById('takasFormu'), '⚠️ Lütfen eşya adını giriniz!');
        return;
    }

    if (secilenKategoriAdi === '') {
        uyariMesajiGoster(document.getElementById('takasFormu'), '⚠️ Lütfen bir kategori seçiniz!');
        return;
    }

    // Bugünün tarihini alıyoruz
    const bugunTarihi = new Date();
    const tarihFormati = bugunTarihi.toLocaleDateString('tr-TR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    // Kategori emojisini alıyoruz
    const kategoriEmojisi = takasKategoriEmojisiGetir(secilenKategoriAdi);

    // Yeni ilan kartı oluşturuyoruz (createElement ile)
    const yeniIlanKarti = document.createElement('div');
    yeniIlanKarti.className = 'takas-ilan';

    // İlan üst kısım (kategori + durum)
    const ilanUstKismi = document.createElement('div');
    ilanUstKismi.className = 'takas-ilan-ust';

    const kategoriElementi = document.createElement('span');
    kategoriElementi.className = 'takas-ilan-kategori';
    kategoriElementi.textContent = `${kategoriEmojisi} ${secilenKategoriAdi}`;

    const durumElementi = document.createElement('span');
    // Durum sınıfını belirliyoruz
    if (secilenDurumBilgisi === 'Ücretsiz') {
        durumElementi.className = 'takas-ilan-durum durum-ucretsiz';
        durumElementi.textContent = 'Ücretsiz';
    } else {
        durumElementi.className = 'takas-ilan-durum durum-takas';
        durumElementi.textContent = 'Takas';
    }

    ilanUstKismi.appendChild(kategoriElementi);
    ilanUstKismi.appendChild(durumElementi);

    // İlan başlığı
    const ilanBasligi = document.createElement('h4');
    ilanBasligi.className = 'takas-ilan-baslik';
    ilanBasligi.textContent = girilenEsyaAdi;

    // İlan tarihi
    const ilanTarihi = document.createElement('p');
    ilanTarihi.className = 'takas-ilan-tarih';
    ilanTarihi.textContent = `📅 ${tarihFormati}`;

    // Elemanları ilan kartına ekliyoruz (appendChild ile)
    yeniIlanKarti.appendChild(ilanUstKismi);
    yeniIlanKarti.appendChild(ilanBasligi);
    yeniIlanKarti.appendChild(ilanTarihi);

    // İlan kartını panonun başına ekliyoruz
    takasPanosu.insertBefore(yeniIlanKarti, takasPanosu.firstChild);

    // Başarı mesajı gösteriyoruz
    basariMesajiGoster(
        document.getElementById('takasFormu'),
        `✅ "${girilenEsyaAdi}" ilanınız panoya eklendi!`
    );

    // Formu temizliyoruz
    takasEsyaAdiGirisi.value = '';
    takasKategoriSecimi.value = '';
});
