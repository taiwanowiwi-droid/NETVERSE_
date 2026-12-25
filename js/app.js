// =========================================================================
    // 1. DEFINISI 11 MENU UTAMA
    // =========================================================================
    const MENUS = [
      { id: 'beranda', label: 'Beranda', icon: 'home' },
      { id: 'komputer', label: 'Katalog Komputer', icon: 'cpu' },
      { id: 'jaringan', label: 'Katalog Jaringan', icon: 'router' },
      { id: 'arduino', label: 'Elektronika & Arduino', icon: 'circuit-board' },
      { id: 'perpustakaan', label: 'Perpustakaan', icon: 'book-open' },
      { id: 'materi', label: 'Materi Pembelajaran', icon: 'graduation-cap' },
      { id: 'tutorial', label: 'Tutorial Praktik', icon: 'wrench' },
      { id: 'diagnostik', label: 'Diagnostik & Troubleshooting', icon: 'stethoscope' },
      { id: 'tools', label: 'Tools & Utilitas', icon: 'calculator' },
      { id: 'berita', label: 'Berita Teknologi', icon: 'newspaper' },
      { id: 'admin', label: 'Dashboard Admin', icon: 'shield-check' }
    ];

    // =========================================================================
    // 2. DEFINISI 8 KATEGORI UTAMA KATALOG + DESKRIPSI DINAMIS
    // =========================================================================
    const TKJ_CATEGORIES = [
      {
        name: 'Komponen PC',
        icon: 'cpu',
        description: 'Perangkat keras internal komputer desktop seperti motherboard, prosesor (CPU), RAM, storage SSD/HDD, VGA/GPU, dan power supply (PSU).'
      },
      {
        name: 'Komponen Laptop',
        icon: 'laptop',
        description: 'Suku cadang dan modul internal laptop seperti RAM SO-DIMM, baterai Li-Ion, layar LCD/LED, keyboard internal, kipas pendingin, dan SSD NVMe.'
      },
      {
        name: 'Kabel & Konektor',
        icon: 'cable',
        description: 'Media penghantar sinyal data dan daya seperti kabel UTP/STP Cat6, fiber optic, konektor RJ45, patch cord, HDMI, dan kabel power.'
      },
      {
        name: 'Peralatan Jaringan',
        icon: 'hammer',
        description: 'Alat bantu instalasi, terminasi, dan pengujian jaringan seperti tang crimping, LAN tester, punch down tool, stripper kabel, dan fusion splicer.'
      },
      {
        name: 'Perangkat Jaringan',
        icon: 'router',
        description: 'Perangkat aktif pengatur lalu lintas data seperti router MikroTik, managed/unmanaged switch, access point Wi-Fi, modem, dan media converter.'
      },
      {
        name: 'Peralatan Komputer & Servis',
        icon: 'wrench',
        description: 'Perlengkapan perakitan, perawatan, dan perbaikan perangkat keras seperti set obeng presisi, thermal paste, blower/solder, dan PSU tester.'
      },
      {
        name: 'Elektronika & Arduino',
        icon: 'circuit-board',
        description: 'Mikrokontroler (Arduino Uno, ESP32), modul sensor (DHT11, ultrasonik), aktuator relay, breadboard, dan komponen dasar rangkaian IoT.'
      },
      {
        name: 'Periferal & Aksesori',
        icon: 'keyboard',
        description: 'Perangkat pendukung eksternal seperti keyboard mekanikal, mouse ergonomis, monitor LED, webcam, USB hub, headset, dan docking station.'
      }
    ];

    function getCategoryMeta(name) {
      return TKJ_CATEGORIES.find(c => c.name === name) || null;
    }

    // Helper fallback placeholder visual bersih
    function makePlaceholder(text) {
      return `https://placehold.co/800x500/EBF3FE/2878E5?text=${encodeURIComponent(text)}`;
    }

    function escapeHtmlAttr(val) {
      return String(val ?? '')
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    }

    // =========================================================================
    // 3. DATA AWAL KATALOG: MINIMAL 2 BARANG PER KATEGORI (16 BARANG, TANPA HARGA)
    // =========================================================================
    const DEFAULT_CATALOG = [
      // 1. Komponen PC
      {
        id: 'pc-1',
        category: 'Komponen PC',
        name: 'Motherboard ATX / mATX (Chipset B360M)',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
        description: 'Papan sirkuit cetak utama (PCB) yang menghubungkan prosesor, RAM, penyimpanan, dan kartu ekspansi pada PC desktop.',
        howItWorks: 'Menyalurkan daya listrik dari PSU secara teratur serta mengelola jalur komunikasi data berkecepatan tinggi antar komponen melalui chipset dan bus.',
        specs: 'Socket LGA1151/AM4, Slot RAM DDR4 Dual-Channel, PCIe x16, Port SATA III, Slot M.2 NVMe, Gigabit LAN.',
        usage: 'Fondasi utama perakitan komputer desktop, laboratorium TKJ, dan PC workstation.'
      },
      {
        id: 'pc-2',
        category: 'Komponen PC',
        name: 'Processor (CPU) Multi-Core Desktop',
        image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=800&q=80',
        description: 'Unit pemroses pusat yang mengeksekusi instruksi sistem operasi, aplikasi, serta perhitungan logika dan aritmatika.',
        howItWorks: 'Menjalankan siklus Fetch, Decode, dan Execute pada instruksi biner yang diambil dari memori RAM dalam frekuensi gigahertz (GHz).',
        specs: 'Arsitektur x86-64, 6–12 Core, Cache L3 hingga 32MB, Base Clock 3.0–3.8 GHz, TDP 65W–125W.',
        usage: 'Pemrosesan multitasking, virtualisasi server (VirtualBox/Proxmox), dan kompilasi program.'
      },

      // 2. Komponen Laptop
      {
        id: 'lap-1',
        category: 'Komponen Laptop',
        name: 'RAM SO-DIMM DDR4 / DDR5 Laptop',
        image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=800&q=80',
        description: 'Modul memori berukuran ringkas khusus laptop untuk menyimpan data aplikasi yang sedang aktif.',
        howItWorks: 'Menyimpan bit data sementara dalam sel kapasitor berkecepatan tinggi agar CPU laptop dapat mengakses instruksi tanpa jeda.',
        specs: 'Form Factor SO-DIMM 260-pin, Kapasitas 8GB / 16GB, Kecepatan 3200 MHz – 4800 MHz, Tegangan 1.1V–1.2V.',
        usage: 'Upgrade performa laptop untuk menjalankan emulator jaringan dan aplikasi desain.'
      },
      {
        id: 'lap-2',
        category: 'Komponen Laptop',
        name: 'SSD M.2 NVMe & Baterai Li-Ion Laptop',
        image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80',
        description: 'Media penyimpanan solid-state berkecepatan tinggi serta modul baterai internal isi ulang untuk laptop.',
        howItWorks: 'SSD menyimpan data secara permanen pada chip NAND flash via jalur PCIe, sedangkan baterai menyuplai daya DC saat tanpa adaptor.',
        specs: 'SSD M.2 2280 PCIe Gen4 (baca hingga 5000 MB/s), Baterai Li-Ion/Li-Po 3-Cell/4-Cell 45–60Wh.',
        usage: 'Mempercepat booting sistem operasi dan menjaga mobilitas laptop saat praktikum.'
      },

      // 3. Kabel & Konektor
      {
        id: 'cab-1',
        category: 'Kabel & Konektor',
        name: 'Kabel UTP Cat6 & Konektor RJ45',
        image: 'https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&w=800&q=80',
        description: 'Media transmisi kabel tembaga berpasangan terpilin lengkap dengan konektor modular 8-pin Ethernet.',
        howItWorks: 'Mengirimkan sinyal listrik secara diferensial melalui 4 pasang kabel terpilin untuk meminimalkan interferensi elektromagnetik.',
        specs: 'Standar T568B/T568A, 23 AWG Tembaga Murni, Frekuensi 250 MHz, Kecepatan hingga 10 Gbps (jarak pendek).',
        usage: 'Instalasi jaringan LAN Straight-Through (PC ke Switch) dan distribusi akses internet.'
      },
      {
        id: 'cab-2',
        category: 'Kabel & Konektor',
        name: 'Kabel Fiber Optic Patch Cord & Konektor SC/LC',
        image: 'https://images.unsplash.com/photo-1551703599-6b3e8379aa8c?auto=format&fit=crop&w=800&q=80',
        description: 'Kabel transmisi serat kaca berkecepatan tinggi dengan konektor presisi rendah redaman.',
        howItWorks: 'Memantulkan pulsa cahaya laser secara total di dalam core serat optik sehingga mampu mengirim data jarak kilometer.',
        specs: 'Single-Mode (OS2) / Multi-Mode (OM3), Konektor SC-UPC / LC-UPC, Diameter jacket 3.0mm.',
        usage: 'Penghubung backbone antar gedung, OLT/ONT FTTH, dan perangkat server core.'
      },

      // 4. Peralatan Jaringan
      {
        id: 'ntool-1',
        category: 'Peralatan Jaringan',
        name: 'Tang Crimping RJ45 / RJ11 Modular',
        image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
        description: 'Alat mekanis multifungsi untuk memotong, mengupas jaket kabel UTP, dan mengunci konektor RJ45.',
        howItWorks: 'Tuas tekanan mendorong pin kuningan pada konektor RJ45 hingga menembus isolasi kabel tembaga secara presisi.',
        specs: 'Material baja karbon, kompatibel RJ45 (8P8C) & RJ11 (6P4C), pisau pemotong terintegrasi.',
        usage: 'Pembuatan kabel patch cord LAN mandiri pada praktikum jaringan dasar.'
      },
      {
        id: 'ntool-2',
        category: 'Peralatan Jaringan',
        name: 'LAN Cable Tester Digital & Tone Generator',
        image: 'https://images.unsplash.com/photo-1544197151-b926b60d8d8a?auto=format&fit=crop&w=800&q=80',
        description: 'Alat pengujian kontinuitas kabel untuk mendeteksi kabel putus, hubung singkat, atau urutan pin terbalik.',
        howItWorks: 'Mengirim sinyal uji berurutan ke pin 1–8 di unit utama dan menampilkan urutan penerimaan lewat indikator LED/LCD.',
        specs: 'Dukungan RJ45/RJ11, mode pengujian Auto & Slow, unit Master dan Remote terpisah.',
        usage: 'Verifikasi kelayakan kabel LAN sebelum dihubungkan ke switch atau router.'
      },

      // 5. Perangkat Jaringan
      {
        id: 'ndev-1',
        category: 'Perangkat Jaringan',
        name: 'Router MikroTik / Enterprise Gigabit',
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
        description: 'Perangkat inti Layer 3 untuk menghubungkan jaringan berbeda serta mengatur manajemen trafik dan firewall.',
        howItWorks: 'Memeriksa alamat IP tujuan setiap paket data dan mencocokkannya dengan tabel routing untuk diteruskan ke gateway.',
        specs: '5–10 Port Gigabit Ethernet, RouterOS, Dukungan VLAN, NAT, DHCP Server, Queue Bandwidth.',
        usage: 'Gateway utama jaringan sekolah, manajemen hotspot, dan routing antar subnet.'
      },
      {
        id: 'ndev-2',
        category: 'Perangkat Jaringan',
        name: 'Managed Switch 24 Port & Access Point Wi-Fi 6',
        image: 'https://images.unsplash.com/photo-1606904825846-647eb07f5be2?auto=format&fit=crop&w=800&q=80',
        description: 'Switch Layer 2 berkapasitas besar yang dipadukan dengan pemancar nirkabel dual-band berstandar modern.',
        howItWorks: 'Switch meneruskan frame berdasarkan tabel MAC address, sedangkan Access Point mengubah sinyal LAN ke radio Wi-Fi.',
        specs: '24 Port RJ45 Gigabit, IEEE 802.1Q VLAN, Wi-Fi 6 (802.11ax), dukungan PoE, keamanan WPA3.',
        usage: 'Distribusi koneksi LAN laboratorium dan cakupan Wi-Fi stabil di ruang kelas.'
      },

      // 6. Peralatan Komputer & Servis
      {
        id: 'srv-1',
        category: 'Peralatan Komputer & Servis',
        name: 'Set Obeng Presisi Magnetik & Gelang Anti-Statis',
        image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80',
        description: 'Paket perkakas bongkar pasang komponen komputer dan pelindung komponen dari pelepasan listrik statis (ESD).',
        howItWorks: 'Ujung magnetik memudahkan pemasangan baut kecil, sedangkan gelang ESD menyalurkan muatan statis tubuh ke ground.',
        specs: '24–64 mata obeng CR-V (Phillips, Torx, Flat), pegangan ergonomis, tali ESD 1 MΩ resistor.',
        usage: 'Perakitan PC, pembersihan motherboard, dan penggantian suku cadang laptop secara aman.'
      },
      {
        id: 'srv-2',
        category: 'Peralatan Komputer & Servis',
        name: 'Thermal Paste & PSU Tester Digital',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
        description: 'Pasta penghantar panas untuk prosesor serta alat ukur kestabilan tegangan keluaran Power Supply PC.',
        howItWorks: 'Thermal paste mengisi celah udara mikro antara CPU dan heatsink; PSU tester membaca voltase jalur +12V, +5V, dan +3.3V.',
        specs: 'Konduktivitas termal tinggi non-konduktif, Tester kompatibel 20/24-pin ATX, SATA, PCIe.',
        usage: 'Perawatan suhu CPU (repasting) dan diagnosa cepat kerusakan daya komputer.'
      },

      // 7. Elektronika & Arduino
      {
        id: 'ard-1',
        category: 'Elektronika & Arduino',
        name: 'ESP32 DevKit Wi-Fi + Bluetooth',
        image: 'https://images.unsplash.com/photo-1553406830-ef2513450d76?auto=format&fit=crop&w=800&q=80',
        description: 'Board mikrokontroler IoT dual-core dengan konektivitas nirkabel Wi-Fi dan Bluetooth terintegrasi.',
        howItWorks: 'Menjalankan program C++/MicroPython untuk membaca sensor, memproses logika, lalu mengirim data ke dashboard via HTTP/MQTT.',
        specs: 'Dual-Core 32-bit LX6 240MHz, Tegangan 3.3V, 30–38 Pin GPIO, ADC 12-bit, Wi-Fi 802.11 b/g/n.',
        usage: 'Proyek smart classroom, monitoring suhu ruang server, dan otomasi berbasis web.'
      },
      {
        id: 'ard-2',
        category: 'Elektronika & Arduino',
        name: 'Arduino Uno R3 & Modul Sensor DHT11 / Relay',
        image: 'https://images.unsplash.com/photo-1608564697071-ddf911d81370?auto=format&fit=crop&w=800&q=80',
        description: 'Board edukasi standar untuk belajar pemrograman mikrokontroler lengkap dengan sensor suhu dan saklar relay.',
        howItWorks: 'Chip ATmega328P membaca sinyal digital dari sensor suhu DHT11 lalu memicu pin relay untuk mengontrol beban listrik.',
        specs: '14 Pin Digital I/O (6 PWM), 6 Input Analog, Flash 32KB, Relay 5V 10A 250V AC.',
        usage: 'Pembelajaran logika elektronika dasar, sistem kipas otomatis, dan robotika pemula.'
      },

      // 8. Periferal & Aksesori
      {
        id: 'per-1',
        category: 'Periferal & Aksesori',
        name: 'Keyboard Mekanikal & Mouse Ergonomis',
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
        description: 'Perangkat input eksternal untuk pengetikan kode dan navigasi antarmuka yang cepat serta nyaman.',
        howItWorks: 'Mengubah tekanan switch mekanikal dan pergerakan sensor optik menjadi sinyal USB HID ke sistem operasi.',
        specs: 'Koneksi USB / Wireless 2.4GHz, Anti-Ghosting, Sensor optik 800–3200 DPI, plug & play.',
        usage: 'Konfigurasi terminal server Linux, pemrograman web, dan aktivitas laboratorium harian.'
      },
      {
        id: 'per-2',
        category: 'Periferal & Aksesori',
        name: 'Monitor LED IPS & USB-C Docking Hub',
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
        description: 'Layar tampilan eksternal beresolusi tinggi serta hub ekspansi port untuk laptop modern.',
        howItWorks: 'Monitor menampilkan sinyal video digital via HDMI/DisplayPort; hub memecah satu port USB-C menjadi LAN, HDMI, dan USB.',
        specs: 'Panel IPS 24" Full HD 75–100Hz, Hub USB-C dengan Gigabit Ethernet, HDMI 4K, Power Delivery.',
        usage: 'Perluasan ruang kerja saat debugging jaringan dan presentasi materi pembelajaran.'
      }
    ];

    const DEFAULT_NEWS = [
      {
        id: 'news-1',
        title: 'Mengenal Wi-Fi 7 dan Manfaatnya untuk Jaringan Sekolah Modern',
        category: 'Jaringan',
        date: '2026-12-20',
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
        summary: 'Standar nirkabel generasi terbaru menghadirkan latensi super rendah dan kanal 320 MHz.',
        content: 'Wi-Fi 7 (IEEE 802.11be) membawa lompatan besar bagi infrastruktur jaringan pendidikan. Dengan fitur Multi-Link Operation (MLO), perangkat dapat mengirim dan menerima data pada pita frekuensi 2.4 GHz, 5 GHz, dan 6 GHz secara bersamaan. Hal ini sangat ideal untuk laboratorium TKJ yang menjalankan simulasi cloud, ujian berbasis komputer (CBT), dan streaming pembelajaran interaktif.'
      },
      {
        id: 'news-2',
        title: 'Tren Otomasi Ruang Server Menggunakan ESP32 & MQTT',
        category: 'IoT & Arduino',
        date: '2026-12-15',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
        summary: 'Integrasi sensor suhu dan notifikasi real-time membantu mencegah overheat pada perangkat jaringan.',
        content: 'Banyak sekolah mulai memanfaatkan proyek siswa TKJ berupa monitoring suhu dan kelembapan ruang server berbasis ESP32. Menggunakan protokol ringan MQTT, data dikirim setiap beberapa detik ke dashboard web. Jika suhu melewati batas 28°C, sistem otomatis mengaktifkan kipas tambahan dan mengirim peringatan ke teknisi.'
      },
      {
        id: 'news-3',
        title: 'Pentingnya Implementasi VLAN untuk Keamanan Jaringan Kampus',
        category: 'Keamanan Siber',
        date: '2026-12-10',
        image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
        summary: 'Memisahkan jaringan siswa, guru, dan server dapat mengurangi risiko penyebaran malware.',
        content: 'VLAN (Virtual Local Area Network) memungkinkan administrator jaringan memecah satu switch fisik menjadi beberapa jaringan logis yang terisolasi. Dengan aturan firewall yang tepat pada router, perangkat di VLAN siswa tidak dapat mengakses server nilai atau perangkat manajemen jaringan secara langsung.'
      }
    ];

    const DEFAULT_LIBRARY = [
      {
        id: 'lib-1',
        title: 'Buku Saku Administrasi Infrastruktur Jaringan',
        category: 'Jaringan',
        level: 'Kelas XI - XII',
        format: 'PDF',
        pages: '124',
        desc: 'Panduan lengkap VLAN, Routing Statis/OSPF, dan Firewall MikroTik.',
        pdfUrl: ''
      },
      {
        id: 'lib-2',
        title: 'Modul Perakitan & Perawatan Komputer',
        category: 'Hardware PC',
        level: 'Kelas X',
        format: 'PDF',
        pages: '86',
        desc: 'Langkah standar K3, pengenalan komponen PC, BIOS/UEFI, dan instalasi OS.',
        pdfUrl: ''
      },
      {
        id: 'lib-3',
        title: 'Panduan Praktikum Fiber Optic & FTTH',
        category: 'Fiber Optic',
        level: 'Kelas XI',
        format: 'PDF',
        pages: '94',
        desc: 'Dasar penyambungan (splicing), pengukuran OPM/OTDR, dan redaman optik.',
        pdfUrl: ''
      },
      {
        id: 'lib-4',
        title: 'Starter Guide Arduino & IoT untuk Pemula',
        category: 'Elektronika & Arduino',
        level: 'Semua Tingkat',
        format: 'PDF',
        pages: '110',
        desc: 'Dasar elektronika, pembacaan sensor analog/digital, dan komunikasi serial.',
        pdfUrl: ''
      }
    ];

    const MATERIALS = [
      {
        id: 'mat-1',
        title: 'Model OSI 7 Layer dalam Jaringan Komputer',
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
        icon: 'layers',
        summary: 'Memahami alur pengiriman data dari aplikasi pengguna hingga sinyal fisik pada kabel.',
        toc: ['1. Pengertian Model OSI', '2. Pembagian 7 Layer', '3. Proses Enkapsulasi', '4. Studi Kasus Pengiriman Data'],
        steps: [
          'Kenali urutan layer dari bawah ke atas: Physical, Data Link, Network, Transport, Session, Presentation, Application.',
          'Pahami satuan data (PDU): Bit, Frame, Packet, Segment, dan Data.',
          'Hubungkan tiap perangkat jaringan dengan layer kerjanya (Switch = Layer 2, Router = Layer 3).'
        ],
        example: 'Saat Anda membuka website di browser (Layer 7), permintaan dienkripsi TLS (Layer 6), dikirim via TCP port 443 (Layer 4), diberi IP tujuan (Layer 3), diberi MAC address gateway (Layer 2), lalu diubah menjadi sinyal listrik/cahaya (Layer 1).',
        conclusion: 'Model OSI memudahkan teknisi TKJ melakukan troubleshooting secara sistematis dari lapisan fisik hingga aplikasi.'
      },
      {
        id: 'mat-2',
        title: 'Dasar IP Addressing IPv4 & Subnetting',
        image: 'https://images.unsplash.com/photo-1544197151-b926b60d8d8a?auto=format&fit=crop&w=800&q=80',
        icon: 'binary',
        summary: 'Cara membaca alamat IP, menentukan Network ID, Broadcast ID, dan jumlah host valid.',
        toc: ['1. Struktur 32-bit IPv4', '2. Prefix CIDR (/24 - /30)', '3. Rumus Jumlah Host', '4. Contoh Pembagian Subnet'],
        steps: [
          'Identifikasi panjang prefix CIDR (misal /26 berarti 26 bit bernilai 1 sebagai porsi jaringan).',
          'Hitung sisa bit host: 32 - prefix = bit host.',
          'Gunakan rumus 2^(bit host) - 2 untuk memperoleh jumlah IP yang dapat dipasang pada perangkat.'
        ],
        example: 'Jaringan 192.168.10.0/26 memiliki subnet mask 255.255.255.192, dengan 4 subnet. Subnet pertama berada pada rentang 192.168.10.0 (NetID) hingga 192.168.10.63 (Broadcast) dan 62 host valid.',
        conclusion: 'Subnetting mencegah pemborosan alamat IP dan mengurangi ukuran broadcast domain di jaringan LAN.'
      }
    ];

    const TUTORIALS = [
      {
        title: 'Crimping Kabel LAN UTP Straight-Through (T568B)',
        duration: '15 Menit',
        tools: 'Kabel UTP Cat6, Konektor RJ45, Tang Crimping, LAN Tester',
        steps: [
          'Kupas kulit luar kabel UTP sekitar 2 cm tanpa melukai isolasi kabel dalam.',
          'Urutkan 8 kabel sesuai standar T568B: Putih-Oranye, Oranye, Putih-Hijau, Biru, Putih-Biru, Hijau, Putih-Cokelat, Cokelat.',
          'Ratakan ujung kabel dengan pemotong, masukkan ke konektor RJ45 hingga mentok.',
          'Tekan kuat menggunakan tang crimping lalu uji dengan LAN Tester hingga lampu 1–8 menyala berurutan.'
        ]
      },
      {
        title: 'Konfigurasi Dasar Router MikroTik via Winbox',
        duration: '25 Menit',
        tools: 'Router MikroTik, Kabel LAN, Laptop, Aplikasi Winbox',
        steps: [
          'Hubungkan port ether2 ke laptop dan port ether1 ke sumber internet ISP.',
          'Buka Winbox, masuk ke tab Neighbors lalu login menggunakan MAC Address.',
          'Atur IP Address untuk jaringan lokal (misal 192.168.20.1/24 pada ether2) dan buat DHCP Server.',
          'Tambahkan firewall NAT (action: masquerade, out-interface: ether1) agar klien dapat mengakses internet.'
        ]
      },
      {
        title: 'Blink LED & Pembacaan Sensor pada ESP32',
        duration: '20 Menit',
        tools: 'ESP32 DevKit, Breadboard, LED, Resistor 220Ω, Kabel Jumper',
        steps: [
          'Hubungkan kaki positif (anoda) LED ke pin GPIO 2 melalui resistor 220Ω.',
          'Hubungkan kaki negatif (katoda) LED ke pin GND pada ESP32.',
          'Tulis fungsi pinMode(2, OUTPUT) di setup() dan gunakan digitalWrite() + delay(1000) di loop().',
          'Klik Upload di Arduino IDE dan amati LED menyala serta padam setiap 1 detik.'
        ]
      }
    ];

    const DIAGNOSTICS = [
      {
        issue: 'PC Menyala tetapi Tidak Ada Tampilan (No Display)',
        category: 'Hardware PC',
        cause: 'RAM kotor/longgar, kabel monitor tidak terpasang pada GPU, atau kegagalan PSU.',
        checks: ['Bersihkan pin kuning RAM dengan penghapus lembut lalu pasang kembali.', 'Pastikan kabel HDMI/VGA terpasang kencang.', 'Dengarkan bunyi beep dari BIOS untuk identifikasi kode error.']
      },
      {
        issue: 'Komputer Terhubung ke Wi-Fi tetapi "No Internet Access"',
        category: 'Jaringan',
        cause: 'Konflik IP address, kesalahan DNS, atau NAT/Gateway di router belum aktif.',
        checks: ['Buka CMD lalu jalankan ipconfig untuk mengecek apakah IP valid (bukan 169.254.x.x).', 'Lakukan ping ke gateway (misal 192.168.1.1) dan ke 8.8.8.8.', 'Uji ping domain (google.com) untuk memastikan fungsi DNS.']
      },
      {
        issue: 'ESP32 / Arduino Gagal Upload Program (Failed to connect)',
        category: 'Elektronika',
        cause: 'Salah memilih Board/COM Port atau kabel USB hanya mendukung pengisian daya.',
        checks: ['Cek Device Manager untuk memastikan port COM terdeteksi.', 'Pastikan pilihan Board di Arduino IDE sesuai (ESP32 Dev Module / Arduino Uno).', 'Tekan dan tahan tombol BOOT saat status "Connecting..." pada ESP32.']
      }
    ];

    // LocalStorage Keys (fallback lokal bila Firebase belum dikonfigurasi)
    const LS_CATALOG = 'tkj_hub_catalog_v2_8cat';
    const LS_NEWS = 'tkj_hub_news_v2';
    const LS_LIBRARY = 'tkj_hub_library_v2';
    const LS_VISITS = 'tkj_hub_visits_v2';
    const LS_ADMIN = 'tkj_hub_admin_session_v2';
    const LS_ADMIN_TOKEN = 'netverse_admin_token_v1';

    let catalogData = JSON.parse(localStorage.getItem(LS_CATALOG)) || DEFAULT_CATALOG;
    let newsData = JSON.parse(localStorage.getItem(LS_NEWS)) || DEFAULT_NEWS;
    let libraryData = JSON.parse(localStorage.getItem(LS_LIBRARY)) || DEFAULT_LIBRARY;
    let visitLogs = JSON.parse(localStorage.getItem(LS_VISITS)) || [];
    let isAdminLoggedIn = sessionStorage.getItem(LS_ADMIN) === 'true';
    let adminAuthToken = sessionStorage.getItem(LS_ADMIN_TOKEN) || '';
    let currentPage = 'beranda';

    const saveCatalog = () => localStorage.setItem(LS_CATALOG, JSON.stringify(catalogData));
    const saveNews = () => localStorage.setItem(LS_NEWS, JSON.stringify(newsData));
    const saveLibrary = () => localStorage.setItem(LS_LIBRARY, JSON.stringify(libraryData));

    // =========================================================================
    // API BACKEND VERCEL (VERCEL BLOB + POSTGRES)
    // =========================================================================
    const API_LIBRARY_URL = '/api/library';
    const API_UPLOAD_URL = '/api/upload-pdf';
    let isOnlineLibrarySynced = false;

    async function fetchLibraryFromServer() {
      try {
        const res = await fetch(API_LIBRARY_URL, { method: 'GET', cache: 'no-store' });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const serverRows = await res.json();
        if (Array.isArray(serverRows) && serverRows.length > 0) {
          libraryData = serverRows.map(r => ({
            id: r.id,
            title: r.title,
            category: r.category || 'Umum',
            level: r.level || 'Semua Tingkat',
            format: r.format || 'PDF',
            pages: String(r.pages || '-'),
            desc: r.description || r.desc || '',
            pdfUrl: r.pdf_url || r.pdfUrl || '',
            createdAt: r.created_at || r.createdAt || new Date().toISOString(),
            hasLocalPdf: false
          }));
          saveLibrary();
          isOnlineLibrarySynced = true;
          if (currentPage === 'perpustakaan') renderPerpustakaan(document.getElementById('appContent'));
          if (currentPage === 'admin' && isAdminLoggedIn) renderAdminLibraryTable();
          if (window.lucide) lucide.createIcons();
        }
      } catch (err) {
        console.warn('Mode fallback lokal aktif (API Vercel belum tersedia):', err.message);
      }
    }

    async function uploadPdfToVercelBlob(file) {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch(API_UPLOAD_URL, {
        method: 'POST',
        headers: adminAuthToken ? { 'Authorization': `Bearer ${adminAuthToken}` } : {},
        body: formData
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || `Upload gagal (HTTP ${res.status}). Pastikan token admin & BLOB_READ_WRITE_TOKEN sudah dikonfigurasi di Vercel.`);
      }
      return data.url;
    }

    function validatePdfUrl(url) {
      if (!url) return true;
      try {
        const parsed = new URL(url);
        return parsed.protocol === 'http:' || parsed.protocol === 'https:';
      } catch {
        return false;
      }
    }

    function isGoogleDriveUrl(url) {
      return typeof url === 'string' && /drive\.google\.com/i.test(url);
    }

    // State PDF Reader internal (PDF.js)
    let pdfReaderState = {
      id: null,
      pdfDoc: null,
      page: 1,
      totalPages: 1,
      zoom: 120,
      rendering: false,
      pagePending: null,
      sourceUrl: '',
      isLocalFile: false,
      localBlobUrl: null
    };

    // =========================================================================
    // INDEXEDDB HELPER UNTUK PENYIMPANAN FILE PDF UPLOAD LOKAL (ADMIN)
    // =========================================================================
    const PDF_DB_NAME = 'netverse_pdf_storage_v1';
    const PDF_STORE_NAME = 'pdfs';

    function openPdfDB() {
      return new Promise((resolve, reject) => {
        const req = indexedDB.open(PDF_DB_NAME, 1);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(PDF_STORE_NAME)) {
            db.createObjectStore(PDF_STORE_NAME, { keyPath: 'id' });
          }
        };
        req.onsuccess = (e) => resolve(e.target.result);
        req.onerror = (e) => reject(e.target.error);
      });
    }

    async function savePdfBlobToDB(id, file) {
      const db = await openPdfDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(PDF_STORE_NAME, 'readwrite');
        const store = tx.objectStore(PDF_STORE_NAME);
        store.put({
          id,
          name: file.name,
          size: file.size,
          type: file.type,
          blob: file,
          uploadedAt: new Date().toISOString()
        });
        tx.oncomplete = () => resolve(true);
        tx.onerror = (e) => reject(e.target.error);
      });
    }

    async function getPdfBlobFromDB(id) {
      const db = await openPdfDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(PDF_STORE_NAME, 'readonly');
        const store = tx.objectStore(PDF_STORE_NAME);
        const req = store.get(id);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = (e) => reject(e.target.error);
      });
    }

    async function deletePdfBlobFromDB(id) {
      try {
        const db = await openPdfDB();
        const tx = db.transaction(PDF_STORE_NAME, 'readwrite');
        tx.objectStore(PDF_STORE_NAME).delete(id);
      } catch (err) {
        console.warn('Gagal menghapus file PDF dari IndexedDB:', err);
      }
    }

    function formatFileSize(bytes) {
      if (!bytes) return '0 B';
      const k = 1024;
      const sizes = ['B', 'KB', 'MB', 'GB'];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    function updateSidebarStats() {
      const todayStr = new Date().toISOString().slice(0, 10);
      const todayCount = visitLogs.filter(v => v.date === todayStr).length;
      const elTotal = document.getElementById('sidebarTotalVisits');
      const elToday = document.getElementById('sidebarTodayVisits');
      if (elTotal) elTotal.textContent = visitLogs.length;
      if (elToday) elToday.textContent = todayCount;
    }

    function showToast(msg) {
      const toast = document.getElementById('toast');
      const msgEl = document.getElementById('toastMsg');
      if (!toast || !msgEl) return;
      msgEl.textContent = msg;
      toast.classList.remove('hidden');
      setTimeout(() => toast.classList.add('hidden'), 2800);
    }

    function openModal(title, html) {
      document.getElementById('modalHeaderTitle').textContent = title;
      document.getElementById('modalBody').innerHTML = html;
      const modal = document.getElementById('detailModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      if (window.lucide) lucide.createIcons();
    }

    function closeModal() {
      const modal = document.getElementById('detailModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function toggleMobileSidebar() {
      document.getElementById('mobileDrawer')?.classList.toggle('hidden');
    }

    function recordVisit(pageId) {
      const now = new Date();
      const label = MENUS.find(m => m.id === pageId)?.label || pageId;
      const date = now.toISOString().slice(0, 10);
      const time = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

      visitLogs.unshift({ page: label, date, time });
      if (visitLogs.length > 200) visitLogs = visitLogs.slice(0, 200);
      localStorage.setItem(LS_VISITS, JSON.stringify(visitLogs));
      updateSidebarStats();

      if (window.NETVERSE_FB?.isReady()) {
        window.NETVERSE_FB.recordVisit(label, date, time);
      }
    }

    function renderMenus() {
      const html = MENUS.map(m => `
        <button onclick="navigate('${m.id}')" data-nav="${m.id}"
          class="nav-item w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-600 hover:bg-brand-soft hover:text-brand-primary transition ${currentPage === m.id ? 'active' : ''}">
          <i data-lucide="${m.icon}" class="w-4 h-4 shrink-0"></i>
          <span class="truncate">${m.label}</span>
        </button>
      `).join('');
      const desktopNav = document.getElementById('desktopSidebarNav');
      const mobileNav = document.getElementById('mobileSidebarNav');
      if (desktopNav) desktopNav.innerHTML = html;
      if (mobileNav) mobileNav.innerHTML = html;
      document.querySelectorAll('header [data-nav]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.nav === currentPage);
      });
    }

    let pendingCategoryFilter = null;
    function jumpToCategory(categoryName) {
      pendingCategoryFilter = categoryName;
      const netCats = ['Kabel & Konektor', 'Peralatan Jaringan', 'Perangkat Jaringan'];
      if (categoryName === 'Elektronika & Arduino') navigate('arduino');
      else if (netCats.includes(categoryName)) navigate('jaringan');
      else navigate('komputer');
    }

    function navigate(pageId) {
      currentPage = pageId;
      document.getElementById('mobileDrawer')?.classList.add('hidden');
      recordVisit(pageId);
      renderMenus();

      const app = document.getElementById('appContent');
      if (!app) return;
      app.classList.remove('fade-in');
      void app.offsetWidth;
      app.classList.add('fade-in');

      if (pageId === 'beranda') renderBeranda(app);
      else if (pageId === 'komputer') {
        const defCat = pendingCategoryFilter || 'Komponen PC';
        pendingCategoryFilter = null;
        renderCatalogPage(app, defCat, 'Katalog Komputer & Perangkat Pendukung');
      }
      else if (pageId === 'jaringan') {
        const defCat = pendingCategoryFilter || 'Perangkat Jaringan';
        pendingCategoryFilter = null;
        renderCatalogPage(app, defCat, 'Katalog Jaringan & Infrastruktur');
      }
      else if (pageId === 'arduino') {
        const defCat = pendingCategoryFilter || 'Elektronika & Arduino';
        pendingCategoryFilter = null;
        renderCatalogPage(app, defCat, 'Katalog Elektronika & Arduino');
      }
      else if (pageId === 'perpustakaan') renderPerpustakaan(app);
      else if (pageId === 'materi') renderMateri(app);
      else if (pageId === 'tutorial') renderTutorial(app);
      else if (pageId === 'diagnostik') renderDiagnostik(app);
      else if (pageId === 'tools') renderTools(app);
      else if (pageId === 'berita') renderBerita(app);
      else if (pageId === 'admin') renderAdmin(app);

      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (window.lucide) lucide.createIcons();
    }

    function renderBeranda(container) {
      const todayStr = new Date().toISOString().slice(0, 10);
      const todayCount = visitLogs.filter(v => v.date === todayStr).length;
      container.innerHTML = `
        <div class="space-y-10">
          <section class="hero-gradient rounded-2xl border border-blue-100 shadow-softLg p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-8 items-center overflow-hidden relative">
            <div class="lg:col-span-7 space-y-5 relative z-10">
              <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-blue-100 text-brand-primary text-xs font-semibold shadow-sm">
                <i data-lucide="sparkles" class="w-3.5 h-3.5"></i> Network • Technology • Knowledge
              </span>
              <h1 class="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 leading-tight tracking-tight">
                Explore the World of Technology with <span class="text-brand-primary">NETVERSE</span>.
              </h1>
              <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
                Platform katalog perangkat, referensi digital, dan pusat pembelajaran terpadu untuk bidang <strong>Teknik Komputer dan Jaringan (TKJ)</strong>.
              </p>
              <div class="flex flex-wrap gap-3 pt-1">
                <button onclick="jumpToCategory('all')" class="px-6 py-3 rounded-xl bg-brand-primary hover:bg-brand-hover text-white font-semibold text-sm flex items-center gap-2 shadow-md shadow-blue-500/25 transition">
                  <span>Explore Catalog</span>
                  <i data-lucide="arrow-right" class="w-4 h-4"></i>
                </button>
                <button onclick="navigate('materi')" class="px-6 py-3 rounded-xl bg-white border border-slate-200 hover:border-brand-primary text-slate-800 font-semibold text-sm flex items-center gap-2 shadow-sm transition">
                  <i data-lucide="graduation-cap" class="w-4 h-4 text-brand-primary"></i>
                  <span>Start Learning</span>
                </button>
              </div>
              <div class="grid grid-cols-3 gap-4 pt-5 border-t border-blue-200/60">
                <div>
                  <p class="text-2xl font-extrabold text-brand-primary">${catalogData.length}+</p>
                  <p class="text-xs text-slate-500">Perangkat Katalog</p>
                </div>
                <div>
                  <p class="text-2xl font-extrabold text-brand-primary">8</p>
                  <p class="text-xs text-slate-500">Kategori Utama</p>
                </div>
                <div>
                  <p class="text-2xl font-extrabold text-brand-primary">${todayCount}</p>
                  <p class="text-xs text-slate-500">Kunjungan Hari Ini</p>
                </div>
              </div>
            </div>
            <div class="lg:col-span-5 relative">
              <div class="animate-float rounded-2xl overflow-hidden shadow-softLg border border-white bg-white">
                <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80" alt="Teknologi Komputer dan Jaringan NETVERSE" class="w-full h-64 object-cover" onerror="this.src='${makePlaceholder('NETVERSE')}'" />
                <div class="p-4 bg-white flex items-center justify-between">
                  <div class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-lg bg-brand-soft text-brand-primary flex items-center justify-center">
                      <i data-lucide="cpu" class="w-4 h-4"></i>
                    </div>
                    <div>
                      <p class="text-xs font-bold text-slate-900">Ekosistem TKJ Terintegrasi</p>
                      <p class="text-[11px] text-slate-500">11 Menu • Katalog &amp; Tools</p>
                    </div>
                  </div>
                  <span class="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">Online</span>
                </div>
              </div>
            </div>
          </section>

          <section id="intro-section" class="soft-card p-6 sm:p-8 grid md:grid-cols-12 gap-6 items-center">
            <div class="md:col-span-4 space-y-2">
              <span class="text-[11px] font-bold uppercase tracking-wider text-brand-primary">Introduction</span>
              <h2 class="text-2xl font-extrabold text-slate-900">Mengenal NETVERSE</h2>
              <p class="text-xs text-slate-500">Pusat informasi, katalog, dan pembelajaran teknologi TKJ.</p>
            </div>
            <div class="md:col-span-8 space-y-3 text-sm text-slate-600 leading-relaxed">
              <p><strong>NETVERSE</strong> merupakan platform digital untuk katalog perangkat, referensi digital, dan pembelajaran Teknik Komputer dan Jaringan (TKJ).</p>
              <p>Jelajahi komponen PC, laptop, kabel, peralatan jaringan, elektronika, Arduino, serta simulasi subnetting dan PDF Reader internal.</p>
            </div>
          </section>

          <section class="space-y-4">
            <div class="flex items-end justify-between gap-4">
              <div>
                <span class="text-[11px] font-bold uppercase tracking-wider text-brand-primary">Kategori Unggulan</span>
                <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">8 Kategori Utama Perangkat TKJ</h2>
              </div>
              <button onclick="jumpToCategory('all')" class="text-xs font-semibold text-brand-primary hover:underline shrink-0">Tampilkan Semua →</button>
            </div>
            <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              ${TKJ_CATEGORIES.map(cat => {
                const count = catalogData.filter(i => i.category === cat.name).length;
                return `
                  <button onclick="jumpToCategory('${cat.name}')" class="soft-card soft-card-hover p-5 text-left flex flex-col gap-2.5">
                    <div class="flex items-center justify-between">
                      <div class="w-10 h-10 rounded-xl bg-brand-soft text-brand-primary flex items-center justify-center">
                        <i data-lucide="${cat.icon}" class="w-5 h-5"></i>
                      </div>
                      <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">${count} item</span>
                    </div>
                    <h3 class="font-bold text-slate-900 text-sm">${cat.name}</h3>
                    <p class="text-xs text-slate-500 line-clamp-2">${cat.description}</p>
                  </button>
                `;
              }).join('')}
            </div>
          </section>

          <section id="features-section" class="soft-card p-6 sm:p-8 space-y-6">
            <div class="text-center max-w-2xl mx-auto">
              <span class="text-[11px] font-bold uppercase tracking-wider text-brand-primary">Why NETVERSE?</span>
              <h2 class="text-2xl font-extrabold text-slate-900 mt-1">Keunggulan Platform NETVERSE</h2>
            </div>
            <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div class="p-4 rounded-xl bg-brand-soft/60 border border-blue-100 space-y-2">
                <h3 class="font-bold text-sm text-slate-900">Katalog Lengkap</h3>
                <p class="text-xs text-slate-600">8 kategori utama lengkap dengan fungsi, cara kerja, dan spesifikasi.</p>
              </div>
              <div class="p-4 rounded-xl bg-brand-soft/60 border border-blue-100 space-y-2">
                <h3 class="font-bold text-sm text-slate-900">Materi Terstruktur</h3>
                <p class="text-xs text-slate-600">Daftar isi, langkah belajar, contoh penerapan nyata, dan kesimpulan.</p>
              </div>
              <div class="p-4 rounded-xl bg-brand-soft/60 border border-blue-100 space-y-2">
                <h3 class="font-bold text-sm text-slate-900">Tools Interaktif</h3>
                <p class="text-xs text-slate-600">Kalkulator subnetting IPv4, konverter biner-desimal, dan bandwidth.</p>
              </div>
              <div class="p-4 rounded-xl bg-brand-soft/60 border border-blue-100 space-y-2">
                <h3 class="font-bold text-sm text-slate-900">PDF.js Reader</h3>
                <p class="text-xs text-slate-600">Pembaca PDF internal dengan navigasi halaman, zoom, dan pencarian teks.</p>
              </div>
            </div>
          </section>

          <section id="school-section" class="soft-card p-6 sm:p-8 bg-gradient-to-br from-[#0F2A5F] to-[#1D64C8] text-white border-none">
            <div class="grid md:grid-cols-12 gap-6 items-center">
              <div class="md:col-span-8 space-y-2">
                <h2 class="text-2xl font-extrabold">SMK Negeri 1 Wonorejo</h2>
                <p class="text-sm text-blue-100 leading-relaxed">
                  Dikembangkan oleh <strong>Siswa Kelas XI TKJ 1</strong>, Program Keahlian <strong>Teknik Komputer dan Jaringan (TKJ)</strong>.
                </p>
              </div>
              <div class="md:col-span-4 flex md:justify-end">
                <button onclick="navigate('perpustakaan')" class="px-5 py-2.5 rounded-xl bg-white text-brand-primary hover:bg-blue-50 font-semibold text-sm flex items-center gap-2 shadow-md transition">
                  <i data-lucide="book-open" class="w-4 h-4"></i>
                  <span>Buka Perpustakaan</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      `;
    }

    function renderCatalogPage(container, defaultCategory, title) {
      container.innerHTML = `
        <div class="space-y-5">
          <div class="soft-card p-6 space-y-4">
            <div>
              <h1 class="text-2xl font-extrabold text-slate-900">${title}</h1>
              <p class="text-sm text-slate-500 mt-1">Pilih salah satu dari <strong>8 kategori utama</strong> untuk melihat daftar barang tanpa harga.</p>
            </div>
            <div class="grid sm:grid-cols-12 gap-3">
              <div class="relative sm:col-span-5">
                <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3.5 top-3"></i>
                <input id="catSearch" type="text" placeholder="Cari nama barang, fungsi, atau spesifikasi..." class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:bg-white focus:outline-none focus:border-brand-primary" />
              </div>
              <div class="sm:col-span-4">
                <select id="catFilter" class="soft-select w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-medium text-slate-700">
                  <option value="all" ${defaultCategory === 'all' ? 'selected' : ''}>Semua Kategori (8 Kategori Utama)</option>
                  ${TKJ_CATEGORIES.map(c => `<option value="${c.name}" ${defaultCategory === c.name ? 'selected' : ''}>${c.name}</option>`).join('')}
                </select>
              </div>
              <div class="sm:col-span-3">
                <select id="catSort" class="soft-select w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-medium text-slate-700">
                  <option value="az">Urutkan: Nama A–Z</option>
                  <option value="za">Urutkan: Nama Z–A</option>
                </select>
              </div>
            </div>
          </div>
          <div id="catalogGrid" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"></div>
        </div>
      `;

      const updateGrid = () => {
        const q = document.getElementById('catSearch').value.toLowerCase().trim();
        const cat = document.getElementById('catFilter').value;
        const sort = document.getElementById('catSort').value;

        let filtered = [...catalogData];
        if (cat !== 'all') filtered = filtered.filter(i => i.category === cat);
        if (q) {
          filtered = filtered.filter(i =>
            i.name.toLowerCase().includes(q) ||
            i.description.toLowerCase().includes(q) ||
            i.specs.toLowerCase().includes(q)
          );
        }
        filtered.sort((a, b) => sort === 'az' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name));

        const grid = document.getElementById('catalogGrid');
        if (!filtered.length) {
          grid.innerHTML = `<div class="sm:col-span-2 lg:col-span-3 soft-card p-10 text-center text-slate-500">Tidak ada barang yang cocok.</div>`;
          return;
        }
        grid.innerHTML = filtered.map(item => `
          <div onclick="openCatalogModal('${item.id}')" class="soft-card soft-card-hover overflow-hidden cursor-pointer flex flex-col">
            <img src="${item.image}" alt="${item.name}" class="w-full h-44 object-cover bg-slate-100" onerror="this.src='${makePlaceholder(item.category)}'" />
            <div class="p-4 flex-1 flex flex-col">
              <span class="self-start text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-brand-soft text-brand-primary">${item.category}</span>
              <h3 class="font-bold text-slate-900 mt-2">${item.name}</h3>
              <p class="text-xs text-slate-500 mt-1 line-clamp-2 flex-1">${item.description}</p>
            </div>
          </div>
        `).join('');
      };

      document.getElementById('catSearch').addEventListener('input', updateGrid);
      document.getElementById('catFilter').addEventListener('change', updateGrid);
      document.getElementById('catSort').addEventListener('change', updateGrid);
      updateGrid();
    }

    function openCatalogModal(id) {
      const item = catalogData.find(i => i.id === id);
      if (!item) return;
      openModal(item.name, `
        <div class="space-y-4">
          <img src="${item.image}" alt="${item.name}" class="w-full h-56 object-cover rounded-xl bg-slate-100" onerror="this.src='${makePlaceholder(item.name)}'" />
          <span class="inline-block px-3 py-1 rounded-full bg-brand-soft text-brand-primary text-xs font-semibold">${item.category}</span>
          <p class="text-sm text-slate-600">${item.description}</p>
          <div class="p-4 rounded-xl bg-brand-soft/50 border border-blue-100">
            <h4 class="font-bold text-slate-900 text-sm mb-1">Cara Kerja</h4>
            <p class="text-sm text-slate-600">${item.howItWorks}</p>
          </div>
          <div>
            <h4 class="font-bold text-slate-900 text-sm mb-1">Spesifikasi Utama</h4>
            <p class="text-sm text-slate-600">${item.specs}</p>
          </div>
          <div>
            <h4 class="font-bold text-slate-900 text-sm mb-1">Kegunaan Praktik</h4>
            <p class="text-sm text-slate-600">${item.usage}</p>
          </div>
        </div>
      `);
    }

    function renderPerpustakaan(container) {
      container.innerHTML = `
        <div class="space-y-6">
          <div class="soft-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 class="text-2xl font-extrabold text-slate-900">Perpustakaan Digital TKJ</h1>
              <p class="text-sm text-slate-500 mt-1">Koleksi modul PDF dengan pembaca internal Mozilla PDF.js.</p>
            </div>
            <button onclick="navigate('admin')" class="px-4 py-2 rounded-xl bg-brand-soft text-brand-primary hover:bg-brand-primary hover:text-white text-xs font-semibold transition">
              Kelola Modul di Admin
            </button>
          </div>
          <div class="grid md:grid-cols-2 gap-5">
            ${libraryData.map(lib => `
              <div class="soft-card p-6 flex flex-col justify-between gap-4">
                <div class="flex items-start gap-4">
                  <div class="w-12 h-12 rounded-xl bg-brand-soft text-brand-primary flex items-center justify-center shrink-0">
                    <i data-lucide="file-text" class="w-6 h-6"></i>
                  </div>
                  <div>
                    <span class="text-[11px] font-semibold text-brand-primary">${lib.level} • ${lib.format || 'PDF'} • ${lib.pages || '-'} Hal</span>
                    <h3 class="font-bold text-slate-900 mt-1">${lib.title}</h3>
                    <p class="text-sm text-slate-500 mt-1">${lib.desc}</p>
                  </div>
                </div>
                <button onclick="openPdfReader('${lib.id}')" class="self-start px-4 py-2 rounded-xl bg-brand-primary hover:bg-brand-hover text-white text-xs font-semibold transition">
                  Pratinjau Modul
                </button>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    async function openPdfReader(libId) {
      const lib = libraryData.find(item => item.id === libId);
      if (!lib) return;
      const app = document.getElementById('appContent');
      pdfReaderState = {
        id: libId,
        pdfDoc: null,
        page: 1,
        totalPages: 1,
        zoom: 115,
        rendering: false,
        pagePending: null,
        sourceUrl: lib.pdfUrl || '',
        isLocalFile: false,
        localBlobUrl: null
      };

      app.innerHTML = `
        <div id="pdfViewerWrapper" class="space-y-4">
          <div class="soft-card p-4 flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <button onclick="navigate('perpustakaan')" class="px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold flex items-center gap-1.5">
                <i data-lucide="arrow-left" class="w-4 h-4"></i> Kembali
              </button>
              <div>
                <h1 class="text-base font-extrabold text-slate-900">${lib.title}</h1>
                <p class="text-xs text-slate-500">${lib.level} • ${lib.pages || '-'} Halaman</p>
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              <button onclick="changePdfPage(-1)" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold">Prev</button>
              <span id="pdfPageIndicator" class="px-2 text-xs font-bold text-slate-700">Hal 1 / 1</span>
              <button onclick="changePdfPage(1)" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold">Next</button>
              <button onclick="changePdfZoom(-15)" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold">-</button>
              <span id="pdfZoomIndicator" class="px-1.5 text-xs font-mono text-slate-600">115%</span>
              <button onclick="changePdfZoom(15)" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold">+</button>
              <button onclick="togglePdfFullscreen()" class="px-2.5 py-1.5 rounded-lg bg-brand-soft text-brand-primary text-xs font-semibold">Layar Penuh</button>
              <button onclick="downloadCurrentPdf('${lib.id}')" class="px-2.5 py-1.5 rounded-lg bg-brand-primary text-white text-xs font-semibold">Unduh</button>
            </div>
          </div>

          <div class="soft-card p-3 flex flex-wrap items-center gap-2">
            <input id="pdfSearchInput" type="text" placeholder="Cari kata di dalam PDF..." class="flex-1 min-w-[180px] px-3 py-2 rounded-xl border border-slate-200 text-xs" />
            <button onclick="searchTextInPdf()" class="px-4 py-2 rounded-xl bg-slate-800 text-white text-xs font-semibold">Cari Teks</button>
            <span id="pdfSearchStatus" class="text-xs text-slate-500"></span>
          </div>

          <div id="pdfCanvasContainer" class="soft-card p-6 min-h-[420px] flex flex-col items-center justify-center bg-slate-100/70 overflow-auto">
            <p class="text-sm text-slate-500">Memuat dokumen PDF dengan PDF.js...</p>
            <canvas id="pdfRenderCanvas" class="shadow-lg rounded-lg bg-white max-w-full"></canvas>
          </div>
        </div>
      `;
      if (window.lucide) lucide.createIcons();

      try {
        let source = null;
        if (lib.pdfUrl) {
          source = lib.pdfUrl;
        } else {
          const cached = await getPdfBlobFromDB(lib.id);
          if (cached?.blob) {
            const url = URL.createObjectURL(cached.blob);
            pdfReaderState.isLocalFile = true;
            pdfReaderState.localBlobUrl = url;
            source = url;
          }
        }

        if (!source || !window.pdfjsLib) {
          throw new Error('Dokumen PDF belum tersedia atau diblokir oleh server sumber.');
        }

        const doc = await pdfjsLib.getDocument(source).promise;
        pdfReaderState.pdfDoc = doc;
        pdfReaderState.totalPages = doc.numPages;
        await renderPdfPage(1);
      } catch (err) {
        const box = document.getElementById('pdfCanvasContainer');
        if (box) {
          box.innerHTML = `
            <div class="max-w-md text-center space-y-3 p-6 bg-white rounded-2xl border border-amber-200">
              <p class="text-sm font-bold text-slate-900">Dokumen PDF tidak dapat dimuat langsung</p>
              <p class="text-xs text-slate-600">${err.message || 'Server sumber membatasi akses lintas domain (CORS).'}</p>
              <div class="flex flex-wrap justify-center gap-2 pt-2">
                ${lib.pdfUrl ? `<a href="${lib.pdfUrl}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-xl bg-brand-primary text-white text-xs font-semibold">Buka di Tab Baru</a>` : ''}
                <button onclick="navigate('admin')" class="px-4 py-2 rounded-xl bg-brand-soft text-brand-primary text-xs font-semibold">Upload PDF ke NETVERSE</button>
              </div>
            </div>
          `;
        }
      }
    }

    async function renderPdfPage(pageNum) {
      const doc = pdfReaderState.pdfDoc;
      const canvas = document.getElementById('pdfRenderCanvas');
      if (!doc || !canvas) return;

      if (pdfReaderState.rendering) {
        pdfReaderState.pagePending = pageNum;
        return;
      }

      pdfReaderState.rendering = true;
      const clampedPage = Math.max(1, Math.min(pageNum, pdfReaderState.totalPages || 1));
      pdfReaderState.page = clampedPage;

      try {
        const page = await doc.getPage(clampedPage);
        const scale = (pdfReaderState.zoom || 100) / 100;
        const viewport = page.getViewport({ scale });
        const ctx = canvas.getContext('2d');
        canvas.height = viewport.height;
        canvas.width = viewport.width;

        const statusText = document.querySelector('#pdfCanvasContainer > p');
        if (statusText) statusText.classList.add('hidden');

        await page.render({ canvasContext: ctx, viewport }).promise;

        const indicator = document.getElementById('pdfPageIndicator');
        if (indicator) indicator.textContent = `Hal ${clampedPage} / ${pdfReaderState.totalPages}`;
        const zoomEl = document.getElementById('pdfZoomIndicator');
        if (zoomEl) zoomEl.textContent = `${pdfReaderState.zoom}%`;
      } catch (err) {
        console.warn('Gagal merender halaman PDF:', err);
      } finally {
        pdfReaderState.rendering = false;
        if (pdfReaderState.pagePending !== null) {
          const next = pdfReaderState.pagePending;
          pdfReaderState.pagePending = null;
          await renderPdfPage(next);
        }
      }
    }

    function changePdfPage(delta) {
      if (!pdfReaderState.pdfDoc) return;
      renderPdfPage(pdfReaderState.page + delta);
    }

    function changePdfZoom(delta) {
      pdfReaderState.zoom = Math.max(50, Math.min(220, (pdfReaderState.zoom || 100) + delta));
      const zoomEl = document.getElementById('pdfZoomIndicator');
      if (zoomEl) zoomEl.textContent = `${pdfReaderState.zoom}%`;
      if (pdfReaderState.pdfDoc) renderPdfPage(pdfReaderState.page);
    }

    function togglePdfFullscreen() {
      const wrapper = document.getElementById('pdfViewerWrapper');
      if (!wrapper) return;
      if (!document.fullscreenElement) {
        wrapper.requestFullscreen?.().catch(() => showToast('Mode layar penuh tidak didukung di browser ini.'));
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    }

    async function downloadCurrentPdf(libId) {
      const lib = libraryData.find(item => item.id === libId);
      if (!lib) return;
      if (lib.pdfUrl) {
        window.open(lib.pdfUrl, '_blank', 'noopener,noreferrer');
        return;
      }
      const cached = await getPdfBlobFromDB(libId);
      if (cached?.blob) {
        const url = URL.createObjectURL(cached.blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = cached.name || `${lib.title}.pdf`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      } else {
        showToast('File PDF belum tersedia untuk diunduh.');
      }
    }

    async function searchTextInPdf() {
      const doc = pdfReaderState.pdfDoc;
      const input = document.getElementById('pdfSearchInput');
      const status = document.getElementById('pdfSearchStatus');
      if (!doc || !input || !status) return;
      const query = input.value.trim().toLowerCase();
      if (!query) {
        status.textContent = 'Masukkan kata kunci.';
        return;
      }
      status.textContent = 'Mencari...';
      for (let i = 1; i <= doc.numPages; i++) {
        const page = await doc.getPage(i);
        const textContent = await page.getTextContent();
        const combined = textContent.items.map(item => item.str || '').join(' ').toLowerCase();
        if (combined.includes(query)) {
          status.textContent = `Ditemukan di halaman ${i}.`;
          await renderPdfPage(i);
          return;
        }
      }
      status.textContent = 'Teks tidak ditemukan.';
    }

    // --- 6. MATERI PEMBELAJARAN ---
    function renderMateri(container) {
      container.innerHTML = `
        <div class="space-y-6">
          <div class="soft-card p-6">
            <h1 class="text-2xl font-extrabold text-slate-900">Materi Pembelajaran Terstruktur</h1>
            <p class="text-sm text-slate-500 mt-1">Dilengkapi gambar ilustrasi, daftar isi, langkah belajar, contoh penerapan nyata, dan kesimpulan.</p>
          </div>
          <div class="space-y-5">
            ${MATERIALS.map(m => `
              <article class="soft-card overflow-hidden">
                <img src="${m.image}" alt="${m.title}" class="w-full h-44 object-cover" onerror="this.src='${makePlaceholder(m.title)}'" />
                <div class="p-6 space-y-4">
                  <div class="flex items-start gap-4">
                    <div class="w-11 h-11 rounded-xl bg-brand-primary text-white flex items-center justify-center shrink-0">
                      <i data-lucide="${m.icon}" class="w-5 h-5"></i>
                    </div>
                    <div>
                      <h2 class="text-xl font-bold text-slate-900">${m.title}</h2>
                      <p class="text-sm text-slate-600 mt-1">${m.summary}</p>
                    </div>
                  </div>
                  <div class="grid md:grid-cols-2 gap-4">
                    <div class="p-4 rounded-xl bg-brand-soft/60 border border-blue-100">
                      <h3 class="font-bold text-xs uppercase tracking-wider text-brand-primary mb-2">Daftar Isi</h3>
                      <ul class="space-y-1 text-sm text-slate-700">${m.toc.map(t => `<li>• ${t}</li>`).join('')}</ul>
                    </div>
                    <div class="p-4 rounded-xl bg-slate-50 border border-slate-100">
                      <h3 class="font-bold text-xs uppercase tracking-wider text-slate-500 mb-2">Langkah Pembelajaran</h3>
                      <ol class="space-y-1 text-sm text-slate-700 list-decimal list-inside">${m.steps.map(s => `<li>${s}</li>`).join('')}</ol>
                    </div>
                  </div>
                  <div class="p-4 rounded-xl bg-emerald-50/60 border border-emerald-100 text-sm text-slate-700">
                    <strong class="text-emerald-800">Contoh Penerapan:</strong> ${m.example}
                  </div>
                  <p class="text-sm text-slate-600"><strong>Kesimpulan:</strong> ${m.conclusion}</p>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      `;
    }

    function renderTutorial(container) {
      container.innerHTML = `
        <div class="space-y-6">
          <div class="soft-card p-6">
            <h1 class="text-2xl font-extrabold text-slate-900">Tutorial Praktik Laboratorium</h1>
            <p class="text-sm text-slate-500 mt-1">Panduan langkah demi langkah untuk kegiatan praktikum TKJ.</p>
          </div>
          <div class="grid lg:grid-cols-3 gap-5">
            ${TUTORIALS.map((t, idx) => `
              <div class="soft-card p-6 flex flex-col gap-3">
                <span class="self-start text-xs font-semibold px-2.5 py-1 rounded-full bg-brand-soft text-brand-primary">Praktik #${idx + 1} • ${t.duration}</span>
                <h3 class="font-bold text-slate-900">${t.title}</h3>
                <p class="text-xs text-slate-500"><strong>Alat & Bahan:</strong> ${t.tools}</p>
                <ol class="space-y-2 text-sm text-slate-600 list-decimal list-inside pt-2 border-t border-slate-100">
                  ${t.steps.map(s => `<li>${s}</li>`).join('')}
                </ol>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    function renderDiagnostik(container) {
      container.innerHTML = `
        <div class="space-y-6">
          <div class="soft-card p-6">
            <h1 class="text-2xl font-extrabold text-slate-900">Diagnostik & Troubleshooting</h1>
            <p class="text-sm text-slate-500 mt-1">Panduan cepat mengidentifikasi dan mengatasi masalah perangkat keras, jaringan, serta mikrokontroler.</p>
          </div>
          <div class="space-y-4">
            ${DIAGNOSTICS.map(d => `
              <div class="soft-card p-6 space-y-3">
                <div class="flex items-center justify-between flex-wrap gap-2">
                  <h3 class="font-bold text-slate-900">${d.issue}</h3>
                  <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">${d.category}</span>
                </div>
                <p class="text-sm text-slate-600"><strong>Kemungkinan Penyebab:</strong> ${d.cause}</p>
                <div class="p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <p class="text-xs font-bold uppercase text-slate-500 mb-2">Langkah Pemeriksaan</p>
                  <ul class="space-y-1 text-sm text-slate-700">${d.checks.map(c => `<li>✓ ${c}</li>`).join('')}</ul>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    function renderTools(container) {
      container.innerHTML = `
        <div class="space-y-6">
          <div class="soft-card p-6">
            <h1 class="text-2xl font-extrabold text-slate-900">Tools & Utilitas Jaringan</h1>
            <p class="text-sm text-slate-500 mt-1">Alat bantu interaktif untuk menghitung subnetting IPv4, konversi biner-desimal, dan estimasi waktu unduh.</p>
          </div>
          <div class="grid lg:grid-cols-2 gap-6">
            <div class="soft-card p-6 space-y-4">
              <h2 class="font-bold text-slate-900 flex items-center gap-2"><i data-lucide="network" class="w-5 h-5 text-brand-primary"></i> Kalkulator Subnetting IPv4</h2>
              <div class="grid grid-cols-3 gap-3">
                <input id="subIp" type="text" value="192.168.10.10" placeholder="Alamat IP" class="col-span-2 px-3 py-2.5 rounded-xl border border-slate-200 text-sm" />
                <input id="subCidr" type="number" min="1" max="32" value="24" placeholder="/CIDR" class="px-3 py-2.5 rounded-xl border border-slate-200 text-sm" />
              </div>
              <button onclick="calcSubnet()" class="w-full py-2.5 rounded-xl bg-brand-primary hover:bg-brand-hover text-white font-semibold text-sm transition">Hitung Subnet</button>
              <div id="subResult" class="p-4 rounded-xl bg-brand-soft/60 border border-blue-100 text-sm space-y-1.5 text-slate-700"></div>
            </div>
            <div class="soft-card p-6 space-y-4">
              <h2 class="font-bold text-slate-900 flex items-center gap-2"><i data-lucide="binary" class="w-5 h-5 text-brand-primary"></i> Konverter Desimal ↔ Biner</h2>
              <div>
                <label class="text-xs font-semibold text-slate-500">Bilangan Desimal (0–255)</label>
                <input id="decInput" type="number" value="192" class="w-full mt-1 px-3 py-2.5 rounded-xl border border-slate-200 text-sm" oninput="convertDecToBin()" />
              </div>
              <div>
                <label class="text-xs font-semibold text-slate-500">Bilangan Biner (8-bit)</label>
                <input id="binInput" type="text" value="11000000" class="w-full mt-1 px-3 py-2.5 rounded-xl border border-slate-200 text-sm font-mono" oninput="convertBinToDec()" />
              </div>
              <div class="pt-4 border-t border-slate-100">
                <h3 class="font-bold text-slate-900 text-sm mb-2">Estimasi Waktu Unduh (Bandwidth)</h3>
                <div class="grid grid-cols-2 gap-3">
                  <input id="bwSize" type="number" value="500" placeholder="Ukuran File (MB)" class="px-3 py-2 rounded-xl border border-slate-200 text-sm" />
                  <input id="bwSpeed" type="number" value="50" placeholder="Kecepatan (Mbps)" class="px-3 py-2 rounded-xl border border-slate-200 text-sm" />
                </div>
                <button onclick="calcBandwidth()" class="mt-3 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold">Hitung Waktu Unduh</button>
                <p id="bwResult" class="mt-2 text-sm font-semibold text-brand-primary"></p>
              </div>
            </div>
          </div>
        </div>
      `;
      calcSubnet();
      calcBandwidth();
    }

    function calcSubnet() {
      const ipStr = document.getElementById('subIp').value.trim();
      const cidr = parseInt(document.getElementById('subCidr').value, 10);
      const resBox = document.getElementById('subResult');
      const parts = ipStr.split('.').map(Number);
      if (parts.length !== 4 || parts.some(p => isNaN(p) || p < 0 || p > 255) || isNaN(cidr) || cidr < 1 || cidr > 32) {
        resBox.innerHTML = `<p class="text-red-600 font-semibold">Format IP atau CIDR tidak valid.</p>`;
        return;
      }
      const ipInt = ((parts[0] << 24) >>> 0) + (parts[1] << 16) + (parts[2] << 8) + parts[3];
      const maskInt = cidr === 0 ? 0 : (0xFFFFFFFF << (32 - cidr)) >>> 0;
      const netInt = (ipInt & maskInt) >>> 0;
      const bcastInt = (netInt | (~maskInt >>> 0)) >>> 0;
      const toIp = n => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
      const totalHosts = cidr >= 31 ? (cidr === 32 ? 1 : 2) : Math.pow(2, 32 - cidr) - 2;
      resBox.innerHTML = `
        <div class="flex justify-between"><span>Subnet Mask:</span><strong class="font-mono">${toIp(maskInt)}</strong></div>
        <div class="flex justify-between"><span>Network ID:</span><strong class="font-mono">${toIp(netInt)}/${cidr}</strong></div>
        <div class="flex justify-between"><span>Broadcast ID:</span><strong class="font-mono">${toIp(bcastInt)}</strong></div>
        <div class="flex justify-between"><span>Rentang Host Valid:</span><strong class="font-mono">${cidr >= 31 ? toIp(netInt) : toIp(netInt + 1) + ' – ' + toIp(bcastInt - 1)}</strong></div>
        <div class="flex justify-between"><span>Jumlah Host Valid:</span><strong>${totalHosts.toLocaleString('id-ID')}</strong></div>
      `;
    }

    function convertDecToBin() {
      const val = parseInt(document.getElementById('decInput').value, 10);
      if (isNaN(val) || val < 0) return;
      document.getElementById('binInput').value = val.toString(2).padStart(8, '0');
    }

    function convertBinToDec() {
      const bin = document.getElementById('binInput').value.replace(/[^01]/g, '');
      if (!bin) return;
      document.getElementById('decInput').value = parseInt(bin, 2);
    }

    function calcBandwidth() {
      const sizeMB = parseFloat(document.getElementById('bwSize').value);
      const speedMbps = parseFloat(document.getElementById('bwSpeed').value);
      if (isNaN(sizeMB) || isNaN(speedMbps) || speedMbps <= 0) return;
      const seconds = (sizeMB * 8) / speedMbps;
      const min = Math.floor(seconds / 60);
      const sec = Math.round(seconds % 60);
      document.getElementById('bwResult').textContent = `Estimasi waktu: ${min > 0 ? min + ' menit ' : ''}${sec} detik`;
    }

    function renderBerita(container) {
      const categories = [...new Set(newsData.map(n => n.category))];
      container.innerHTML = `
        <div class="space-y-6">
          <div class="soft-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 class="text-2xl font-extrabold text-slate-900">Berita Teknologi</h1>
              <p class="text-sm text-slate-500 mt-1">Artikel terbaru seputar jaringan, keamanan siber, dan IoT.</p>
            </div>
            <select id="newsFilter" class="soft-select px-4 py-2 rounded-xl border border-slate-200 text-sm bg-white">
              <option value="all">Semua Topik</option>
              ${categories.map(c => `<option value="${c}">${c}</option>`).join('')}
            </select>
          </div>
          <div id="newsGrid" class="grid md:grid-cols-2 lg:grid-cols-3 gap-5"></div>
        </div>
      `;
      const renderList = () => {
        const cat = document.getElementById('newsFilter').value;
        const list = cat === 'all' ? newsData : newsData.filter(n => n.category === cat);
        document.getElementById('newsGrid').innerHTML = list.map(n => `
          <article onclick="openNewsModal('${n.id}')" class="soft-card soft-card-hover overflow-hidden cursor-pointer flex flex-col">
            <img src="${n.image}" alt="${n.title}" class="w-full h-44 object-cover" onerror="this.src='${makePlaceholder('Berita TKJ')}'" />
            <div class="p-4 flex-1 flex flex-col">
              <div class="flex items-center justify-between text-xs text-slate-400">
                <span class="font-semibold text-brand-primary bg-brand-soft px-2 py-0.5 rounded-full">${n.category}</span>
                <span>${n.date}</span>
              </div>
              <h3 class="font-bold text-slate-900 mt-2">${n.title}</h3>
              <p class="text-xs text-slate-500 mt-1 flex-1">${n.summary}</p>
            </div>
          </article>
        `).join('');
      };
      document.getElementById('newsFilter').addEventListener('change', renderList);
      renderList();
    }

    function openNewsModal(id) {
      const n = newsData.find(x => x.id === id);
      if (!n) return;
      openModal(n.title, `
        <div class="space-y-4">
          <img src="${n.image}" alt="${n.title}" class="w-full h-56 object-cover rounded-xl" onerror="this.src='${makePlaceholder('Berita TKJ')}'" />
          <div class="flex items-center gap-3 text-xs text-slate-500">
            <span class="font-semibold text-brand-primary bg-brand-soft px-2.5 py-0.5 rounded-full">${n.category}</span>
            <span>Dipublikasikan: ${n.date}</span>
          </div>
          <p class="text-sm text-slate-700 leading-relaxed">${n.content}</p>
        </div>
      `);
    }

    function renderAdmin(container) {
      if (!isAdminLoggedIn) {
        container.innerHTML = `
          <div class="soft-card overflow-hidden grid md:grid-cols-12 max-w-3xl mx-auto my-4">
            <div class="md:col-span-5 bg-brand-primary text-white p-8 flex flex-col justify-center space-y-3">
              <div class="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center">
                <i data-lucide="shield-check" class="w-6 h-6"></i>
              </div>
              <h2 class="text-2xl font-extrabold">NETVERSE Admin Panel</h2>
              <p class="text-sm text-blue-100 leading-relaxed">Masuk untuk memantau riwayat kunjungan pengunjung serta mengelola barang katalog dan modul perpustakaan.</p>
              <div class="mt-4 p-3 rounded-xl bg-white/10 text-xs space-y-1">
                <p><strong>Username:</strong> admin</p>
                <p><strong>Password:</strong> ytta aja yah</p>
              </div>
            </div>
            <div class="md:col-span-7 p-8 bg-white">
              <h3 class="text-xl font-bold text-slate-900 mb-1">Login Administrator</h3>
              <p class="text-xs text-slate-500 mb-6">Masukkan kredensial akun admin Anda.</p>
              <form onsubmit="handleAdminLogin(event)" class="space-y-4">
                <div>
                  <label class="text-xs font-semibold text-slate-600">Username</label>
                  <input id="loginUser" type="text" required value="admin" class="w-full mt-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-primary" />
                </div>
                <div>
                  <label class="text-xs font-semibold text-slate-600">Password</label>
                  <input id="loginPass" type="password" required placeholder="Masukkan password" class="w-full mt-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-primary" />
                </div>
                <p id="loginErr" class="text-xs text-red-600 hidden"></p>
                <button type="submit" class="w-full py-2.5 rounded-xl bg-brand-primary hover:bg-brand-hover text-white font-semibold text-sm transition shadow-sm">
                  Masuk ke Dashboard
                </button>
              </form>
            </div>
          </div>
        `;
        return;
      }

      const todayStr = new Date().toISOString().slice(0, 10);
      const todayCount = visitLogs.filter(v => v.date === todayStr).length;

      container.innerHTML = `
        <div class="space-y-6">
          <div class="soft-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 class="text-2xl font-extrabold text-slate-900">Dashboard Admin</h1>
              <p class="text-sm text-slate-500">Statistik kunjungan nyata dan manajemen CRUD untuk katalog &amp; perpustakaan digital.</p>
            </div>
            <button onclick="handleAdminLogout()" class="self-start px-4 py-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-sm font-semibold flex items-center gap-2">
              <i data-lucide="log-out" class="w-4 h-4"></i> Keluar
            </button>
          </div>

          <div class="grid sm:grid-cols-3 gap-4">
            <div class="soft-card p-5">
              <p class="text-xs font-semibold text-slate-500">Total Kunjungan</p>
              <p class="text-3xl font-extrabold text-brand-primary mt-1">${visitLogs.length}</p>
            </div>
            <div class="soft-card p-5">
              <p class="text-xs font-semibold text-slate-500">Pengunjung Hari Ini</p>
              <p class="text-3xl font-extrabold text-slate-900 mt-1">${todayCount}</p>
            </div>
            <div class="soft-card p-5">
              <p class="text-xs font-semibold text-slate-500">Total Barang (8 Kategori)</p>
              <p class="text-3xl font-extrabold text-emerald-600 mt-1">${catalogData.length}</p>
            </div>
          </div>

          <!-- Manajemen Katalog CRUD -->
          <div class="soft-card p-6 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 class="text-lg font-bold text-slate-900">Manajemen Katalog (CRUD)</h2>
                <p class="text-xs text-slate-500">Filter, tambah, edit, atau hapus barang pada setiap kategori.</p>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <select id="adminCatFilter" onchange="renderAdminTable()" class="soft-select px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium text-slate-700">
                  <option value="all">Semua Kategori</option>
                  ${TKJ_CATEGORIES.map(c => `<option value="${c.name}">${c.name}</option>`).join('')}
                </select>
                <button type="button" onclick="openCatalogFormModal()" class="px-4 py-2 rounded-xl bg-brand-primary hover:bg-brand-hover text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0">
                  <i data-lucide="plus" class="w-4 h-4 shrink-0"></i> Tambah Barang
                </button>
              </div>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-sm text-left">
                <thead>
                  <tr class="border-b border-slate-200 text-xs text-slate-500 uppercase">
                    <th class="py-2 pr-4">Nama Barang</th>
                    <th class="py-2 pr-4">Kategori</th>
                    <th class="py-2 text-right whitespace-nowrap">Aksi</th>
                  </tr>
                </thead>
                <tbody id="adminCatalogBody" class="divide-y divide-slate-100"></tbody>
              </table>
            </div>
          </div>

          <!-- Manajemen Perpustakaan Digital (CRUD Modul & URL PDF) -->
          <div class="soft-card p-6 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 class="text-lg font-bold text-slate-900">Manajemen Perpustakaan Digital (Modul &amp; URL PDF)</h2>
                <p class="text-xs text-slate-500">Kelola judul buku/modul dan tempelkan URL PDF langsung atau link Google Drive untuk masing-masing modul.</p>
              </div>
              <button type="button" onclick="openLibraryFormModal()" class="px-4 py-2 rounded-xl bg-brand-primary hover:bg-brand-hover text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0">
                <i data-lucide="plus" class="w-4 h-4 shrink-0"></i> Tambah Modul
              </button>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-sm text-left">
                <thead>
                  <tr class="border-b border-slate-200 text-xs text-slate-500 uppercase">
                    <th class="py-2 pr-4">Judul Modul</th>
                    <th class="py-2 pr-4">Kelas &amp; Format</th>
                    <th class="py-2 pr-4">Status PDF</th>
                    <th class="py-2 text-right whitespace-nowrap">Aksi</th>
                  </tr>
                </thead>
                <tbody id="adminLibraryBody" class="divide-y divide-slate-100"></tbody>
              </table>
            </div>
          </div>

          <!-- Riwayat Kunjungan -->
          <div class="soft-card p-6 space-y-3">
            <h2 class="text-lg font-bold text-slate-900">Riwayat Kunjungan Terbaru</h2>
            <div class="overflow-x-auto max-h-64 overflow-y-auto">
              <table class="w-full text-sm text-left">
                <thead class="sticky top-0 bg-white">
                  <tr class="border-b border-slate-200 text-xs text-slate-500 uppercase">
                    <th class="py-2 pr-4">Halaman Dikunjungi</th>
                    <th class="py-2 pr-4">Tanggal</th>
                    <th class="py-2">Jam Masuk</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${visitLogs.slice(0, 20).map(v => `
                    <tr>
                      <td class="py-2 pr-4 font-medium text-slate-800">${v.page}</td>
                      <td class="py-2 pr-4 text-slate-500">${v.date}</td>
                      <td class="py-2 text-slate-500 font-mono text-xs">${v.time}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
      renderAdminTable();
      renderAdminLibraryTable();
      if (window.lucide) lucide.createIcons();
    }

    function renderAdminTable() {
      const tbody = document.getElementById('adminCatalogBody');
      if (!tbody) return;
      const filterCat = document.getElementById('adminCatFilter')?.value || 'all';
      const rows = filterCat === 'all' ? catalogData : catalogData.filter(i => i.category === filterCat);
      if (!rows.length) {
        tbody.innerHTML = `<tr><td colspan="3" class="py-6 text-center text-slate-400">Belum ada barang pada kategori ini.</td></tr>`;
        if (window.lucide) lucide.createIcons();
        return;
      }
      tbody.innerHTML = rows.map(item => `
        <tr>
          <td class="py-2.5 pr-4 font-medium text-slate-900">${item.name}</td>
          <td class="py-2.5 pr-4"><span class="text-xs px-2.5 py-0.5 rounded-full bg-brand-soft text-brand-primary font-semibold whitespace-nowrap">${item.category}</span></td>
          <td class="py-2.5 text-right whitespace-nowrap">
            <div class="inline-flex items-center justify-end gap-2 shrink-0">
              <button type="button" onclick="openCatalogFormModal('${item.id}')" class="px-3 py-1.5 rounded-lg bg-brand-soft text-brand-primary text-xs font-semibold hover:bg-blue-100 whitespace-nowrap shrink-0">Edit</button>
              <button type="button" onclick="deleteCatalogItem('${item.id}')" class="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 text-xs font-semibold hover:bg-red-100 whitespace-nowrap shrink-0">Hapus</button>
            </div>
          </td>
        </tr>
      `).join('');
      if (window.lucide) lucide.createIcons();
    }

    function openCatalogFormModal(editId = null) {
      const existing = editId ? catalogData.find(i => i.id === editId) : null;
      const defaultImg = existing?.image || 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80';
      openModal(existing ? 'Edit Barang Katalog' : 'Tambah Barang Baru', `
        <form onsubmit="saveCatalogForm(event, '${editId || ''}')" class="space-y-3 text-sm">
          <div>
            <label class="text-xs font-semibold text-slate-600">Nama Barang</label>
            <input id="fName" type="text" required value="${escapeHtmlAttr(existing?.name || '')}" placeholder="Contoh: Kabel LAN Cat6" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-primary" />
          </div>
          <div>
            <label class="text-xs font-semibold text-slate-600">Kategori (8 Kategori Utama)</label>
            <select id="fCategory" class="soft-select w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-brand-primary">
              ${TKJ_CATEGORIES.map(c => `<option value="${escapeHtmlAttr(c.name)}" ${existing?.category === c.name ? 'selected' : ''}>${c.name}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="text-xs font-semibold text-slate-600">URL Gambar</label>
            <input id="fImage" type="url" required value="${escapeHtmlAttr(defaultImg)}" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-primary" />
          </div>
          <div>
            <label class="text-xs font-semibold text-slate-600">Fungsi &amp; Deskripsi</label>
            <textarea id="fDesc" required rows="2" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-primary">${existing?.description || ''}</textarea>
          </div>
          <div>
            <label class="text-xs font-semibold text-slate-600">Cara Kerja</label>
            <textarea id="fWork" required rows="2" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-primary">${existing?.howItWorks || ''}</textarea>
          </div>
          <div>
            <label class="text-xs font-semibold text-slate-600">Spesifikasi</label>
            <input id="fSpecs" type="text" required value="${escapeHtmlAttr(existing?.specs || '')}" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-primary" />
          </div>
          <div>
            <label class="text-xs font-semibold text-slate-600">Kegunaan</label>
            <input id="fUsage" type="text" required value="${escapeHtmlAttr(existing?.usage || '')}" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-primary" />
          </div>
          <button type="submit" class="w-full mt-2 py-2.5 rounded-xl bg-brand-primary hover:bg-brand-hover text-white font-semibold transition">
            Simpan Data
          </button>
        </form>
      `);
    }

    function renderAdminLibraryTable() {
      const tbody = document.getElementById('adminLibraryBody');
      if (!tbody) return;
      if (!libraryData.length) {
        tbody.innerHTML = `<tr><td colspan="4" class="py-6 text-center text-slate-400">Belum ada modul di Perpustakaan Digital.</td></tr>`;
        if (window.lucide) lucide.createIcons();
        return;
      }
      tbody.innerHTML = libraryData.map(lib => {
        const hasLocal = Boolean(lib.hasLocalPdf);
        const hasUrl = lib.pdfUrl && lib.pdfUrl.trim() !== '';
        return `
          <tr>
            <td class="py-2.5 pr-4">
              <p class="font-medium text-slate-900">${lib.title}</p>
              <p class="text-[11px] text-slate-500">${lib.category || 'Umum'}${lib.localFileName ? ` • ${lib.localFileName}` : ''}</p>
            </td>
            <td class="py-2.5 pr-4 text-xs text-slate-600 whitespace-nowrap">${lib.level} • ${lib.format || 'PDF'} (${lib.pages || '-'} Hal)</td>
            <td class="py-2.5 pr-4 whitespace-nowrap">
              ${hasLocal
                ? `<span class="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">PDF Upload Lokal</span>`
                : hasUrl
                  ? `<span class="text-[11px] px-2.5 py-0.5 rounded-full bg-blue-50 text-brand-primary border border-blue-200 font-semibold">URL PDF Aktif</span>`
                  : `<span class="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-500 font-medium">Belum Diisi</span>`}
            </td>
            <td class="py-2.5 text-right whitespace-nowrap">
              <div class="inline-flex items-center justify-end gap-1.5 shrink-0">
                <button type="button" onclick="openPdfReader('${lib.id}')" class="px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200 whitespace-nowrap shrink-0">Pratinjau PDF</button>
                <button type="button" onclick="openLibraryFormModal('${lib.id}')" class="px-3 py-1.5 rounded-lg bg-brand-soft text-brand-primary text-xs font-semibold hover:bg-blue-100 whitespace-nowrap shrink-0">Edit</button>
                <button type="button" onclick="deleteLibraryItem('${lib.id}')" class="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 text-xs font-semibold hover:bg-red-100 whitespace-nowrap shrink-0">Hapus Modul</button>
              </div>
            </td>
          </tr>
        `;
      }).join('');
      if (window.lucide) lucide.createIcons();
    }

    function openLibraryFormModal(editId = null) {
      const existing = editId ? libraryData.find(l => l.id === editId) : null;
      openModal(existing ? 'Edit Modul Perpustakaan' : 'Tambah Modul Baru', `
        <form onsubmit="saveLibraryForm(event, '${editId || ''}')" class="space-y-3 text-sm">
          <div>
            <label class="text-xs font-semibold text-slate-600">1. Judul Buku / Modul</label>
            <input id="libTitle" required value="${escapeHtmlAttr(existing?.title || '')}" placeholder="Contoh: Modul Subnetting IPv4 Lengkap" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-primary" />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="text-xs font-semibold text-slate-600">2. Kategori</label>
              <input id="libCategory" required value="${escapeHtmlAttr(existing?.category || 'Jaringan')}" placeholder="Jaringan / Hardware / IoT" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-primary" />
            </div>
            <div>
              <label class="text-xs font-semibold text-slate-600">3. Tingkat Kelas</label>
              <input id="libLevel" required value="${escapeHtmlAttr(existing?.level || 'Kelas XI')}" placeholder="Kelas X / XI / XII" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-primary" />
            </div>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="text-xs font-semibold text-slate-600">4. Format Dokumen</label>
              <input id="libFormat" required value="${escapeHtmlAttr(existing?.format || 'PDF')}" placeholder="PDF" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-primary" />
            </div>
            <div>
              <label class="text-xs font-semibold text-slate-600">5. Jumlah Halaman</label>
              <input id="libPages" type="number" min="1" required value="${escapeHtmlAttr(existing?.pages || '')}" placeholder="Contoh: 120" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-primary" />
            </div>
          </div>
          <div>
            <label class="text-xs font-semibold text-slate-600">6. Deskripsi Buku / Modul</label>
            <textarea id="libDesc" required rows="2" placeholder="Ringkasan singkat isi buku atau modul..." class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-primary">${existing?.desc || ''}</textarea>
          </div>
          <div class="p-3.5 rounded-xl bg-brand-soft/60 border border-blue-100 space-y-2">
            <label class="text-xs font-bold text-brand-primary flex items-center gap-1.5">
              <i data-lucide="upload" class="w-3.5 h-3.5"></i>
              <span>7A. Upload File PDF ke NETVERSE (Direkomendasikan)</span>
            </label>
            <input id="libPdfFile" type="file" accept=".pdf,application/pdf" class="w-full text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-brand-primary file:text-white hover:file:bg-brand-hover cursor-pointer" />
            <p class="text-[11px] text-slate-500">Hanya file PDF (maks. 15 MB). Tersimpan di penyimpanan lokal NETVERSE (IndexedDB) sehingga <strong>bebas blokir iframe/CORS</strong>.</p>
            ${existing?.hasLocalPdf ? `<p class="text-[11px] font-semibold text-emerald-700">✓ File tersimpan saat ini: ${existing.localFileName || 'Dokumen.pdf'} (${formatFileSize(existing.localFileSize || 0)})</p>` : ''}
          </div>
          <div>
            <label class="text-xs font-semibold text-slate-600">7B. Atau URL PDF Eksternal (Opsional)</label>
            <input id="libPdfUrl" type="url" value="${escapeHtmlAttr(existing?.pdfUrl || '')}" placeholder="https://contoh.com/modul.pdf" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-primary" />
            <p class="text-[11px] text-slate-400 mt-1">Gunakan jika file berada di server yang mengizinkan akses PDF.js (CORS).</p>
          </div>
          <p id="libFormErr" class="text-xs text-red-600 hidden"></p>
          <div class="flex flex-wrap gap-2 pt-2">
            <button type="submit" class="flex-1 py-2.5 rounded-xl bg-brand-primary hover:bg-brand-hover text-white font-semibold">
              ${existing ? 'Simpan Perubahan' : 'Tambah Modul'}
            </button>
            ${existing ? `
              <button type="button" onclick="closeModal(); openPdfReader('${existing.id}')" class="px-4 py-2.5 rounded-xl bg-brand-soft text-brand-primary hover:bg-blue-100 font-semibold">
                Pratinjau PDF
              </button>
            ` : ''}
          </div>
        </form>
      `);
    }

    async function saveLibraryForm(e, editId) {
      e.preventDefault();
      const errEl = document.getElementById('libFormErr');
      const submitBtn = e.target.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn ? submitBtn.innerHTML : 'Simpan';
      const pdfUrlInput = document.getElementById('libPdfUrl').value.trim();
      const fileInput = document.getElementById('libPdfFile');
      const selectedFile = fileInput?.files?.[0] || null;
      const existing = editId ? libraryData.find(item => item.id === editId) : null;

      if (pdfUrlInput && !validatePdfUrl(pdfUrlInput)) {
        errEl.textContent = 'URL PDF tidak valid. Pastikan diawali dengan http:// atau https://';
        errEl.classList.remove('hidden');
        return;
      }

      if (selectedFile) {
        const isPdf = selectedFile.type === 'application/pdf' || selectedFile.name.toLowerCase().endsWith('.pdf');
        if (!isPdf) {
          errEl.textContent = 'Jenis file tidak valid. Harap pilih file berformat PDF (.pdf).';
          errEl.classList.remove('hidden');
          return;
        }
        const maxBytes = 15 * 1024 * 1024; // 15 MB
        if (selectedFile.size > maxBytes) {
          errEl.textContent = `Ukuran file terlalu besar (${formatFileSize(selectedFile.size)}). Maksimal 15 MB.`;
          errEl.classList.remove('hidden');
          return;
        }
      }

      errEl.classList.add('hidden');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span class="nv-spinner"></span>Menyimpan...`;
      }

      const docId = editId || 'lib-' + Date.now();
      let finalPdfUrl = pdfUrlInput || (existing?.pdfUrl || '');
      let storagePath = existing?.storagePath || '';
      let hasLocalPdf = false;
      let localFileName = existing?.localFileName || '';
      let localFileSize = existing?.localFileSize || 0;

      // 1. Upload PDF ke Firebase Storage (penyimpanan utama)
      if (selectedFile) {
        if (window.NETVERSE_FB?.isReady() && window.NETVERSE_FB.isAdmin()) {
          try {
            const uploaded = await window.NETVERSE_FB.uploadFile('pdfs', selectedFile);
            if (existing?.storagePath) {
              await window.NETVERSE_FB.deleteFileByPath(existing.storagePath);
            }
            finalPdfUrl = uploaded.url;
            storagePath = uploaded.path;
            localFileName = selectedFile.name;
            localFileSize = selectedFile.size;
            showToast('PDF berhasil diunggah ke Firebase Storage');
          } catch (fbErr) {
            errEl.textContent = fbErr.message || 'Gagal mengunggah PDF ke Firebase Storage.';
            errEl.classList.remove('hidden');
            if (submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML = originalBtnText; }
            return;
          }
        } else {
          // Fallback Vercel Blob / IndexedDB jika Firebase belum dihubungkan
          try {
            finalPdfUrl = await uploadPdfToVercelBlob(selectedFile);
            hasLocalPdf = false;
            localFileName = selectedFile.name;
            localFileSize = selectedFile.size;
          } catch (uploadErr) {
            try {
              await savePdfBlobToDB(docId, selectedFile);
              hasLocalPdf = true;
              localFileName = selectedFile.name;
              localFileSize = selectedFile.size;
              showToast('Firebase belum aktif — disimpan sementara di cache lokal.');
            } catch (dbErr) {
              errEl.textContent = uploadErr.message;
              errEl.classList.remove('hidden');
              if (submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML = originalBtnText; }
              return;
            }
          }
        }
      }

      const payload = {
        id: docId,
        title: document.getElementById('libTitle').value.trim(),
        category: document.getElementById('libCategory').value.trim(),
        level: document.getElementById('libLevel').value.trim(),
        format: document.getElementById('libFormat').value.trim(),
        pages: document.getElementById('libPages').value.trim(),
        desc: document.getElementById('libDesc').value.trim(),
        pdfUrl: finalPdfUrl,
        storagePath,
        createdAt: existing?.createdAt || new Date().toISOString(),
        hasLocalPdf,
        localFileName,
        localFileSize
      };

      // 2. Simpan metadata modul ke Cloud Firestore
      if (window.NETVERSE_FB?.isReady() && window.NETVERSE_FB.isAdmin()) {
        try {
          await window.NETVERSE_FB.saveLibraryItem(payload);
        } catch (err) {
          errEl.textContent = 'Gagal menyimpan ke Firestore: ' + err.message;
          errEl.classList.remove('hidden');
          if (submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML = originalBtnText; }
          return;
        }
      } else {
        try {
          const res = await fetch(API_LIBRARY_URL, {
            method: editId ? 'PUT' : 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(adminAuthToken ? { 'Authorization': `Bearer ${adminAuthToken}` } : {})
            },
            body: JSON.stringify(payload)
          });
          if (res.ok) isOnlineLibrarySynced = true;
        } catch (apiErr) {
          console.warn('Metadata disimpan lokal (API belum terjangkau):', apiErr.message);
        }
      }

      if (editId) {
        libraryData = libraryData.map(item => item.id === editId ? payload : item);
        showToast('Perubahan modul berhasil disimpan');
      } else {
        libraryData.unshift(payload);
        showToast('Modul baru berhasil ditambahkan');
      }
      saveLibrary();
      closeModal();
      renderAdminLibraryTable();
      if (window.lucide) lucide.createIcons();
    }

    async function deleteLibraryItem(id) {
      const target = libraryData.find(item => item.id === id);
      if (window.NETVERSE_FB?.isReady() && window.NETVERSE_FB.isAdmin()) {
        try {
          await window.NETVERSE_FB.deleteLibraryItem(id, target?.storagePath || '');
        } catch (err) {
          showToast('Gagal menghapus dari Firestore: ' + err.message);
          return;
        }
      } else {
        try {
          await fetch(`${API_LIBRARY_URL}?id=${encodeURIComponent(id)}`, {
            method: 'DELETE',
            headers: adminAuthToken ? { 'Authorization': `Bearer ${adminAuthToken}` } : {}
          });
        } catch (err) {
          console.warn('Hapus dari API gagal, lanjut hapus lokal:', err.message);
        }
      }
      await deletePdfBlobFromDB(id);
      libraryData = libraryData.filter(item => item.id !== id);
      saveLibrary();
      showToast('Modul berhasil dihapus');
      renderAdminLibraryTable();
      if (window.lucide) lucide.createIcons();
    }

    async function handleAdminLogin(e) {
      e.preventDefault();
      const u = document.getElementById('loginUser').value.trim();
      const p = document.getElementById('loginPass').value;
      const err = document.getElementById('loginErr');

      // 1. Prioritaskan Firebase Authentication (Email & Password)
      if (window.NETVERSE_FB?.isReady()) {
        try {
          const email = u.includes('@') ? u : `${u}@netverse.local`;
          await window.NETVERSE_FB.loginAdmin(email, p);
          isAdminLoggedIn = true;
          sessionStorage.setItem(LS_ADMIN, 'true');
          showToast('Berhasil masuk sebagai Admin (Firebase Auth)');
          navigate('admin');
          return;
        } catch (fbErr) {
          err.textContent = 'Login Firebase gagal: ' + (fbErr.message || 'Email atau password salah.');
          err.classList.remove('hidden');
          return;
        }
      }

      // 2. Fallback autentikasi jika Firebase belum dihubungkan
      if (u === 'admin' && p === 'tkjadmin123') {
        isAdminLoggedIn = true;
        sessionStorage.setItem(LS_ADMIN, 'true');
        showToast('Berhasil masuk sebagai Admin (Mode Lokal)');
        navigate('admin');
      } else {
        err.textContent = 'Username atau password salah.';
        err.classList.remove('hidden');
      }
    }

    async function handleAdminLogout() {
      if (window.NETVERSE_FB?.isReady()) {
        await window.NETVERSE_FB.logoutAdmin();
      }
      isAdminLoggedIn = false;
      adminAuthToken = '';
      sessionStorage.removeItem(LS_ADMIN);
      sessionStorage.removeItem(LS_ADMIN_TOKEN);
      showToast('Anda telah keluar dari Admin');
      navigate('admin');
    }

    async function saveCatalogForm(e, editId) {
      e.preventDefault();
      const payload = {
        id: editId || 'item-' + Date.now(),
        name: document.getElementById('fName').value.trim(),
        category: document.getElementById('fCategory').value,
        image: document.getElementById('fImage').value.trim(),
        description: document.getElementById('fDesc').value.trim(),
        howItWorks: document.getElementById('fWork').value.trim(),
        specs: document.getElementById('fSpecs').value.trim(),
        usage: document.getElementById('fUsage').value.trim()
      };
      if (window.NETVERSE_FB?.isReady() && window.NETVERSE_FB.isAdmin()) {
        try {
          await window.NETVERSE_FB.saveCatalogItem(payload);
        } catch (err) {
          showToast('Gagal menyimpan ke Firestore: ' + err.message);
          return;
        }
      }
      if (editId) {
        catalogData = catalogData.map(i => i.id === editId ? payload : i);
        showToast('Barang berhasil diperbarui');
      } else {
        catalogData.unshift(payload);
        showToast('Barang baru ditambahkan');
      }
      saveCatalog();
      closeModal();
      renderAdminTable();
      if (window.lucide) lucide.createIcons();
    }

    async function deleteCatalogItem(id) {
      if (window.NETVERSE_FB?.isReady() && window.NETVERSE_FB.isAdmin()) {
        try {
          await window.NETVERSE_FB.deleteCatalogItem(id);
        } catch (err) {
          showToast('Gagal menghapus dari Firestore: ' + err.message);
          return;
        }
      }
      catalogData = catalogData.filter(i => i.id !== id);
      saveCatalog();
      showToast('Barang berhasil dihapus');
      renderAdminTable();
      if (window.lucide) lucide.createIcons();
    }

    function initFirebaseSync() {
      if (!window.NETVERSE_FB?.isReady()) return;
      window.NETVERSE_FB.initSession(
        (items) => {
          if (items.length > 0) {
            catalogData = items;
            saveCatalog();
            if (currentPage === 'admin' && isAdminLoggedIn) renderAdminTable();
          }
        },
        (items) => {
          if (items.length > 0) {
            libraryData = items;
            saveLibrary();
            if (currentPage === 'perpustakaan') renderPerpustakaan(document.getElementById('appContent'));
            if (currentPage === 'admin' && isAdminLoggedIn) renderAdminLibraryTable();
            if (window.lucide) lucide.createIcons();
          }
        },
        (items) => {
          if (items.length > 0) {
            visitLogs = items;
            localStorage.setItem(LS_VISITS, JSON.stringify(visitLogs));
            updateSidebarStats();
          }
        },
        (user) => {
          if (user && !user.isAnonymous) {
            isAdminLoggedIn = true;
            sessionStorage.setItem(LS_ADMIN, 'true');
          }
        }
      );
    }

    window.addEventListener('netverse-firebase-ready', initFirebaseSync);

    window.addEventListener('DOMContentLoaded', () => {
      navigate('beranda');
      if (window.NETVERSE_FB?.isReady()) {
        initFirebaseSync();
      } else {
        fetchLibraryFromServer();
      }
      initNetverseInteractions();
    });

    // =========================================================================
    // 5. ENGINE ANIMASI INTERAKSI (CLICK, RIPPLE, BOUNCE, MICRO-SHAKE)
    // =========================================================================
    function initNetverseInteractions() {
      document.addEventListener('click', (e) => {
        // 1. Efek Click + Micro-shake pada item menu navigasi
        const navItem = e.target.closest('.nav-item');
        if (navItem) {
          navItem.classList.remove('is-click-anim');
          void navItem.offsetWidth;
          navItem.classList.add('is-click-anim');
          setTimeout(() => navItem.classList.remove('is-click-anim'), 300);
        }

        // 2. Efek Bounce + Press pada tombol biasa
        const btn = e.target.closest('button:not(.nav-item)');
        if (btn) {
          btn.classList.remove('is-btn-bounce');
          void btn.offsetWidth;
          btn.classList.add('is-btn-bounce');
          setTimeout(() => btn.classList.remove('is-btn-bounce'), 240);
        }

        // 3. Efek Ripple (gelombang) pada area klik kartu katalog & tombol
        const rippleTarget = e.target.closest('.soft-card-hover, .nav-item, button');
        if (rippleTarget && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          const rect = rippleTarget.getBoundingClientRect();
          const size = Math.max(rect.width, rect.height);
          const ripple = document.createElement('span');
          ripple.className = 'nv-ripple';
          ripple.style.width = ripple.style.height = size + 'px';
          ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
          ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
          rippleTarget.appendChild(ripple);
          setTimeout(() => ripple.remove(), 480);
        }
      }, { passive: true });
    }
