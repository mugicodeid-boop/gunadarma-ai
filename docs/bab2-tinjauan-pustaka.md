# BAB II
# TINJAUAN PUSTAKA

## 2.1 Penelitian Terdahulu

Penelitian mengenai chatbot layanan informasi akademik di Indonesia berkembang ke dua arah. Kelompok pertama menggunakan pendekatan berbasis intent dan aturan, mencakup chatbot WhatsApp yang jawabannya disusun berdasarkan himpunan aturan (Domili, Hasyim, & Gani, 2026), chatbot Telegram yang dibangun menggunakan framework Rasa (Faturrachman, Irfani, Mair, Cahyani, & Jambak, 2025), serta chatbot yang memanfaatkan algoritma Long Short-Term Memory (Arumsari, Kharisma, & Aesyi, 2025). Ketiganya menghasilkan sistem yang berfungsi baik, namun memiliki keterbatasan yang sama, yaitu jawaban hanya tersedia untuk pola pertanyaan yang telah didefinisikan sehingga setiap perubahan informasi menuntut penambahan data latih atau aturan baru. Kelompok kedua menggunakan arsitektur Retrieval-Augmented Generation, baik pada layanan sistem informasi mahasiswa (Hidayat, Wijaya, & Dwiyansaputra, 2025), informasi akademik mahasiswa (Afifah & Haviana, 2026), layanan akademik calon mahasiswa (Sugiarto, Sokibi, & Rizkiyah, 2025), maupun pembelajaran yang dipersonalisasi (Falaq & Saputra, 2025). Kelompok ini menunjukkan bahwa jawaban dapat dihasilkan secara kontekstual tanpa melatih ulang model bahasa, karena pengetahuan domain ditempatkan di luar model. Di luar domain akademik, arsitektur yang sama diterapkan pada layanan informasi publik (Mubarak & Sutopo, 2025), portal data pemerintah daerah (Hadie, Tahyudin, & Hariguna, 2025), serta layanan informasi sekolah (Elysia & Herianto, 2024), yang menunjukkan bahwa arsitektur ini bersifat domain-agnostik karena dapat dipindahkan ke domain lain hanya dengan mengganti basis pengetahuannya.

Berdasarkan uraian tersebut, perbedaan penelitian ini terletak pada tiga hal. Pertama, studi kasus difokuskan pada dokumen resmi Program Studi Sistem Informasi Universitas Gunadarma yang belum pernah dijadikan basis pengetahuan pada penelitian sebelumnya. Kedua, sistem dibangun sebagai aplikasi web terintegrasi, bukan bot pada platform pesan instan, sehingga memiliki riwayat percakapan, halaman basis pengetahuan, dan panel administrasi dokumen. Ketiga, pembaruan basis pengetahuan dilakukan secara terjadwal melalui sinkronisasi otomatis sehingga informasi mengikuti perubahan dokumen sumber tanpa intervensi manual.

**Tabel 2.1 Ringkasan Penelitian Terdahulu**

| No | Peneliti (Tahun) | Judul | Metode | Hasil |
|----|------------------|-------|--------|-------|
| 1 | Hidayat, Wijaya, Dwiyansaputra (2025) | Optimalisasi Layanan Sistem Informasi Mahasiswa dengan Integrasi Telegram: Chatbot RAG Berbasis LLM | RAG + LLM, antarmuka Telegram | Chatbot mampu menjawab pertanyaan layanan mahasiswa secara kontekstual tanpa pelatihan ulang model |
| 2 | Afifah, Haviana (2026) | Chatbot Akademik Berbasis RAG untuk Informasi Akademik Mahasiswa | RAG + FAISS + embedding | Retrieval berbasis vektor meningkatkan relevansi jawaban dan memungkinkan penelusuran sumber |
| 3 | Sugiarto, Sokibi, Rizkiyah (2025) | Chatbot Layanan Akademik Calon Mahasiswa UCIC Menggunakan Metode RAG | RAG | RAG efektif untuk dokumen institusi yang sering ditanyakan berulang |
| 4 | Falaq, Saputra (2025) | Pengembangan RAG Chatbot Menggunakan Design Thinking untuk Personalized Learning | RAG + Design Thinking | Kualitas jawaban dipengaruhi strategi chunking dan jumlah konteks |
| 5 | Mubarak, Sutopo (2025) | Metode RAG dalam Pengembangan Chatbot LLM pada Layanan Informasi Publik Disdukcapil Anambas | RAG + LLM | RAG dapat diterapkan pada layanan informasi publik non-akademik |
| 6 | Hadie, Tahyudin, Hariguna (2025) | Enhancing Accessibility in Local Government Data Portals via RAG | RAG | Aksesibilitas portal data meningkat melalui antarmuka bahasa alami |
| 7 | Elysia, Herianto (2024) | Chatbot Berbasis RAG untuk Peningkatan Layanan Informasi Sekolah | RAG | Jumlah jawaban tidak sesuai fakta menurun dibandingkan LLM tanpa konteks |
| 8 | Domili, Hasyim, Gani (2026) | Rancang Bangun Chatbot WhatsApp untuk Layanan Informasi Akademik Program Studi Sistem Informasi | Berbasis aturan | Sistem berfungsi baik namun jawaban terbatas pada pola yang didefinisikan |
| 9 | Faturrachman et al. (2025) | Implementasi Chatbot Telegram Layanan Informasi Akademik UIGM Menggunakan Rasa | NLU Rasa | Membutuhkan penambahan data latih setiap kali informasi berubah |
| 10 | Arumsari, Kharisma, Aesyi (2025) | Sistem Chatbot Layanan Informasi Mahasiswa Menggunakan Algoritma LSTM | LSTM | Akurasi bergantung pada jumlah dan kualitas data latih |

## 2.2 Website

Website merupakan sekumpulan halaman yang saling terhubung dan berisi informasi digital berupa teks, gambar, maupun elemen interaktif, yang disajikan melalui protokol Hypertext Transfer Protocol dan diakses menggunakan peramban. Berdasarkan sifat kontennya, website dibedakan menjadi website statis yang isinya hanya berubah apabila kode sumbernya diubah, serta website dinamis yang isinya dihasilkan secara langsung dari basis data sehingga dapat berubah sesuai interaksi pengguna. Website tersusun dari beberapa komponen yang saling terintegrasi, yaitu frontend sebagai bagian yang berinteraksi langsung dengan pengguna, backend sebagai bagian yang memproses logika aplikasi di sisi server, basis data sebagai tempat penyimpanan data terstruktur, serta hosting dan domain sebagai sarana agar seluruh berkas dapat diakses melalui internet (Artanto, 2023).

Sistem yang dibangun dalam penelitian ini termasuk kategori website dinamis karena seluruh konten percakapan, dokumen, dan basis pengetahuan disimpan serta diambil dari basis data. Website dipilih sebagai platform karena dapat diakses lintas perangkat tanpa proses pemasangan aplikasi, sehingga mahasiswa dapat memanfaatkan layanan informasi akademik langsung dari peramban baik pada komputer maupun telepon pintar.

## 2.3 Kecerdasan Artifisial

Kecerdasan artifisial atau Artificial Intelligence merupakan cabang ilmu komputer yang berfokus pada pengembangan sistem yang mampu melakukan tugas-tugas yang umumnya membutuhkan kecerdasan manusia, seperti menalar, belajar dari pengalaman, mengenali pola, memahami bahasa, dan mengambil keputusan. Berdasarkan cara memperoleh kemampuannya, kecerdasan artifisial dikelompokkan menjadi pendekatan berbasis aturan yang menjalankan himpunan aturan yang ditulis eksplisit oleh pengembang, dan pendekatan berbasis pembelajaran atau machine learning yang mempelajari pola dari data sehingga mampu menangani masukan yang belum pernah dijumpai. Deep learning merupakan bagian dari machine learning yang menggunakan jaringan saraf berlapis banyak dan menjadi dasar bagi model bahasa modern.

Penerapan kecerdasan artifisial tidak lagi terbatas pada lingkup penelitian laboratorium, melainkan telah masuk ke dalam sistem terapan yang digunakan sehari-hari (Putra, Marshella, & Pramana, 2025). Pada penelitian ini kecerdasan artifisial dimanfaatkan bukan untuk mengklasifikasikan pertanyaan ke dalam kategori tertentu, melainkan untuk menyusun jawaban dalam bahasa alami berdasarkan potongan dokumen resmi yang diberikan sebagai konteks, sehingga jawaban yang dihasilkan tetap dapat ditelusuri ke dokumen sumbernya.

## 2.4 Natural Language Processing

Natural Language Processing merupakan bidang kajian dalam kecerdasan artifisial yang berfokus pada interaksi antara komputer dan bahasa manusia, baik dalam bentuk teks maupun ucapan. Cakupan Natural Language Processing dimulai dari tokenisasi, yaitu pemecahan teks menjadi satuan yang lebih kecil, hingga tugas tingkat lanjut seperti peringkasan teks otomatis dan penerjemahan, sedangkan penerapannya pada teks bahasa Indonesia menghadapi tantangan tersendiri karena keragaman bentuk imbuhan serta ketersediaan sumber daya bahasa yang lebih terbatas dibandingkan bahasa Inggris (Bahari & Dewi, 2024).

Penelitian ini menempatkan Natural Language Processing bukan sebagai pengklasifikasi intent, melainkan sebagai bagian dari pipeline pemrosesan dokumen dan pemahaman pertanyaan, di mana penyeragaman teks dan pemecahan dokumen menjadi potongan bermakna dilakukan sebagai tahapan menuju proses pencarian serta pembangkitan jawaban.

## 2.5 Large Language Model

Large Language Model merupakan model bahasa berskala besar yang dilatih pada himpunan data teks yang sangat luas sehingga mampu memahami serta menghasilkan bahasa manusia secara koheren. Arsitektur yang mendasarinya adalah Transformer, yang memanfaatkan mekanisme self-attention untuk menangkap keterkaitan antar kata dalam sebuah kalimat secara paralel sehingga proses pelatihan menjadi jauh lebih efisien dibandingkan arsitektur berbasis rekursi. Pemanfaatan model bahasa berskala besar untuk konsultasi regulasi daerah di Indonesia menunjukkan bahwa model tersebut mampu menghasilkan penjelasan yang runtut dalam bahasa Indonesia apabila diberikan konteks dokumen yang tepat (Rahmadi & Setyanto, 2026).

Model bahasa berskala besar memiliki dua keterbatasan. Pertama, pengetahuan model terbatas pada data yang digunakan saat pelatihan sehingga model tidak mengetahui informasi yang muncul setelahnya. Kedua, model dapat mengalami hallucination, yaitu menghasilkan pernyataan yang terdengar meyakinkan namun tidak sesuai fakta, terutama ketika ditanya mengenai hal spesifik yang tidak terdapat dalam data pelatihannya. Kedua keterbatasan tersebut menjadi persoalan serius pada layanan informasi akademik karena informasi mengenai persyaratan, jadwal, maupun prosedur bersifat spesifik terhadap institusi dan berubah setiap periode akademik, sehingga penelitian ini menempatkan pengetahuan domain di luar model dan mengakses model bahasa melalui antarmuka Application Programming Interface agar model dapat diganti tanpa mengubah arsitektur sistem.

## 2.6 Retrieval-Augmented Generation

Retrieval-Augmented Generation merupakan arsitektur yang menggabungkan proses pencarian informasi dari basis pengetahuan eksternal dengan proses pembangkitan teks oleh model bahasa. Gagasan dasarnya adalah memberikan konteks faktual kepada model bahasa sebelum model tersebut menyusun jawaban, sehingga jawaban yang dihasilkan berlandaskan dokumen sumber dan bukan semata bersumber dari parameter internal model. Pipeline Retrieval-Augmented Generation terdiri atas tiga tahap, yaitu indexing yang memecah dokumen sumber menjadi potongan kecil atau chunk lalu menyimpannya bersama metadata asal dokumen, retrieval yang mencari sejumlah chunk paling relevan terhadap pertanyaan pengguna, dan generation yang merangkai chunk terpilih bersama pertanyaan menjadi prompt untuk dikirimkan ke model bahasa.

Keberhasilan sistem berbasis Retrieval-Augmented Generation sangat ditentukan oleh kualitas tahap retrieval, karena konteks yang tidak relevan akan menghasilkan jawaban yang tidak relevan meskipun model bahasa yang digunakan berkualitas tinggi (Asmaidin & Santoso, 2026). Pada penelitian ini arsitektur tersebut diterapkan dengan basis pengetahuan berupa dokumen resmi Program Studi Sistem Informasi Universitas Gunadarma, di mana dokumen dipecah menjadi chunk dengan panjang tetap beserta bagian yang tumpang tindih antar chunk agar konteks pada batas potongan tidak hilang, dan setiap chunk membawa informasi dokumen asalnya sehingga jawaban dapat menyertakan rujukan sumber.

## 2.7 Vector Database dan Similarity Search

Vector database merupakan jenis penyimpanan data yang dirancang untuk menyimpan dan mencari data dalam bentuk vektor berdimensi tinggi. Dalam konteks Retrieval-Augmented Generation, vector database menyimpan representasi numerik dari setiap potongan dokumen yang dihasilkan oleh model embedding, yaitu model yang memetakan teks ke dalam ruang vektor sedemikian sehingga teks bermakna serupa memiliki posisi berdekatan. Pencarian dilakukan melalui similarity search, yaitu menghitung kedekatan antara vektor pertanyaan dengan vektor dokumen kemudian mengambil sejumlah vektor terdekat, di mana cosine similarity paling banyak digunakan pada data teks karena mengukur arah vektor dan tidak terpengaruh panjang dokumen. Pemanfaatan vector embeddings untuk membangun rekomendasi jalur belajar berbasis semantic search menunjukkan bahwa pencarian berbasis makna mampu menemukan dokumen relevan meskipun tidak terdapat kesamaan kata secara literal (Manik, 2026).

Penerapan penyimpanan vektor dapat dilakukan melalui pustaka khusus maupun melalui ekstensi pada basis data relasional. Penelitian ini menggunakan pendekatan kedua, yaitu ekstensi pgvector pada PostgreSQL, sehingga data vektor tersimpan bersama data relasional lainnya dalam satu basis data tanpa memerlukan sistem penyimpanan terpisah.

## 2.8 Sistem Informasi Akademik

Sistem informasi akademik merupakan sistem yang dirancang untuk mengelola dan menyajikan informasi terkait penyelenggaraan kegiatan akademik pada institusi pendidikan, meliputi kurikulum, jadwal perkuliahan, nilai, kalender akademik, prosedur administrasi, serta peraturan akademik. Penerapan sistem informasi akademik berbasis cloud mampu meningkatkan efisiensi administrasi karena data dapat diakses secara terpusat tanpa terikat lokasi maupun perangkat tertentu (Setyorini & Suliman, 2025).

Meskipun demikian, sistem informasi akademik konvensional unggul dalam mengelola data terstruktur seperti nilai dan jadwal, namun belum menyediakan cara efisien untuk mengakses informasi tidak terstruktur yang bersifat naratif seperti pedoman dan peraturan, yang umumnya masih disajikan dalam bentuk berkas dokumen dan harus dibaca sendiri oleh mahasiswa. Sistem yang dibangun pada penelitian ini tidak dimaksudkan menggantikan sistem informasi akademik yang telah ada, melainkan melengkapinya dengan antarmuka percakapan yang jawabannya bersumber dari dokumen resmi.

## 2.9 JavaScript

JavaScript merupakan bahasa pemrograman yang dirancang untuk menambahkan perilaku dinamis pada halaman web, seperti menanggapi klik pengguna, memvalidasi masukan formulir, dan memperbarui sebagian tampilan tanpa memuat ulang seluruh halaman. Bahasa ini dieksekusi langsung oleh mesin peramban sehingga tidak memerlukan proses kompilasi terpisah, dan sejak hadirnya lingkungan eksekusi Node.js, JavaScript juga dapat dijalankan di sisi server sehingga satu bahasa dapat digunakan pada frontend maupun backend. Pada perancangan front-end website yang menggunakan JavaScript bersama React, keterbacaan kode serta kejelasan alur data merupakan faktor penting dalam pengembangan antarmuka yang melibatkan banyak komponen (Naresvari & Susetyo, 2025).

JavaScript menganut pengetikan dinamis, yaitu tipe data suatu variabel ditentukan saat program berjalan dan bukan saat kode ditulis. Sifat tersebut mempercepat penulisan kode namun berpotensi menimbulkan kesalahan yang baru terdeteksi ketika aplikasi dijalankan, sehingga penelitian ini menggunakan TypeScript sebagai perluasan JavaScript sebagaimana diuraikan pada subbab berikutnya.

## 2.10 TypeScript

TypeScript merupakan bahasa pemrograman yang dikembangkan sebagai perluasan dari JavaScript dengan menambahkan sistem tipe statis, yaitu mekanisme yang mengharuskan setiap variabel, parameter, dan nilai kembalian fungsi memiliki tipe data yang jelas. Seluruh kode TypeScript dikompilasi menjadi JavaScript sebelum dijalankan sehingga tetap dapat dieksekusi oleh peramban maupun lingkungan server. Implementasi TypeScript bersama Next.js dan Tailwind CSS pada pengembangan aplikasi frontend sistem inventaris menunjukkan bahwa penggunaan tipe statis membantu mendeteksi kesalahan penulisan properti maupun ketidaksesuaian tipe data pada tahap penulisan kode, sebelum aplikasi dijalankan (Kesuma, Wijaya, & Putra, 2024).

Manfaat tersebut semakin terasa pada aplikasi yang banyak melakukan pertukaran data dengan basis data maupun layanan eksternal, karena bentuk data yang diterima dapat dideklarasikan sebagai tipe tersendiri sehingga kesalahan penamaan kolom atau kesalahan asumsi mengenai struktur data langsung ditandai oleh perkakas pengembangan. Pada penelitian ini TypeScript digunakan pada seluruh bagian sistem, baik pada komponen antarmuka maupun pada endpoint API, dengan struktur data untuk pengguna, dokumen, potongan dokumen, sesi percakapan, dan pesan percakapan dideklarasikan sebagai tipe tersendiri agar konsistensi data tetap terjaga.

## 2.11 React

React merupakan pustaka JavaScript yang digunakan untuk membangun antarmuka pengguna berbasis komponen, di mana setiap bagian tampilan dibungkus menjadi satu unit mandiri yang dapat digunakan kembali pada bagian lain aplikasi. Pendekatan berbasis komponen memudahkan pemeliharaan aplikasi karena perubahan pada satu komponen tidak memengaruhi komponen lain, sehingga pengembang dapat memperbarui satu bagian tampilan tanpa perlu menelusuri seluruh berkas program (Hakim, Carudin, & Umaidah, 2025). React juga menerapkan konsep virtual DOM, yaitu representasi tiruan dari struktur halaman di dalam memori, sehingga ketika terjadi perubahan data hanya bagian yang benar-benar berubah yang diperbarui pada halaman sesungguhnya.

Pada penelitian ini React digunakan untuk menyusun komponen antarmuka seperti gelembung percakapan, daftar riwayat sesi, panel dokumen, dan formulir masukan, yang masing-masing dikelola sebagai komponen terpisah sehingga dapat digunakan kembali pada beberapa halaman.

## 2.12 Next.js

Next.js merupakan kerangka kerja yang dibangun di atas React dan menambahkan sejumlah kemampuan yang tidak tersedia pada React murni, di antaranya perutean berbasis struktur berkas, kemampuan merender halaman di sisi server, serta penyediaan endpoint API di dalam satu proyek yang sama. Penerapan konsep server-side rendering pada Next.js menunjukkan bahwa perakitan halaman di sisi server mempercepat waktu tampil halaman pertama serta meningkatkan keterbacaan halaman oleh mesin pencari dibandingkan perakitan yang seluruhnya dilakukan di sisi peramban (Nugroho, Prihandani, & Mayasari, 2024).

Penelitian ini menggunakan Next.js dengan pola App Router karena pola tersebut memungkinkan penempatan antarmuka pengguna dan endpoint API dalam satu proyek tunggal, sehingga alur permintaan dari halaman percakapan menuju proses pencarian dokumen dan pemanggilan model bahasa dapat dikelola tanpa memisahkan aplikasi menjadi dua layanan yang berbeda. Kemampuan merender di sisi server juga dimanfaatkan untuk memastikan pemeriksaan sesi pengguna dilakukan sebelum halaman dikirimkan ke peramban.

## 2.13 Tailwind CSS

Tailwind CSS merupakan kerangka kerja Cascading Style Sheets yang menerapkan pendekatan utility-first, yaitu menyediakan sejumlah besar kelas kecil dengan fungsi tunggal seperti pengaturan jarak, ukuran huruf, warna, dan tata letak, kemudian kelas-kelas tersebut dirangkai langsung pada elemen HTML untuk membentuk tampilan yang diinginkan. Pendekatan tersebut menghilangkan kebutuhan berpindah antara berkas HTML dan berkas CSS selama proses penataan tampilan sehingga pengembangan menjadi lebih ringkas, sekaligus menghasilkan tampilan yang konsisten karena seluruh nilai jarak, ukuran, dan warna diambil dari satu himpunan nilai yang ditetapkan pada berkas konfigurasi (Azhariyah & Mukhlis, 2024).

Penelitian ini menggunakan Tailwind CSS untuk menerapkan identitas visual Universitas Gunadarma pada antarmuka sistem, yaitu kombinasi warna ungu sebagai warna utama dengan latar putih, di mana nilai warna, radius sudut, dan bayangan didefinisikan pada berkas konfigurasi agar konsistensi tampilan terjaga di seluruh halaman.

## 2.14 PostgreSQL dan Supabase

PostgreSQL merupakan sistem manajemen basis data relasional bersifat sumber terbuka yang mendukung penyimpanan data terstruktur melalui tabel dengan relasi antar tabel, sekaligus mendukung tipe data lanjutan seperti JSON dan tipe data yang ditambahkan melalui mekanisme ekstensi. Pemisahan objek basis data ke dalam skema yang terpisah memberikan pengendalian hak akses yang lebih baik dibandingkan penempatan seluruh objek pada satu skema tunggal (Thaariq, Hamzah, & Raharjo, 2024). Kemampuan PostgreSQL untuk diperluas melalui ekstensi menjadi pertimbangan penting pada penelitian ini, karena kemampuan penyimpanan dan pencarian data vektor dapat ditambahkan melalui ekstensi pgvector tanpa memerlukan sistem penyimpanan terpisah.

Supabase merupakan platform Backend-as-a-Service yang dibangun di atas PostgreSQL dan menyediakan basis data terkelola, antarmuka REST API yang dihasilkan otomatis dari struktur tabel, mekanisme autentikasi, penyimpanan berkas, serta pengendalian akses pada tingkat baris melalui Row-Level Security. Pembatasan akses yang ditegakkan langsung di tingkat basis data lebih aman dibandingkan pembatasan yang hanya diterapkan pada kode aplikasi, karena aturan tersebut tetap berlaku meskipun permintaan datang melalui jalur lain (Putra, Dharma, & Permana, 2026). Berdasarkan pertimbangan tersebut, penelitian ini menggunakan Supabase sebagai layanan basis data dan backend, dengan pemanfaatan ekstensi pgvector untuk penyimpanan representasi vektor potongan dokumen serta Row-Level Security untuk membatasi akses data percakapan hanya kepada pemiliknya.

## 2.15 Application Programming Interface

Application Programming Interface merupakan antarmuka yang memungkinkan dua perangkat lunak saling bertukar data melalui serangkaian aturan yang telah ditetapkan, tanpa masing-masing pihak perlu mengetahui rincian implementasi internal pihak lainnya. Arsitektur yang paling banyak digunakan pada pengembangan sistem berbasis web adalah Representational State Transfer atau REST, yang bekerja di atas protokol HTTP dengan memetakan operasi terhadap data ke dalam metode HTTP seperti GET untuk pengambilan data, POST untuk penambahan data, PUT untuk pemutakhiran data, dan DELETE untuk penghapusan data. Keunggulan arsitektur REST terletak pada sifatnya yang stateless, yaitu setiap permintaan memuat seluruh informasi yang diperlukan sehingga server tidak perlu menyimpan status permintaan sebelumnya (Palasara, Alwiyudin, Nurchasanah, & Maylano, 2025).

Pertukaran data pada REST API umumnya menggunakan format JavaScript Object Notation karena format tersebut ringkas, mudah dibaca manusia, serta dapat diproses secara langsung oleh JavaScript maupun TypeScript. Pada penelitian ini API digunakan dalam dua peran, yaitu sebagai antarmuka internal sistem melalui Route Handler pada Next.js untuk menangani autentikasi, pengelolaan dokumen, pencarian potongan dokumen, dan pemrosesan percakapan, serta sebagai jalur pemanggilan model bahasa melalui antarmuka yang kompatibel dengan format OpenAI sehingga model dapat diganti tanpa mengubah arsitektur sistem.

## 2.16 Unified Modeling Language

Unified Modeling Language atau UML merupakan bahasa pemodelan visual standar yang digunakan untuk menggambarkan, merancang, dan mendokumentasikan rancangan sistem perangkat lunak berorientasi objek. UML tidak berisi kode program, melainkan berisi diagram yang menjelaskan siapa saja yang berinteraksi dengan sistem, apa saja yang dapat dilakukan, bagaimana alur prosesnya, serta bagaimana struktur data di dalamnya. Penggunaan UML pada perancangan sistem informasi berbasis web melalui pembuatan use case diagram, activity diagram, class diagram, dan sequence diagram terbukti efektif membantu pengembang maupun pemangku kepentingan memahami struktur serta alur kerja sistem sebelum tahap implementasi dimulai (Utami Dewi & Voutama, 2024).

Dari beberapa jenis diagram tersebut, penelitian ini menggunakan use case diagram sebagai diagram perancangan utama karena diagram tersebut memetakan aktor beserta fungsi yang tersedia bagi masing-masing aktor, sehingga sesuai dengan sistem yang memiliki dua peran pengguna dengan hak akses berbeda. Struktur tabel basis data tidak digambarkan melalui class diagram karena sistem tidak dibangun dengan pendekatan berorientasi objek, melainkan diuraikan langsung dalam bentuk rancangan tabel beserta tipe data dan relasinya.

## 2.17 Struktur Navigasi

Struktur navigasi merupakan rancangan keterhubungan antar halaman pada suatu aplikasi atau website yang menentukan bagaimana pengguna berpindah dari satu halaman ke halaman lainnya. Terdapat empat bentuk struktur navigasi yang umum digunakan, yaitu struktur linear di mana halaman diurutkan secara berurutan satu arah, struktur hierarki di mana terdapat halaman utama yang bercabang ke halaman turunan, struktur non-linear di mana setiap halaman dapat diakses dari halaman mana pun, serta struktur campuran yang menggabungkan ketiga bentuk sebelumnya. Perancangan arsitektur informasi website menunjukkan bahwa penataan keterhubungan antar halaman yang sesuai dengan kebutuhan pengguna mendukung penyampaian informasi secara lebih efektif (Budikarti, Rizal, & Yanto, 2023).

Sistem yang dibangun pada penelitian ini menggunakan struktur navigasi hierarki, yaitu halaman masuk berperan sebagai halaman induk yang wajib dilewati sebelum halaman lain dapat dicapai, kemudian halaman percakapan, riwayat percakapan, basis pengetahuan, dan panel administrasi berada pada tingkat di bawahnya. Struktur ini dipilih karena akses terhadap halaman layanan bergantung pada status autentikasi dan peran pengguna, sehingga panel administrasi hanya dapat dicapai oleh pengguna berperan administrator.

## 2.18 Hosting

Hosting merupakan layanan penyediaan ruang penyimpanan dan sumber daya komputasi pada server yang terhubung ke internet agar suatu website atau aplikasi dapat diakses oleh pengguna secara daring. Model hosting berkembang dari penyewaan server fisik menjadi layanan berbasis cloud, di mana penyedia layanan mengelola infrastruktur server sedangkan pengembang hanya mengunggah kode aplikasinya. Salah satu model terkini adalah serverless, yaitu model di mana kode aplikasi dijalankan sebagai fungsi yang aktif hanya ketika ada permintaan masuk sehingga pengembang tidak perlu mengelola maupun mengatur skala server. Penerapan model tanpa server menggunakan platform Vercel untuk aplikasi web menunjukkan bahwa proses penerapan aplikasi dapat dilakukan langsung dari repositori kode tanpa konfigurasi server manual (Sinlae, Nurcholis, Dafianto, & Setya Maulana, 2024).

Penelitian ini menggunakan layanan hosting berbasis serverless dengan mekanisme penerapan otomatis dari repositori kode, sehingga setiap perubahan kode yang disimpan ke repositori langsung diterapkan ke lingkungan produksi, sedangkan basis data ditempatkan pada layanan terkelola yang terpisah dari lapisan aplikasi.

## 2.19 Metode Pengembangan Sistem

Metode pengembangan sistem yang digunakan dalam penelitian ini adalah waterfall, yaitu model pengembangan perangkat lunak yang menjalankan tahapan secara berurutan mulai dari analisis kebutuhan, perancangan, implementasi, pengujian, hingga pemeliharaan. Model ini sesuai untuk sistem dengan kebutuhan yang telah teridentifikasi jelas sejak awal, karena setiap tahapan menghasilkan dokumen keluaran yang menjadi masukan bagi tahapan berikutnya sehingga alur pengembangan terdokumentasi dengan baik (Tulkhoiriyah, Kurniawan, & Darmanto, 2024).

Model waterfall dipilih pada penelitian ini karena kebutuhan sistem telah dirumuskan sejak tahap awal berdasarkan identifikasi permasalahan dan lingkup penelitian bersifat tetap sehingga tidak memerlukan iterasi kebutuhan sebagaimana pada model pengembangan inkremental. Pada tahap pemeliharaan, kegiatan yang paling utama adalah pemutakhiran basis pengetahuan, karena keakuratan jawaban sistem bergantung pada kemutakhiran dokumen sumber.

## 2.20 Pengujian Sistem

Pengujian sistem dilakukan untuk memastikan bahwa perangkat lunak yang dibangun berfungsi sesuai kebutuhan yang telah ditetapkan sekaligus dapat diterima oleh pengguna yang akan memanfaatkannya. Penelitian ini menggunakan dua metode pengujian yang saling melengkapi, yaitu black box testing untuk memverifikasi kebenaran fungsional sistem dan User Acceptance Testing untuk mengukur tingkat penerimaan pengguna terhadap sistem yang telah dibangun.

### 2.20.1 Black Box Testing

Black box testing merupakan metode pengujian yang berfokus pada kesesuaian antara masukan dan luaran suatu fungsi tanpa menelaah struktur kode program di dalamnya, sehingga pengujian dilakukan dari perspektif pengguna akhir melalui penyusunan kasus uji berdasarkan skenario penggunaan (Minarni & Sigit, 2023). Setiap kasus uji memuat skenario yang dijalankan, masukan yang diberikan, hasil yang diharapkan, hasil yang benar-benar diperoleh, serta kesimpulan berupa sesuai atau tidak sesuai, sehingga seluruh fungsi dapat ditelusuri status pengujiannya.

Pengujian black box pada penelitian ini mencakup fungsi autentikasi pengguna, pengelolaan sesi percakapan, pencarian potongan dokumen, pengelolaan dokumen pada panel administrasi, serta tampilan antarmuka pada berbagai ukuran layar. Selain pengujian fungsional, dilakukan pula evaluasi kualitas jawaban yang dihasilkan sistem terhadap sejumlah pertanyaan sampel untuk menilai relevansi, akurasi, kelengkapan, dan kejelasan jawaban berdasarkan dokumen sumber yang digunakan sebagai konteks.

### 2.20.2 User Acceptance Testing

User Acceptance Testing atau UAT merupakan pengujian yang dilakukan secara langsung oleh pengguna untuk memperoleh bukti bahwa sistem telah berjalan sesuai kebutuhan dan layak digunakan (Aliyah, Hartono, & Muin, 2025). Berbeda dengan black box testing yang hanya menilai benar atau salahnya suatu fungsi, User Acceptance Testing menilai persepsi pengguna terhadap sistem sehingga hasilnya berupa tingkat penerimaan yang terukur, bukan sekadar status sesuai atau tidak sesuai.

Pengumpulan data pada User Acceptance Testing dilakukan melalui kuesioner yang jawabannya diukur menggunakan skala Likert lima tingkat, yaitu skala pengukuran yang memberikan bobot angka pada setiap pilihan jawaban sehingga persepsi pengguna dapat diolah secara kuantitatif (Putri, Afriansyah, & Prayesy, 2025). Bobot penilaian yang digunakan disajikan pada Tabel 2.2.

**Tabel 2.2 Bobot Penilaian Skala Likert**

| Bobot | Keterangan |
|-------|------------|
| 5 | Sangat Setuju (SS) |
| 4 | Setuju (S) |
| 3 | Cukup Setuju (CS) |
| 2 | Kurang Setuju (KS) |
| 1 | Tidak Setuju (TS) |

Setiap jawaban responden dikalikan dengan bobotnya kemudian dijumlahkan untuk memperoleh total skor tiap butir pernyataan. Total skor tersebut dihitung nilai rata-ratanya menggunakan rumus (2.1), lalu diubah menjadi persentase kelayakan menggunakan rumus (2.2) (Aliyah et al., 2025; Putri et al., 2025).

$$
\text{Nilai rata-rata} = \frac{\text{total bobot penilaian}}{\text{total responden}} \tag{2.1}
$$

$$
\text{Persentase} = \frac{\text{nilai rata-rata}}{\text{bobot maksimum}} \times 100\% \tag{2.2}
$$

Keterangan:

- total bobot penilaian adalah jumlah hasil perkalian antara banyaknya responden pada tiap pilihan jawaban dengan bobot pilihan jawaban tersebut;
- total responden adalah banyaknya responden yang mengisi kuesioner;
- bobot maksimum adalah bobot tertinggi pada skala yang digunakan, yaitu 5.

Persentase yang diperoleh selanjutnya dikategorikan berdasarkan kriteria interpretasi skor pada Tabel 2.3 untuk menentukan tingkat penerimaan sistem.

**Tabel 2.3 Kriteria Interpretasi Skor User Acceptance Testing**

| Persentase | Keterangan |
|------------|------------|
| 0% – 20% | Sangat Kurang Baik |
| 21% – 40% | Kurang Baik |
| 41% – 60% | Cukup Baik |
| 61% – 80% | Baik |
| 81% – 100% | Sangat Baik |

Sebagai ilustrasi penerapan rumus tersebut, apabila suatu butir pernyataan memperoleh total bobot penilaian sebesar 138 dari 31 responden, maka nilai rata-ratanya adalah 138 dibagi 31 sama dengan 4,45 dan persentasenya adalah 4,45 dibagi 5 dikalikan 100% sama dengan 89%, sehingga butir tersebut termasuk kategori sangat baik. Perhitungan yang sama dilakukan pada seluruh butir, kemudian dirata-ratakan per aspek pengujian untuk memperoleh nilai penerimaan tiap aspek.

Aspek yang diukur pada User Acceptance Testing dalam penelitian ini meliputi kemudahan penggunaan, fungsionalitas sistem, kinerja sistem, serta kepuasan pengguna terhadap kualitas jawaban yang dihasilkan. Responden yang dilibatkan adalah mahasiswa Program Studi Sistem Informasi Universitas Gunadarma sebagai pengguna utama sistem, karena penilaian yang diberikan pengguna aktif mencerminkan pengalaman aktual dalam mengoperasikan sistem (Putri et al., 2025).
