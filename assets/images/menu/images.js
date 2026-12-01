/* NexCafe — foto katalog menu.
   SATU-SATUNYA tempat untuk mengatur foto menu. Satu baris = satu menu (urut sesuai katalog).

   url : tautan foto langsung (https://...). Jika diisi, foto ini yang dipakai dan pencarian dilewati.
   wiki: judul artikel Wikipedia (foto utama artikelnya dipakai), dicoba paling dulu setelah url.
   q   : kata kunci pencarian foto (Wikimedia Commons), dicoba berurutan dari yang paling spesifik.
         Foto hanya dipakai jika nama berkas-nya memuat kata kunci tersebut, supaya sesuai dengan menunya.

   Foto yang ditemukan disimpan di browser, jadi pencarian hanya terjadi sekali per perangkat.
   Untuk mengunci foto tertentu: salin tautan fotonya lalu tempel di url menu tersebut. */
window.NEXCAFE_MENU_IMAGES = {
  "nasi-goreng": { url: "", wiki: ["Nasi goreng"], q: ["nasi goreng"] }, // Nasi Goreng NexCafe
  "mie-goreng": { url: "", wiki: ["Mie goreng"], q: ["mie goreng", "mi goreng"] }, // Mie Goreng Mamak / Jawa
  "ayam-geprek": { url: "", wiki: ["Ayam geprek", "Ayam penyet"], q: ["ayam geprek", "ayam penyet"] }, // Rice Bowl Ayam Geprek Mozzarella
  "sambal-matah": { url: "", wiki: ["Sambal matah"], q: ["sambal matah", "ayam goreng"] }, // Nasi Ayam Sambal Matah
  "spaghetti-rendang": { url: "", wiki: ["Rendang"], q: ["spaghetti rendang", "spaghetti beef", "rendang"] }, // Spaghetti Rendang Fusion
  "lada-hitam": { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Beef_Steak_in_Black_Pepper_Sauce.jpg/960px-Beef_Steak_in_Black_Pepper_Sauce.jpg", wiki: [], q: ["black pepper beef", "beef black pepper", "lada hitam"] }, // Nasi Daging Sapi Lada Hitam
  "soto-ayam": { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Soto_ayam.JPG/960px-Soto_ayam.JPG", wiki: ["Soto ayam"], q: ["soto ayam"] }, // Soto Ayam Lamongan
  "nasi-gila": { url: "", wiki: ["Nasi gila"], q: ["nasi gila", "nasi goreng"] }, // Nasi Gila NexCafe
  "aglio-olio": { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Spaghetti_aglio_e_olio_KB.jpg/960px-Spaghetti_aglio_e_olio_KB.jpg", wiki: ["Spaghetti aglio e olio"], q: ["aglio e olio", "aglio olio", "spaghetti aglio"] }, // Spaghetti Aglio Olio Tuna Pedas
  "ayam-kremes": { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Ayam_Goreng_Kremes.jpg/960px-Ayam_Goreng_Kremes.jpg", wiki: ["Ayam goreng"], q: ["ayam goreng kremes", "ayam kremes", "ayam goreng"] }, // Ayam Goreng Kremes
  "kopi-susu": { url: "", wiki: ["Kopi susu"], q: ["kopi susu", "iced coffee", "es kopi"] }, // Kopi Susu Gula Aren
  "kopi-pandan": { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Iced_latte_-_BROR_2025-04-26.jpg/960px-Iced_latte_-_BROR_2025-04-26.jpg", wiki: [], q: ["kopi pandan", "pandan latte", "iced latte"] }, // Es Kopi Pandan Latte
  "avocado-espresso": { url: "", wiki: [], q: ["avocado coffee", "alpukat kopi", "jus alpukat", "avocado juice"] }, // Alpukat Espresso
  "teh-tarik": { url: "", wiki: ["Teh tarik"], q: ["teh tarik"] }, // Teh Tarik Busa Dingin
  "dirty-matcha": { url: "", wiki: ["Matcha"], q: ["iced matcha", "matcha latte", "matcha"] }, // Es Matcha Espresso
  "es-kunyit": { url: "", wiki: ["Kunyit asam", "Jamu"], q: ["kunyit asam", "jamu kunyit", "jamu"] }, // Es Kunyit Asam Modern
  "klepon-latte": { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Klepon_Khas_Tulungagung.jpg/960px-Klepon_Khas_Tulungagung.jpg", wiki: ["Klepon"], q: ["klepon latte", "es klepon", "klepon"] }, // Ice Klepon Latte
  "lemon-tea": { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Iced_Tea_with_Lemon%2C_First_Watch%2C_Melbourne%2C_Florida.jpg/960px-Iced_Tea_with_Lemon%2C_First_Watch%2C_Melbourne%2C_Florida.jpg", wiki: ["Iced tea"], q: ["iced lemon tea", "lemon tea", "es teh"] }, // Es Teh Kampul / Lemon Tea
  "boba-earl-grey": { url: "", wiki: ["Bubble tea"], q: ["bubble tea", "boba milk tea", "boba"] }, // Earl Grey Milk Tea Boba
  "cokelat-lokal": { url: "", wiki: ["Hot chocolate"], q: ["hot chocolate", "es cokelat", "chocolate drink"] }, // Cokelat Tubruk Lokal
  "cireng": { url: "", wiki: ["Cireng"], q: ["cireng"] }, // Cireng Bumbu Rujak
  "roti-bakar": { url: "", wiki: ["Roti bakar", "Kaya toast"], q: ["roti bakar", "roti bakar bandung", "toast"] }, // Roti Bakar Bandung Srikaya / Cokelat Keju
  "pisang-goreng": { url: "", wiki: ["Pisang goreng"], q: ["pisang goreng keju", "pisang goreng", "fried banana"] }, // Pisang Goreng Pasir Keju Cokelat
  "tahu-cabe": { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Tahu_goreng_crispy.jpg/960px-Tahu_goreng_crispy.jpg", wiki: ["Tahu goreng"], q: ["tahu cabe garam", "tahu goreng", "fried tofu"] }, // Tahu Cabe Garam
  "pempek": { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Pempek_campur.JPG/960px-Pempek_campur.JPG", wiki: ["Pempek"], q: ["pempek", "empek-empek", "empek empek"] }, // Pempek Palembang Mix
  "singkong-keju": { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Tapioca_Chips.jpg/960px-Tapioca_Chips.jpg", wiki: ["Singkong goreng"], q: ["singkong goreng", "fried cassava", "cassava"] }, // Singkong Goreng Merekah Keju
  "durian-pastry": { url: "", wiki: ["Durian"], q: ["durian pancake", "durian croissant", "durian"] }, // Pancake / Croissant Durian
  "toast-kaya": { url: "", wiki: ["Kaya toast"], q: ["kaya toast", "roti kaya"] }, // Toast Kaya Butter
  "platter": { url: "", wiki: ["French fries"], q: ["french fries sausage", "kentang goreng", "french fries"] }, // Kentang & Sosis Goreng Platter
  "kue-cubit": { url: "", wiki: ["Kue cubit"], q: ["kue cubit"] }, // Kue Cubit Half-Baked
  "bakso-urat": { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Bakso_Indonesian_Meatball_Soup_from_Solo.jpg/960px-Bakso_Indonesian_Meatball_Soup_from_Solo.jpg", wiki: ["Bakso"], q: ["bakso urat", "bakso"] }, // Bakso Urat Kuah Spesial
  "bakso-bakar": { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Bakso_Bakar_Salah_Satu_Makanan_Khas_Dari_Malang.jpg/960px-Bakso_Bakar_Salah_Satu_Makanan_Khas_Dari_Malang.jpg", wiki: ["Bakso bakar", "Bakso"], q: ["bakso bakar", "sate bakso", "bakso"] }, // Bakso Bakar Pedas Manis
  "mie-ayam-bakso": { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Mi_ayam_jamur.JPG/960px-Mi_ayam_jamur.JPG", wiki: ["Mie ayam"], q: ["mie ayam bakso", "mie ayam"] }, // Mie Ayam Bakso Komplit
  "sop-iga": { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Sop_Konro.JPG/960px-Sop_Konro.JPG", wiki: ["Sop buntut", "Sop iga"], q: ["sop iga", "sop buntut", "beef rib soup"] }, // Sop Iga Sapi Bening
  "iga-bakar": { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Sup_iga_bakar_Sawahlunto.jpg/960px-Sup_iga_bakar_Sawahlunto.jpg", wiki: ["Iga bakar"], q: ["iga bakar", "grilled ribs", "iga"] }, // Iga Bakar Madu
  "cilung": { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Cilung_Foto_5.jpg/960px-Cilung_Foto_5.jpg", wiki: ["Cilung"], q: ["cilung", "aci digulung"] }, // Cilung Bumbu Pedas
  "batagor": { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Batagor_Savoy_Homann_Bandung.jpg/960px-Batagor_Savoy_Homann_Bandung.jpg", wiki: ["Batagor"], q: ["batagor"] }, // Batagor Bandung
  "siomay": { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Siomay_Bandung.jpg/960px-Siomay_Bandung.jpg", wiki: ["Siomay"], q: ["siomay", "shumai", "dim sum"] }, // Siomay Bandung
  "seblak": { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Seblak_2.jpg/960px-Seblak_2.jpg", wiki: ["Seblak"], q: ["seblak"] }, // Seblak Ceker Pedas
  "cimol": { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Cimol_2.jpg/960px-Cimol_2.jpg", wiki: ["Cimol"], q: ["cimol"] }, // Cimol Bojot Pedas
  "tahu-bulat": { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Tahu_Bulat.jpg/960px-Tahu_Bulat.jpg", wiki: ["Tahu bulat"], q: ["tahu bulat", "tahu goreng"] }, // Tahu Bulat Digoreng Dadakan
  "sate-taichan": { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Sate_Taichan_BBQ.jpg/960px-Sate_Taichan_BBQ.jpg", wiki: ["Sate taichan", "Satay"], q: ["sate taichan", "sate ayam", "satay"] }, // Sate Taichan Pedas
  "es-cendol": { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Jakarta_street-side_Es_Cendol_4.jpg/960px-Jakarta_street-side_Es_Cendol_4.jpg", wiki: ["Cendol"], q: ["es cendol", "cendol"] }, // Es Cendol Dawet Gula Merah
};
