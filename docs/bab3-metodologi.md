# BAB III
# METODOLOGI PENELITIAN

## 3.1 Gambaran Umum

Universitas Gunadarma merupakan salah satu perguruan tinggi swasta di Indonesia yang menaungi berbagai jenjang pendidikan mulai dari Diploma, Sarjana, hingga Pascasarjana. Dalam menjalankan layanan akademik dan kemahasiswaan, Universitas Gunadarma memiliki beberapa unit dan sistem informasi yang saling terpisah, di antaranya Biro Administrasi Akademik dan Kemahasiswaan (BAAK) yang menangani administrasi akademik seperti Kartu Rencana Studi, Kartu Hasil Studi, cuti akademik, dan peraturan akademik; StudentSite sebagai portal layanan mandiri mahasiswa; Lembaga Sertifikasi Profesi yang menangani sertifikasi kompetensi; VClass sebagai sistem perkuliahan daring; serta unit perpustakaan dan kemahasiswaan lainnya. Pemisahan tersebut menyebabkan mahasiswa perlu menelusuri beberapa portal yang berbeda untuk memperoleh satu informasi yang utuh.

Sistem yang dibangun pada penelitian ini diberi nama Gunadarma AI, yaitu asisten akademik berbasis web yang memanfaatkan metode Retrieval-Augmented Generation untuk menjawab pertanyaan mahasiswa secara otomatis berdasarkan dokumen resmi kampus. Sistem ini memiliki dua jenis pengguna, yaitu mahasiswa yang berinteraksi melalui antarmuka percakapan untuk mengajukan pertanyaan seputar informasi akademik, dan administrator yang bertugas mengelola dokumen serta basis pengetahuan sistem melalui panel administrasi. Setiap jawaban yang dihasilkan sistem disertai referensi sumber dokumen agar dapat ditelusuri keabsahannya, sehingga mahasiswa memperoleh informasi yang konsisten dan dapat dipertanggungjawabkan tanpa harus mencari secara manual pada berbagai portal yang berbeda.

## 3.2 Bahan Penelitian

Bahan penelitian yang digunakan berupa dokumen resmi Universitas Gunadarma yang dikumpulkan dari beberapa unit dan sistem informasi, yaitu sebagai berikut.

1. Dokumen dari Biro Administrasi Akademik dan Kemahasiswaan, meliputi buku pedoman akademik, panduan penyusunan skripsi dan penulisan ilmiah, kalender akademik, serta peraturan akademik.
2. Dokumen dari StudentSite, meliputi panduan penggunaan layanan mandiri mahasiswa.
3. Dokumen dari Lembaga Sertifikasi Profesi, meliputi panduan sertifikasi kompetensi.
4. Dokumen dari VClass, meliputi panduan perkuliahan daring.
5. Dokumen dari perpustakaan dan unit kemahasiswaan lain, meliputi panduan layanan dan prosedur terkait.

Seluruh dokumen tersebut merupakan dokumen publik yang diterbitkan oleh unit resmi kampus, sehingga isinya dapat dipertanggungjawabkan sebagai sumber jawaban sistem. Dokumen dikumpulkan dalam bentuk berkas teks maupun Portable Document Format, kemudian diberi kategori sesuai unit penerbitnya agar dapat ditelusuri kembali pada saat proses pencarian dilakukan.

Selain dokumen resmi tersebut, penelitian ini juga menggunakan kumpulan pertanyaan uji yang disusun berdasarkan pertanyaan yang umum diajukan oleh mahasiswa. Kumpulan pertanyaan uji tersebut digunakan sebagai dasar pengujian kualitas jawaban sistem pada tahap evaluasi, sehingga penilaian tidak dilakukan berdasarkan pertanyaan yang dibuat secara acak, melainkan berdasarkan kebutuhan informasi yang benar-benar ditanyakan mahasiswa.

## 3.3 Peralatan Penelitian

Peralatan penelitian mencakup perangkat keras dan perangkat lunak yang digunakan selama proses pembangunan sistem.

### 3.3.1 Perangkat Keras

Spesifikasi perangkat keras yang digunakan dalam pembangunan sistem disajikan pada Tabel 3.1.

**Tabel 3.1 Spesifikasi Perangkat Keras**

| Komponen | Spesifikasi |
|----------|-------------|
| Prosesor | 12th Gen Intel(R) Core(TM) i5-12450H 2.00 GHz |
| Memori | 16,0 GB |
| Tipe sistem | 64-bit operating system, x64-based processor |

### 3.3.2 Perangkat Lunak

Perangkat lunak yang digunakan dalam pembangunan sistem disajikan pada Tabel 3.2.

**Tabel 3.2 Perangkat Lunak yang Digunakan**

| Perangkat Lunak | Fungsi |
|-----------------|--------|
| Windows 11 | Sistem operasi utama pada lingkungan pengembangan. |
| Visual Studio Code | Editor kode yang digunakan untuk menulis dan menelusuri berkas program. |
| Node.js | Lingkungan eksekusi JavaScript di luar peramban yang digunakan untuk menjalankan proses pengembangan dan pembangunan aplikasi. |
| Next.js dan React | Kerangka kerja antarmuka pengguna sekaligus penyedia rute Application Programming Interface pada sisi server (Hakim et al., 2025; Nugroho et al., 2024). |
| TypeScript | Bahasa pemrograman yang digunakan pada seluruh berkas program, baik pada sisi antarmuka maupun sisi server (Kesuma et al., 2024). |
| Tailwind CSS | Kerangka kerja penataan gaya antarmuka berbasis kelas utilitas (Azhariyah & Mukhlis, 2024). |
| Supabase | Layanan basis data PostgreSQL beserta ekstensi pgvector yang digunakan untuk menyimpan data pengguna, dokumen, potongan dokumen, vektor embedding, dan riwayat percakapan (Putra et al., 2026). |
| Large Language Model API | Layanan model bahasa yang digunakan untuk menghasilkan representasi embedding teks serta menyusun jawaban akhir berdasarkan konteks yang diperoleh. |
| Git dan GitHub | Sistem pengelolaan versi kode program dan penyimpanan repositori. |
| Vercel | Layanan hosting yang digunakan untuk menerapkan aplikasi agar dapat diakses melalui internet (Sinlae et al., 2024). |
| Peramban web | Peramban berbasis Chromium yang digunakan untuk menguji tampilan dan fungsionalitas sistem. |

Perangkat lunak pada Tabel 3.2 dipilih karena seluruhnya dapat digunakan tanpa biaya lisensi pada tingkat penggunaan penelitian, serta saling terintegrasi dalam satu ekosistem JavaScript sehingga tidak memerlukan penerjemahan data antar bahasa pemrograman yang berbeda.

## 3.4 Tahapan Penelitian

Penelitian ini merupakan penelitian pengembangan sistem yang menggunakan model pengembangan perangkat lunak waterfall, yaitu model yang menjalankan tahapan secara berurutan sehingga keluaran setiap tahapan menjadi masukan bagi tahapan berikutnya (Tulkhoiriyah et al., 2024). Model waterfall dipilih karena kebutuhan sistem telah dirumuskan sejak awal berdasarkan identifikasi permasalahan pada Bab I, sehingga lingkup pengembangan bersifat tetap dan tidak memerlukan iterasi kebutuhan sebagaimana pada model pengembangan inkremental. Alur tahapan penelitian ditunjukkan pada Gambar 3.1.

**Gambar 3.1 Alur Tahapan Penelitian**

Tahapan penelitian yang dilakukan diuraikan sebagai berikut.

1. **Studi literatur.** Tahap ini dilakukan dengan menelaah penelitian terdahulu mengenai chatbot layanan akademik dan penerapan Retrieval-Augmented Generation, serta teori pendukung yang digunakan pada Bab II, sehingga posisi penelitian ini terhadap penelitian sebelumnya dapat ditetapkan.
2. **Pengumpulan bahan penelitian.** Tahap ini dilakukan dengan menghimpun dokumen resmi kampus sebagaimana diuraikan pada subbab 3.2, kemudian menyusun kumpulan pertanyaan uji yang akan digunakan pada tahap evaluasi.
3. **Analisis kebutuhan.** Tahap ini menghasilkan daftar kebutuhan fungsional dan kebutuhan non-fungsional sistem, yang diuraikan pada subbab 3.5.
4. **Perancangan sistem.** Tahap ini menghasilkan rancangan arsitektur, rancangan alur pemrosesan dokumen, rancangan proses retrieval dan generation, diagram use case, struktur navigasi, rancangan basis data, serta rancangan antarmuka, yang diuraikan pada subbab 3.6.
5. **Implementasi.** Tahap ini merupakan penerjemahan rancangan menjadi kode program yang dapat dijalankan, meliputi antarmuka pengguna, rute Application Programming Interface, skema basis data, serta alur Retrieval-Augmented Generation, yang diuraikan pada subbab 3.7.
6. **Pengujian dan evaluasi.** Tahap ini terdiri atas pengujian black box untuk memverifikasi kebenaran fungsional, evaluasi kualitas jawaban terhadap kumpulan pertanyaan uji, serta User Acceptance Testing untuk mengukur tingkat penerimaan pengguna, yang diuraikan pada subbab 3.8.
7. **Penarikan kesimpulan.** Tahap ini merupakan penafsiran hasil pengujian dan evaluasi untuk menjawab rumusan masalah, yang diuraikan pada subbab 3.9.

## 3.5 Analisis Kebutuhan Sistem

Pada tahap ini dilakukan analisis terhadap sistem Gunadarma AI untuk mengetahui kebutuhan serta spesifikasi yang diperlukan dalam proses pengembangan. Analisis ini menjadi langkah penting agar sistem yang dibangun dapat berjalan sesuai tujuan dan memenuhi kebutuhan pihak yang terlibat, yaitu mahasiswa sebagai pengguna layanan tanya jawab dan administrator sebagai pengelola basis pengetahuan. Tahapan ini dilakukan dengan cara mempelajari serta mencari implementasi yang mendukung pengembangan sistem, khususnya yang berkaitan dengan Next.js, React, TypeScript, Tailwind CSS, Supabase beserta ekstensi pgvector, dan Large Language Model API. Teknologi tersebut dipilih karena dapat saling melengkapi dalam membangun sistem berbasis web yang interaktif serta terintegrasi dengan basis data vektor, sehingga proses penyimpanan dokumen, pencarian potongan dokumen yang relevan, dan penyusunan jawaban dapat berjalan dalam satu ekosistem yang sama. Metode pengembangan yang digunakan adalah metode waterfall sebagaimana diuraikan pada subbab 3.4, sehingga analisis kebutuhan ini menjadi pondasi utama sebelum memasuki tahap perancangan.

Dalam proses analisis, kebutuhan sistem dibagi menjadi dua kategori utama, yaitu analisis kebutuhan fungsional yang menjelaskan apa yang harus dapat dilakukan sistem, dan analisis kebutuhan non-fungsional yang menjelaskan kualitas yang harus dipenuhi sistem.

### 3.5.1 Kebutuhan Fungsional

Kebutuhan fungsional sistem disajikan pada Tabel 3.3.

**Tabel 3.3 Kebutuhan Fungsional Sistem**

| Kode | Kebutuhan Fungsional | Pengguna |
|------|----------------------|----------|
| KF-01 | Sistem menyediakan proses masuk menggunakan Nomor Pokok Mahasiswa dan kata sandi. | Mahasiswa, Administrator |
| KF-02 | Sistem menyimpan sesi autentikasi dan membatasi akses halaman sesuai peran pengguna. | Mahasiswa, Administrator |
| KF-03 | Sistem menyediakan proses keluar untuk mengakhiri sesi. | Mahasiswa, Administrator |
| KF-04 | Sistem menerima pertanyaan dalam bahasa alami melalui antarmuka percakapan. | Mahasiswa |
| KF-05 | Sistem menghasilkan jawaban berdasarkan potongan dokumen resmi yang paling relevan dengan pertanyaan. | Mahasiswa |
| KF-06 | Sistem menampilkan referensi sumber dokumen pada setiap jawaban yang dihasilkan. | Mahasiswa |
| KF-07 | Sistem menyimpan dan menampilkan riwayat percakapan pengguna. | Mahasiswa |
| KF-08 | Sistem menyediakan halaman basis pengetahuan yang dapat dicari dan difilter berdasarkan kategori dokumen. | Mahasiswa |
| KF-09 | Sistem menyediakan penambahan, pengubahan, dan penghapusan dokumen pada basis pengetahuan. | Administrator |
| KF-10 | Sistem memecah dokumen menjadi potongan teks dan menyimpan vektor embedding-nya secara otomatis pada saat dokumen ditambahkan. | Administrator |
| KF-11 | Sistem menampilkan data pengguna terdaftar. | Administrator |
| KF-12 | Sistem mencatat aktivitas pertanyaan pengguna dan menampilkannya sebagai data statistik penggunaan. | Administrator |

### 3.5.2 Kebutuhan Non-Fungsional

Kebutuhan non-fungsional sistem disajikan pada Tabel 3.4.

**Tabel 3.4 Kebutuhan Non-Fungsional Sistem**

| Kode | Kebutuhan Non-Fungsional |
|------|--------------------------|
| KNF-01 | Sistem dapat diakses melalui peramban pada komputer maupun telepon pintar tanpa proses pemasangan aplikasi. |
| KNF-02 | Kata sandi pengguna disimpan dalam bentuk hasil fungsi hash, tidak dalam bentuk teks asli. |
| KNF-03 | Halaman yang memerlukan autentikasi tidak dapat diakses tanpa sesi yang sah. |
| KNF-04 | Jawaban sistem hanya bersumber dari dokumen yang tersimpan pada basis pengetahuan, dan sistem menyatakan ketidaktersediaan informasi apabila konteks yang relevan tidak ditemukan. |
| KNF-05 | Antarmuka sistem menggunakan bahasa Indonesia dan tata letak yang menyesuaikan ukuran layar perangkat. |
| KNF-06 | Pembaruan dokumen oleh administrator tidak menghentikan layanan tanya jawab yang sedang digunakan mahasiswa. |
## 3.6 Perancangan Sistem

Perancangan sistem terdiri atas perancangan arsitektur, perancangan alur pemrosesan dokumen, perancangan proses retrieval, perancangan proses generation, perancangan diagram use case, perancangan struktur navigasi, perancangan basis data, serta perancangan antarmuka pengguna.

### 3.6.1 Perancangan Arsitektur Sistem

Arsitektur sistem Gunadarma AI dirancang dalam dua alur kerja utama yang saling terhubung melalui satu basis data vektor yang sama, yaitu alur pemrosesan dokumen atau indexing pipeline yang dijalankan oleh administrator, dan alur tanya jawab atau query pipeline yang dijalankan oleh mahasiswa. Kedua alur dirancang agar dapat berjalan secara independen, sehingga administrator dapat memperbarui basis pengetahuan kapan saja tanpa mengganggu layanan tanya jawab yang sedang digunakan mahasiswa, karena keduanya hanya terhubung melalui tabel penyimpanan vektor pada basis data. Gambaran menyeluruh arsitektur sistem ditunjukkan pada Gambar 3.2.

**Gambar 3.2 Arsitektur Sistem Gunadarma AI**

Secara struktural, arsitektur sistem terbagi menjadi lima lapisan yang saling berinteraksi sebagaimana dirangkum pada Tabel 3.5.

**Tabel 3.5 Lapisan Arsitektur Sistem**

| Lapisan | Komponen | Fungsi |
|---------|----------|--------|
| Presentation Layer | Next.js, React, Tailwind CSS | Menyediakan antarmuka pengguna, meliputi halaman masuk, antarmuka percakapan, riwayat percakapan, halaman basis pengetahuan, dan panel administrasi dokumen. |
| Application Layer | Next.js Route Handlers, middleware autentikasi | Menangani autentikasi dan otorisasi, menerima permintaan dari antarmuka, mengorkestrasi alur Retrieval-Augmented Generation dengan memanggil lapisan retrieval dan generation secara berurutan, serta mengembalikan hasil ke antarmuka. |
| Retrieval Layer | Model embedding, Supabase pgvector | Mengonversi pertanyaan mahasiswa menjadi vektor embedding, melakukan pencarian kemiripan vektor pada basis data, dan mengembalikan sejumlah k potongan dokumen yang paling relevan. |
| Generation Layer | Large Language Model API | Menyusun prompt dari hasil retrieval dan pertanyaan pengguna, mengirimkan prompt ke model bahasa, kemudian menghasilkan jawaban akhir beserta referensi sumber dokumen. |
| Data Layer | Supabase, PostgreSQL, ekstensi pgvector | Menyimpan seluruh data persisten sistem, meliputi data pengguna, metadata dokumen, potongan teks beserta vektor embedding-nya, kategori dokumen, riwayat percakapan, dan catatan aktivitas pertanyaan. |

Alur kerja pada masing-masing pipeline dijelaskan sebagai berikut.

1. **Alur indexing pipeline.** Alur ini dijalankan setiap kali administrator menambah, mengubah, atau menghapus dokumen pada basis pengetahuan. Proses dimulai ketika administrator mengunggah berkas dokumen resmi beserta kategorinya melalui halaman manajemen dokumen. Berkas tersebut diterima oleh Application Layer yang kemudian melakukan ekstraksi teks sesuai format berkas yang digunakan. Teks hasil ekstraksi tidak langsung disimpan, melainkan dipecah terlebih dahulu menjadi beberapa potongan melalui proses chunking dengan ukuran dan overlap tertentu, sehingga setiap potongan tetap memuat konteks yang memadai tanpa melampaui batas token model embedding. Setiap potongan selanjutnya dikonversi menjadi vektor numerik melalui proses embedding. Sebagai tahap akhir, vektor embedding beserta metadata berupa identitas dokumen, kategori, dan nomor urut potongan disimpan pada tabel basis data yang telah diaktifkan ekstensi pgvector-nya, sehingga siap digunakan pada proses retrieval.
2. **Alur query pipeline.** Alur ini dijalankan setiap kali mahasiswa mengajukan pertanyaan melalui antarmuka percakapan. Pertanyaan dikirimkan ke Application Layer melalui pemanggilan Application Programming Interface, kemudian dikonversi menjadi vektor embedding menggunakan model embedding yang sama dengan yang digunakan pada indexing pipeline, agar representasi vektor pertanyaan dan dokumen berada pada ruang vektor yang sama sehingga dapat dibandingkan kemiripannya. Berdasarkan vektor pertanyaan tersebut, sistem melakukan pencarian kemiripan vektor terhadap seluruh embedding yang tersimpan untuk mengambil sejumlah k potongan dokumen dengan skor kemiripan tertinggi. Potongan hasil pencarian disusun menjadi konteks tambahan yang digabungkan dengan pertanyaan mahasiswa melalui proses prompt augmentation, sehingga membentuk prompt akhir yang dikirimkan ke model bahasa. Model bahasa menghasilkan jawaban berdasarkan konteks yang diberikan, kemudian jawaban beserta referensi sumber dokumen dikembalikan ke Application Layer, disimpan pada tabel riwayat percakapan, dan ditampilkan kepada mahasiswa.

Dengan rancangan arsitektur tersebut, sistem memastikan bahwa setiap jawaban yang dihasilkan selalu berpedoman pada dokumen resmi yang tersimpan pada basis pengetahuan, sekaligus menjaga agar pembaruan dokumen oleh administrator tidak mempengaruhi layanan tanya jawab yang sedang berjalan bagi mahasiswa.

### 3.6.2 Perancangan Alur Pemrosesan Dokumen

Pemrosesan dokumen dirancang melalui lima tahapan berurutan, yaitu unggah dokumen, ekstraksi teks, chunking, embedding, dan penyimpanan, sebagaimana ditunjukkan pada Gambar 3.3.

**Gambar 3.3 Alur Pemrosesan Dokumen**

Tahap unggah dokumen dilakukan oleh administrator dengan mengunggah berkas dokumen resmi beserta kategorinya melalui halaman manajemen dokumen. Berkas yang diunggah kemudian melalui tahap ekstraksi teks, yaitu pengambilan teks dari berkas agar dapat diolah lebih lanjut. Teks hasil ekstraksi selanjutnya masuk ke tahap chunking, kemudian setiap potongan yang dihasilkan melalui tahap embedding. Sebagai tahap akhir dilakukan penyimpanan vektor embedding beserta metadata pada basis data, sehingga potongan dokumen dapat ditelusuri kembali pada saat proses retrieval dilakukan.

**1. Tahap Chunking**

Chunking merupakan tahap pemecahan teks dokumen yang berukuran panjang menjadi potongan teks yang lebih kecil sebelum masing-masing potongan diproses pada tahap embedding. Tahap ini dirancang secara khusus karena dua alasan. Pertama, model embedding memiliki batas jumlah token yang dapat diproses dalam satu kali pemanggilan, sehingga dokumen panjang seperti buku pedoman akademik atau panduan sertifikasi tidak dapat langsung diubah menjadi satu representasi vektor tunggal. Kedua, potongan teks yang lebih kecil dan lebih spesifik memungkinkan proses retrieval menghasilkan konteks yang lebih relevan terhadap pertanyaan mahasiswa dibandingkan apabila satu dokumen utuh diperlakukan sebagai satu kesatuan, yang berisiko memuat terlalu banyak informasi yang tidak berhubungan dengan pertanyaan yang diajukan.

Strategi chunking yang dirancang pada penelitian ini menggunakan pendekatan pemecahan berbasis ukuran tetap dengan overlap. Parameter chunking yang digunakan disajikan pada Tabel 3.6.

**Tabel 3.6 Parameter Chunking**

| Parameter | Nilai | Keterangan |
|-----------|-------|------------|
| Ukuran potongan | 500 kata | Jumlah maksimum kata pada setiap potongan teks. |
| Overlap | 50 kata | Jumlah kata pada akhir suatu potongan yang diulang pada awal potongan berikutnya. |
| Metadata | identitas dokumen, kategori dokumen, nomor urut potongan | Data pendamping yang disimpan bersama setiap potongan. |

Penggunaan overlap sebesar 50 kata bertujuan menjaga kesinambungan makna pada batas antar potongan, karena kalimat yang terputus tepat pada batas pemecahan tetap muncul secara utuh pada salah satu potongan sehingga konteksnya tidak hilang. Selain ukuran dan overlap, perancangan chunking juga mempertimbangkan metadata pada setiap potongan yang dihasilkan, meliputi identitas dokumen asal, kategori dokumen, dan nomor urut potongan dalam dokumen tersebut. Metadata digunakan agar setiap jawaban yang dihasilkan dapat disertai referensi sumber yang jelas, sekaligus memudahkan administrator memperbarui atau menghapus potongan yang berasal dari dokumen tertentu tanpa mempengaruhi potongan dokumen lain.

**2. Tahap Embedding**

Embedding merupakan tahap pengubahan setiap potongan teks yang telah dihasilkan pada proses chunking menjadi representasi numerik dalam bentuk vektor. Proses ini dilakukan agar teks dokumen dapat dibandingkan dengan pertanyaan pengguna berdasarkan tingkat kemiripan makna, bukan hanya berdasarkan kesamaan kata, sehingga informasi yang memiliki konteks serupa tetap dapat ditemukan meskipun disusun menggunakan pilihan kata yang berbeda (Manik, 2026).

Pada penelitian ini, setiap potongan dikirimkan ke model embedding untuk menghasilkan vektor berdimensi 1536. Sebelum proses embedding dilakukan, sistem memastikan bahwa teks pada setiap potongan berada dalam format yang sesuai untuk diproses oleh model. Model kemudian memetakan setiap potongan ke dalam ruang vektor, sehingga setiap potongan dokumen memiliki representasi numerik yang menggambarkan karakteristik semantik teks tersebut.

Setiap hasil embedding disimpan bersama teks asli potongan dan metadata yang telah ditentukan pada tahap chunking. Vektor embedding disimpan pada basis data Supabase menggunakan tipe data vektor yang disediakan ekstensi pgvector, sehingga sistem dapat melakukan pencarian berdasarkan kemiripan vektor ketika mahasiswa mengajukan pertanyaan. Dengan demikian, proses embedding menjadi penghubung antara dokumen yang telah disimpan dengan mekanisme retrieval.

### 3.6.3 Perancangan Proses Retrieval

Retrieval merupakan tahap yang bertujuan menemukan potongan dokumen yang paling relevan dengan pertanyaan yang diajukan mahasiswa. Tahap ini dijalankan setelah mahasiswa mengirimkan pertanyaan melalui antarmuka percakapan. Informasi yang diperoleh dari proses retrieval selanjutnya digunakan sebagai konteks bagi model bahasa dalam menghasilkan jawaban, sehingga model bahasa tidak hanya mengandalkan pengetahuan yang telah dimilikinya, tetapi memperoleh informasi tambahan yang berasal dari dokumen resmi yang tersimpan pada basis pengetahuan.

Proses retrieval diawali dengan menerima pertanyaan mahasiswa dari Application Layer. Pertanyaan tersebut dikonversi menjadi representasi vektor melalui model embedding yang sama dengan model yang digunakan pada proses embedding dokumen. Penggunaan model yang sama bertujuan agar vektor pertanyaan dan vektor potongan dokumen berada pada ruang representasi yang sama sehingga tingkat kemiripannya dapat dibandingkan.

Vektor pertanyaan yang dihasilkan selanjutnya digunakan untuk melakukan pencarian kemiripan vektor terhadap seluruh vektor embedding yang tersimpan pada basis data. Sistem menghitung tingkat kemiripan antara vektor pertanyaan dengan setiap vektor potongan menggunakan cosine similarity, yaitu ukuran kemiripan yang dihitung berdasarkan kosinus sudut antara dua vektor sebagaimana dinyatakan pada rumus (3.1).

$$
\text{similarity}(q, d) = \frac{\sum_{i=1}^{n} q_i d_i}{\sqrt{\sum_{i=1}^{n} q_i^{2}} \; \sqrt{\sum_{i=1}^{n} d_i^{2}}} \tag{3.1}
$$

Keterangan:

- $q$ adalah vektor embedding pertanyaan pengguna;
- $d$ adalah vektor embedding potongan dokumen yang tersimpan pada basis data;
- $q_i$ dan $d_i$ adalah nilai pada dimensi ke-$i$ dari masing-masing vektor;
- $n$ adalah jumlah dimensi vektor embedding, yaitu 1536.

Nilai cosine similarity berada pada rentang 0 sampai 1 untuk vektor yang telah dinormalisasi, dengan nilai yang semakin mendekati 1 menunjukkan kemiripan makna yang semakin tinggi. Nilai kemiripan tersebut digunakan sebagai dasar penentuan tingkat relevansi setiap potongan terhadap pertanyaan mahasiswa.

Setelah pencarian dilakukan, sistem mengurutkan potongan berdasarkan nilai kemiripan dari yang tertinggi hingga terendah, kemudian mengambil sejumlah potongan dengan nilai kemiripan tertinggi atau top-k sebagai hasil retrieval. Parameter retrieval yang digunakan disajikan pada Tabel 3.7.

**Tabel 3.7 Parameter Retrieval**

| Parameter | Nilai | Keterangan |
|-----------|-------|------------|
| Jumlah potongan yang diambil (k) | 5 | Banyaknya potongan dengan kemiripan tertinggi yang diteruskan sebagai konteks. |
| Ukuran kemiripan | cosine similarity | Metrik yang digunakan untuk menghitung kedekatan antar vektor. |
| Filter kategori | opsional | Penyaringan berdasarkan kategori dokumen apabila pertanyaan telah diketahui lingkupnya. |

Pemilihan lima potongan bertujuan membatasi jumlah informasi yang diberikan kepada model bahasa, sehingga konteks yang digunakan tetap relevan dan tidak memuat terlalu banyak informasi yang tidak berhubungan dengan pertanyaan. Setiap potongan hasil retrieval tetap disertai metadata berupa identitas dokumen, kategori dokumen, dan nomor urut potongan, yang digunakan untuk mengetahui sumber informasi pada pembentukan jawaban. Hasil retrieval kemudian dikumpulkan menjadi konteks yang diteruskan ke tahap generation.

### 3.6.4 Perancangan Proses Generation

Generation merupakan tahap pembentukan jawaban berdasarkan pertanyaan mahasiswa dan konteks yang diperoleh dari proses retrieval. Tahap ini menggunakan Large Language Model API sebagai komponen yang bertugas memahami pertanyaan, mengolah informasi yang diperoleh dari dokumen, serta menghasilkan jawaban dalam bentuk bahasa yang dapat dipahami mahasiswa.

Proses generation diawali dengan menerima hasil retrieval berupa beberapa potongan dokumen yang memiliki tingkat relevansi tertinggi terhadap pertanyaan. Potongan tersebut disusun menjadi konteks dan digabungkan dengan pertanyaan mahasiswa melalui proses prompt augmentation, sehingga terbentuk prompt yang memuat instruksi sistem, konteks dokumen, dan pertanyaan pengguna. Struktur prompt yang dirancang disajikan pada Tabel 3.8.

**Tabel 3.8 Struktur Prompt Augmentation**

| Bagian | Isi |
|--------|-----|
| Instruksi sistem | Pernyataan peran sistem sebagai asisten akademik, kewajiban menjawab hanya berdasarkan konteks yang diberikan, kewajiban menyatakan ketidaktersediaan informasi apabila konteks tidak memuat jawaban, serta kewajiban menjawab dalam bahasa Indonesia. |
| Konteks | Daftar potongan dokumen hasil retrieval beserta judul dokumen sumbernya, diberi nomor agar dapat dirujuk pada jawaban. |
| Pertanyaan | Pertanyaan mahasiswa sebagaimana dituliskan pada antarmuka percakapan. |

Instruksi sistem yang mewajibkan model bahasa menyatakan ketidaktersediaan informasi apabila konteks tidak memuat jawaban dirancang untuk membatasi kemungkinan model menghasilkan jawaban di luar dokumen sumber, sehingga jawaban yang ditampilkan tetap dapat dipertanggungjawabkan. Prompt yang telah terbentuk kemudian dikirimkan ke model bahasa melalui Application Programming Interface. Model bahasa memproses pertanyaan berdasarkan konteks yang diberikan dan menghasilkan jawaban yang sesuai dengan informasi pada dokumen.

Setelah jawaban dihasilkan, sistem menggabungkan jawaban tersebut dengan informasi sumber dokumen yang digunakan pada proses retrieval. Informasi sumber berupa judul dan kategori dokumen, sehingga mahasiswa dapat mengetahui dasar informasi yang digunakan dalam menghasilkan jawaban. Jawaban dan referensi tersebut dikembalikan melalui Application Layer untuk ditampilkan pada antarmuka percakapan, serta disimpan sebagai bagian dari riwayat percakapan sistem.

### 3.6.5 Perancangan Diagram Use Case

Diagram use case digunakan untuk menggambarkan interaksi antara pengguna dengan sistem berdasarkan kebutuhan fungsional yang telah ditetapkan (Utami Dewi & Voutama, 2024). Sistem memiliki dua aktor, yaitu mahasiswa sebagai pengguna layanan tanya jawab dan administrator sebagai pengelola basis pengetahuan. Diagram use case sistem ditunjukkan pada Gambar 3.4.

**Gambar 3.4 Diagram Use Case Sistem**

Deskripsi setiap use case beserta aktor yang terlibat disajikan pada Tabel 3.9.

**Tabel 3.9 Deskripsi Use Case**

| Kode | Use Case | Aktor | Deskripsi |
|------|----------|-------|-----------|
| UC-01 | Masuk sistem | Mahasiswa, Administrator | Aktor memasukkan Nomor Pokok Mahasiswa dan kata sandi untuk memperoleh sesi akses. |
| UC-02 | Keluar sistem | Mahasiswa, Administrator | Aktor mengakhiri sesi akses. |
| UC-03 | Mengajukan pertanyaan | Mahasiswa | Mahasiswa mengirimkan pertanyaan dan menerima jawaban beserta referensi sumber. |
| UC-04 | Melihat riwayat percakapan | Mahasiswa | Mahasiswa membuka kembali sesi percakapan yang pernah dilakukan. |
| UC-05 | Menelusuri basis pengetahuan | Mahasiswa | Mahasiswa mencari dan menyaring daftar dokumen berdasarkan kategori. |
| UC-06 | Mengelola dokumen | Administrator | Administrator menambah, mengubah, atau menghapus dokumen pada basis pengetahuan. |
| UC-07 | Melihat data pengguna | Administrator | Administrator menampilkan daftar pengguna terdaftar. |
| UC-08 | Melihat statistik penggunaan | Administrator | Administrator menampilkan data aktivitas pertanyaan pengguna. |

### 3.6.6 Rancangan Aktivitas

Rancangan aktivitas digunakan untuk menggambarkan urutan proses yang berlangsung di dalam sistem melalui activity diagram, yaitu diagram yang menggambarkan aliran aktivitas dari awal hingga akhir beserta percabangan keputusan yang terjadi pada setiap aktivitas (Utami Dewi & Voutama, 2024). Rancangan aktivitas disusun berdasarkan dua aktor yang telah ditetapkan pada diagram use case, yaitu mahasiswa sebagai pengguna layanan tanya jawab dan administrator sebagai pengelola basis pengetahuan. Masing-masing aktor memiliki aktivitas yang berbeda sesuai dengan peran dan kewenangannya di dalam sistem.

a. Activity Diagram Mahasiswa

Mahasiswa memulai aktivitas dengan membuka halaman masuk dan memasukkan Nomor Pokok Mahasiswa beserta kata sandi. Sistem melakukan pemeriksaan terhadap data yang dimasukkan, apabila data tidak sesuai maka sistem menampilkan pesan galat dan mahasiswa kembali ke halaman masuk, sedangkan apabila data sesuai maka mahasiswa diarahkan ke halaman beranda. Dari halaman beranda, mahasiswa dapat memilih antarmuka percakapan untuk mengajukan pertanyaan, membuka riwayat percakapan yang pernah dilakukan, atau menelusuri daftar dokumen pada halaman basis pengetahuan. Ketika mahasiswa mengirimkan pertanyaan, sistem mengubah pertanyaan menjadi vektor embedding, melakukan pencarian kemiripan pada basis data, menyusun konteks dari potongan dokumen yang diperoleh, kemudian menghasilkan jawaban beserta referensi sumber dokumen yang ditampilkan pada antarmuka percakapan. Mahasiswa dapat mengajukan pertanyaan berikutnya pada sesi yang sama atau membuat sesi percakapan baru. Setelah selesai menggunakan sistem, mahasiswa mengakhiri sesi akses melalui menu keluar. Gambar 3.5 menunjukkan activity diagram mahasiswa.

**Gambar 3.5 Activity Diagram Mahasiswa**

b. Activity Diagram Administrator

Administrator memulai aktivitas dengan melakukan masuk ke sistem menggunakan akun yang telah terdaftar. Setelah pemeriksaan data akun berhasil, administrator diarahkan ke halaman administrasi yang memuat tiga bagian, yaitu pengelolaan dokumen, daftar pengguna, dan statistik penggunaan. Pada bagian pengelolaan dokumen, administrator dapat mengunggah dokumen baru beserta kategorinya, sehingga sistem menjalankan proses ekstraksi teks, chunking, embedding, dan penyimpanan vektor ke basis data. Administrator juga dapat mengubah kategori dokumen atau menghapus dokumen, dan pada saat dokumen dihapus sistem turut menghapus seluruh potongan teks beserta vektor embedding yang berasal dari dokumen tersebut agar basis pengetahuan tetap konsisten. Selain pengelolaan dokumen, administrator dapat menampilkan daftar pengguna terdaftar serta melihat data aktivitas pertanyaan pengguna sebagai statistik penggunaan sistem. Setelah seluruh tugas pengelolaan selesai, administrator mengakhiri sesi akses melalui menu keluar. Gambar 3.6 menunjukkan activity diagram administrator.

**Gambar 3.6 Activity Diagram Administrator**

### 3.6.7 Perancangan Struktur Navigasi

Struktur navigasi sistem menggunakan struktur hierarki, yaitu struktur yang menempatkan halaman dalam susunan bertingkat sehingga halaman pada tingkat yang lebih rendah hanya dapat dicapai melalui halaman induknya (Budikarti et al., 2023). Struktur ini dipilih karena akses terhadap sebagian besar halaman sistem bergantung pada status autentikasi dan peran pengguna, sehingga halaman layanan hanya dapat dicapai setelah pengguna melewati halaman masuk. Struktur navigasi sistem ditunjukkan pada Gambar 3.7.

**Gambar 3.7 Struktur Navigasi Sistem**

### 3.6.8 Perancangan Basis Data

Perancangan basis data dilakukan untuk menggambarkan struktur tabel yang digunakan dalam penyimpanan data pada sistem Gunadarma AI. Perancangan ini mencakup penentuan tabel, atribut, tipe data, serta relasi antar tabel, guna mendukung proses tanya jawab berbasis dokumen dan pengelolaan basis pengetahuan secara efektif dan efisien. Basis data yang digunakan adalah PostgreSQL yang disediakan melalui layanan Supabase, dengan ekstensi pgvector yang memungkinkan penyimpanan dan pencarian data bertipe vektor pada tabel yang sama dengan data relasional lainnya.

a. Database Users

Database users digunakan untuk menyimpan informasi akun pengguna sistem. Pada database ini terdapat dua peran, yaitu mahasiswa sebagai pengguna layanan tanya jawab dan administrator sebagai pengelola basis pengetahuan. Identitas utama pengguna adalah Nomor Pokok Mahasiswa yang bersifat unik, sedangkan kata sandi tidak disimpan dalam bentuk asli melainkan dalam bentuk nilai hash. Tabel 3.10 menunjukkan tabel database users.

**Tabel 3.10 Database Users**

| Nama Field | Tipe | Panjang Field | Keterangan |
|------------|------|---------------|------------|
| id | uuid | 36 | Primary key |
| npm | text | - | Unique |
| name | text | - | |
| password_hash | text | - | |
| role | text | - | student atau admin |
| created_at | timestamptz | - | |

b. Database Documents

Database documents digunakan untuk menyimpan informasi dokumen resmi kampus yang menjadi sumber pengetahuan sistem. Setiap baris merepresentasikan satu dokumen beserta hasil ekstraksi teksnya, kategori, dan tautan berkas aslinya. Database ini terhubung dengan tabel users melalui uploaded_by untuk menunjukkan administrator yang mengunggah dokumen tersebut. Tabel 3.11 menunjukkan tabel database documents.

**Tabel 3.11 Database Documents**

| Nama Field | Tipe | Panjang Field | Keterangan |
|------------|------|---------------|------------|
| id | uuid | 36 | Primary key |
| title | text | - | |
| content | text | - | |
| category | text | - | |
| file_url | text | - | |
| uploaded_by | uuid | 36 | Foreign key |
| created_at | timestamptz | - | |

c. Database Chunks

Database chunks digunakan untuk menyimpan potongan teks hasil proses chunking beserta vektor embedding-nya. Setiap baris merepresentasikan satu potongan teks dari sebuah dokumen, termasuk nomor urut potongan dalam dokumen tersebut. Database ini terhubung dengan tabel documents melalui document_id, sehingga penghapusan sebuah dokumen turut menghapus seluruh potongan yang berasal dari dokumen tersebut. Kolom embedding bertipe vektor berdimensi 1536 sesuai dimensi keluaran model embedding yang digunakan. Tabel 3.12 menunjukkan tabel database chunks.

**Tabel 3.12 Database Chunks**

| Nama Field | Tipe | Panjang Field | Keterangan |
|------------|------|---------------|------------|
| id | uuid | 36 | Primary key |
| document_id | uuid | 36 | Foreign key |
| content | text | - | |
| embedding | vector | 1536 | Vektor embedding potongan teks |
| chunk_index | int | - | |
| created_at | timestamptz | - | |

d. Database Chat Sessions

Database chat_sessions digunakan untuk menyimpan informasi sesi percakapan yang dibuat oleh pengguna. Setiap baris merepresentasikan satu sesi percakapan, sehingga riwayat pertanyaan pengguna dapat dikelompokkan berdasarkan sesi. Database ini terhubung dengan tabel users melalui user_id. Tabel 3.13 menunjukkan tabel database chat sessions.

**Tabel 3.13 Database Chat Sessions**

| Nama Field | Tipe | Panjang Field | Keterangan |
|------------|------|---------------|------------|
| id | uuid | 36 | Primary key |
| user_id | uuid | 36 | Foreign key |
| title | text | - | |
| created_at | timestamptz | - | |

e. Database Chat Messages

Database chat_messages digunakan untuk menyimpan setiap pesan pada sebuah sesi percakapan, baik pertanyaan yang dikirimkan pengguna maupun jawaban yang dihasilkan sistem. Referensi sumber dokumen yang digunakan pada setiap jawaban disimpan pada kolom sources dalam bentuk data terstruktur, sehingga jawaban yang telah tersimpan tetap dapat ditelusuri asal dokumennya. Database ini terhubung dengan tabel chat_sessions melalui session_id. Tabel 3.14 menunjukkan tabel database chat messages.

**Tabel 3.14 Database Chat Messages**

| Nama Field | Tipe | Panjang Field | Keterangan |
|------------|------|---------------|------------|
| id | uuid | 36 | Primary key |
| session_id | uuid | 36 | Foreign key |
| role | text | - | user atau assistant |
| content | text | - | |
| sources | jsonb | - | Daftar referensi sumber dokumen |
| created_at | timestamptz | - | |

f. Database Analytics

Database analytics digunakan untuk menyimpan catatan aktivitas pertanyaan pengguna sebagai dasar statistik penggunaan sistem pada halaman administrasi. Setiap baris merepresentasikan satu pertanyaan beserta kategori dokumen yang menjadi sumber jawaban dan lama waktu pemrosesan jawaban. Database ini terhubung dengan tabel users melalui user_id. Tabel 3.15 menunjukkan tabel database analytics.

**Tabel 3.15 Database Analytics**

| Nama Field | Tipe | Panjang Field | Keterangan |
|------------|------|---------------|------------|
| id | uuid | 36 | Primary key |
| user_id | uuid | 36 | Foreign key |
| query | text | - | |
| category | text | - | |
| response_time_ms | int | - | |
| created_at | timestamptz | - | |

Relasi setiap tabel digambarkan dalam bentuk class diagram. Pada class diagram digambarkan struktur tabel yang terdapat pada sistem Gunadarma AI. Informasi tersebut berupa enam tabel, yaitu users, documents, chunks, chat_sessions, chat_messages, dan analytics. Tabel users berisikan data pengguna sistem beserta perannya. Tabel documents berisikan data dokumen resmi kampus yang menjadi sumber pengetahuan, sedangkan tabel chunks berisikan potongan teks beserta vektor embedding yang dihasilkan dari dokumen tersebut. Tabel chat_sessions berisikan data sesi percakapan pengguna dan tabel chat_messages berisikan pesan pada setiap sesi beserta referensi sumber jawabannya. Tabel analytics berisikan catatan aktivitas pertanyaan pengguna yang digunakan sebagai statistik penggunaan sistem. Gambar 3.8 menunjukkan rancangan class diagram.

**Gambar 3.8 Class Diagram**

Berdasarkan class diagram tersebut, relasi antar tabel pada sistem dijelaskan sebagaimana disajikan pada Tabel 3.16.

**Tabel 3.16 Relasi Antar Tabel**

| Relasi | Kardinalitas | Keterangan |
|--------|--------------|------------|
| users ke documents | satu ke banyak | Satu administrator dapat mengunggah banyak dokumen. |
| documents ke chunks | satu ke banyak | Satu dokumen dipecah menjadi banyak potongan teks. |
| users ke chat_sessions | satu ke banyak | Satu pengguna dapat memiliki banyak sesi percakapan. |
| chat_sessions ke chat_messages | satu ke banyak | Satu sesi percakapan memuat banyak pesan. |
| users ke analytics | satu ke banyak | Satu pengguna dapat menghasilkan banyak catatan aktivitas. |

Pencarian kemiripan vektor tidak dilakukan melalui kueri biasa, melainkan melalui fungsi basis data `match_chunks` yang menerima vektor pertanyaan, jumlah potongan yang diminta, dan kategori penyaring sebagai parameter, kemudian mengembalikan potongan beserta nilai kemiripannya dalam keadaan telah terurut. Penempatan perhitungan kemiripan di dalam basis data bertujuan agar seluruh vektor tidak perlu dipindahkan ke lapisan aplikasi untuk dihitung satu per satu.

### 3.6.9 Perancangan Antarmuka

Rancangan antarmuka pengguna terdiri atas tujuh halaman utama sebagaimana disajikan pada Tabel 3.17.

**Tabel 3.17 Rancangan Halaman Antarmuka**

| Halaman | Pengguna | Isi Halaman |
|---------|----------|-------------|
| Halaman utama | Umum | Penjelasan singkat sistem, daftar fitur, alur kerja sistem, dan tombol menuju halaman masuk. |
| Halaman masuk | Mahasiswa, Administrator | Formulir Nomor Pokok Mahasiswa dan kata sandi beserta pesan galat apabila data tidak sesuai. |
| Halaman beranda | Mahasiswa | Ringkasan jumlah percakapan dan dokumen, daftar sesi percakapan terakhir, dan tautan cepat menuju antarmuka percakapan. |
| Halaman percakapan | Mahasiswa | Daftar sesi percakapan pada panel samping, area pesan pada bagian utama, kolom masukan pertanyaan, dan panel referensi sumber pada setiap jawaban. |
| Halaman basis pengetahuan | Mahasiswa | Daftar dokumen beserta kolom pencarian dan penyaring kategori. |
| Halaman administrasi | Administrator | Tiga bagian, yaitu pengelolaan dokumen, daftar pengguna, dan statistik penggunaan. |
| Halaman manajemen dokumen | Administrator | Formulir unggah dokumen beserta pilihan kategori, dan daftar dokumen yang dapat diubah atau dihapus. |

Rancangan tampilan antarmuka menggunakan tata letak yang menyesuaikan ukuran layar perangkat, dengan skema warna putih dan ungu sesuai identitas Universitas Gunadarma. Rancangan tampilan halaman percakapan sebagai halaman inti sistem ditunjukkan pada Gambar 3.9.

**Gambar 3.9 Rancangan Tampilan Halaman Percakapan**
## 3.7 Implementasi Sistem

Implementasi merupakan tahap penerjemahan rancangan menjadi kode program yang dapat dijalankan. Implementasi dilakukan mengikuti pembagian lapisan pada rancangan arsitektur, sehingga pekerjaan pada satu lapisan tidak menuntut perubahan pada lapisan lain selama antarmuka antar lapisan tidak berubah. Tahapan implementasi yang dilakukan diuraikan sebagai berikut.

1. **Penyiapan lingkungan pengembangan.** Tahap ini meliputi pembuatan proyek Next.js beserta konfigurasi TypeScript dan Tailwind CSS, pembuatan proyek Supabase, pengaktifan ekstensi pgvector, serta penyimpanan kredensial layanan pada berkas variabel lingkungan agar tidak tertulis di dalam kode program.
2. **Implementasi basis data.** Tahap ini meliputi pembuatan seluruh tabel sesuai rancangan pada subbab 3.6.7, penetapan kunci utama dan kunci tamu, serta pembuatan fungsi basis data untuk pencarian kemiripan vektor.
3. **Implementasi autentikasi.** Tahap ini meliputi pembuatan rute masuk dan keluar, penyimpanan kata sandi dalam bentuk hasil fungsi hash, penerbitan token sesi yang disimpan pada cookie, serta pembuatan middleware yang menolak permintaan menuju halaman terbatas apabila sesi tidak sah.
4. **Implementasi indexing pipeline.** Tahap ini meliputi pembuatan rute unggah dokumen, fungsi ekstraksi teks, fungsi chunking sesuai parameter pada Tabel 3.6, fungsi pemanggilan model embedding, serta penyimpanan potongan beserta vektor dan metadatanya ke basis data.
5. **Implementasi query pipeline.** Tahap ini meliputi pembuatan rute pengiriman pertanyaan, konversi pertanyaan menjadi vektor embedding, pemanggilan fungsi pencarian kemiripan vektor, penyusunan prompt sesuai struktur pada Tabel 3.8, pemanggilan Large Language Model API, serta penyimpanan jawaban beserta referensi sumbernya pada tabel riwayat percakapan.
6. **Implementasi antarmuka pengguna.** Tahap ini meliputi pembuatan seluruh halaman sesuai rancangan pada Tabel 3.17, penerapan tata letak yang menyesuaikan ukuran layar, serta penanganan keadaan memuat dan keadaan galat pada setiap pemanggilan Application Programming Interface.
7. **Penerapan sistem.** Tahap ini meliputi penyimpanan kode program pada repositori, penerapan aplikasi ke layanan hosting, serta pengaturan variabel lingkungan pada lingkungan produksi sehingga sistem dapat diakses melalui internet.

## 3.8 Pengujian dan Evaluasi Sistem

Pengujian dilakukan untuk memastikan bahwa sistem berfungsi sesuai kebutuhan yang telah ditetapkan sekaligus dapat diterima oleh pengguna. Penelitian ini menggunakan tiga bentuk pengujian yang saling melengkapi, yaitu pengujian black box untuk memverifikasi kebenaran fungsional, evaluasi kualitas jawaban untuk menilai keluaran alur Retrieval-Augmented Generation, serta User Acceptance Testing untuk mengukur tingkat penerimaan pengguna.

### 3.8.1 Pengujian Black Box

Pengujian black box dilakukan dengan menjalankan setiap fungsi sistem dari perspektif pengguna akhir tanpa menelaah struktur kode program di dalamnya, kemudian membandingkan hasil yang diperoleh dengan hasil yang diharapkan (Minarni & Sigit, 2023). Setiap kasus uji memuat skenario yang dijalankan, masukan yang diberikan, hasil yang diharapkan, hasil yang benar-benar diperoleh, serta kesimpulan berupa sesuai atau tidak sesuai. Format tabel yang digunakan untuk mencatat hasil pengujian black box disajikan pada Tabel 3.18.

**Tabel 3.18 Format Pengujian Black Box**

| Kode | Skenario Pengujian | Masukan | Hasil yang Diharapkan | Hasil Pengujian | Kesimpulan |
|------|--------------------|---------|-----------------------|-----------------|------------|
| BB-01 | ... | ... | ... | ... | Sesuai / Tidak Sesuai |

Cakupan pengujian black box disusun berdasarkan kebutuhan fungsional pada Tabel 3.3, meliputi fungsi autentikasi pengguna, pembatasan akses halaman berdasarkan peran, pengelolaan sesi percakapan, pengajuan pertanyaan beserta penampilan referensi sumber, penelusuran basis pengetahuan, pengelolaan dokumen pada panel administrasi, pemecahan dokumen menjadi potongan secara otomatis, serta penampilan data pengguna dan statistik penggunaan. Selain skenario dengan masukan yang sah, pengujian juga mencakup skenario dengan masukan yang tidak sah, seperti Nomor Pokok Mahasiswa yang tidak terdaftar, kata sandi yang salah, pengiriman pertanyaan dalam keadaan kosong, dan pengaksesan halaman terbatas tanpa sesi yang sah, sehingga penanganan galat pada sistem turut terverifikasi.

### 3.8.2 Evaluasi Kualitas Jawaban

Evaluasi kualitas jawaban dilakukan untuk menilai keluaran alur Retrieval-Augmented Generation, karena kebenaran fungsional yang diverifikasi melalui pengujian black box belum menjamin bahwa jawaban yang dihasilkan sesuai dengan isi dokumen sumber. Evaluasi dilakukan menggunakan kumpulan pertanyaan uji sebagaimana disebutkan pada subbab 3.2, yang mencakup pertanyaan mengenai administrasi akademik, penyusunan skripsi, kalender akademik, peraturan akademik, sertifikasi kompetensi, dan perkuliahan daring. Kumpulan pertanyaan uji juga memuat pertanyaan yang jawabannya tidak tersedia pada dokumen, untuk memeriksa apakah sistem menyatakan ketidaktersediaan informasi alih-alih menghasilkan jawaban di luar dokumen sumber.

Setiap jawaban yang dihasilkan sistem dinilai berdasarkan empat aspek sebagaimana disajikan pada Tabel 3.19.

**Tabel 3.19 Aspek Penilaian Kualitas Jawaban**

| Aspek | Keterangan |
|-------|------------|
| Relevansi | Kesesuaian jawaban dengan pokok pertanyaan yang diajukan. |
| Akurasi | Kesesuaian isi jawaban dengan informasi pada dokumen sumber yang dirujuk. |
| Kelengkapan | Ketercakupan seluruh bagian informasi yang dibutuhkan untuk menjawab pertanyaan. |
| Kejelasan | Keterbacaan dan keteraturan penyampaian jawaban bagi pengguna. |

Selain keempat aspek tersebut, dilakukan pula pemeriksaan ketepatan referensi, yaitu pemeriksaan apakah dokumen yang ditampilkan sebagai sumber jawaban benar-benar memuat informasi yang disampaikan pada jawaban. Pemeriksaan ini dilakukan dengan menelusuri potongan dokumen hasil retrieval dan membandingkannya dengan isi jawaban, sehingga keterlacakan jawaban terhadap dokumen resmi dapat dibuktikan.

### 3.8.3 User Acceptance Testing

User Acceptance Testing dilakukan untuk memperoleh bukti bahwa sistem telah berjalan sesuai kebutuhan dan layak digunakan menurut penilaian pengguna (Aliyah et al., 2025). Responden yang dilibatkan adalah mahasiswa Program Studi Sistem Informasi Universitas Gunadarma sebagai pengguna utama sistem. Setiap responden diminta menggunakan sistem secara langsung terlebih dahulu, kemudian mengisi kuesioner yang memuat pernyataan mengenai pengalaman penggunaannya.

Aspek yang diukur pada User Acceptance Testing disajikan pada Tabel 3.20.

**Tabel 3.20 Aspek Pengukuran User Acceptance Testing**

| Aspek | Hal yang Dinilai |
|-------|------------------|
| Kemudahan penggunaan | Kejelasan alur penggunaan sistem dan kemudahan menemukan fitur yang dibutuhkan. |
| Fungsionalitas sistem | Kesesuaian fungsi yang tersedia dengan kebutuhan informasi akademik pengguna. |
| Kinerja sistem | Kecepatan sistem dalam menampilkan jawaban dan memuat halaman. |
| Kepuasan pengguna | Tingkat kepuasan terhadap kualitas jawaban dan kebermanfaatan sistem secara keseluruhan. |

Jawaban responden diukur menggunakan skala Likert lima tingkat, yaitu skala pengukuran yang memberikan bobot angka pada setiap pilihan jawaban sehingga persepsi pengguna dapat diolah secara kuantitatif (Putri et al., 2025). Bobot penilaian yang digunakan mengikuti Tabel 2.2 pada Bab II, dengan bobot 5 untuk jawaban sangat setuju sampai dengan bobot 1 untuk jawaban tidak setuju.

Pengolahan data hasil kuesioner dilakukan dengan mengalikan banyaknya responden pada setiap pilihan jawaban dengan bobot pilihan tersebut, kemudian menjumlahkannya untuk memperoleh total bobot penilaian setiap butir pernyataan. Total bobot tersebut dihitung nilai rata-ratanya menggunakan rumus (2.1), lalu diubah menjadi persentase kelayakan menggunakan rumus (2.2) sebagaimana telah diuraikan pada subbab 2.21.2. Persentase yang diperoleh selanjutnya dikategorikan berdasarkan kriteria interpretasi skor pada Tabel 2.3 untuk menentukan tingkat penerimaan sistem, kemudian dirata-ratakan per aspek pengujian untuk memperoleh nilai penerimaan setiap aspek.

## 3.9 Cara Penarikan Kesimpulan

Penarikan kesimpulan dilakukan dengan menghubungkan hasil pengujian dan evaluasi pada subbab 3.8 dengan rumusan masalah yang telah ditetapkan pada Bab I. Dasar penarikan kesimpulan disajikan pada Tabel 3.21.

**Tabel 3.21 Dasar Penarikan Kesimpulan**

| Sumber Hasil | Dasar Penarikan Kesimpulan |
|--------------|----------------------------|
| Pengujian black box | Sistem dinyatakan memenuhi kebutuhan fungsional apabila seluruh kasus uji memperoleh kesimpulan sesuai. Kasus uji yang tidak sesuai diperbaiki terlebih dahulu, kemudian diuji ulang. |
| Evaluasi kualitas jawaban | Alur Retrieval-Augmented Generation dinyatakan berhasil apabila jawaban yang dihasilkan relevan, sesuai dengan dokumen sumber, dan referensi yang ditampilkan benar-benar memuat informasi yang disampaikan pada jawaban. |
| User Acceptance Testing | Sistem dinyatakan diterima pengguna apabila persentase penerimaan pada setiap aspek berada pada kategori baik atau sangat baik berdasarkan kriteria interpretasi skor pada Tabel 2.3. |

Kesimpulan disusun sebagai pernyataan mengenai keberhasilan penerapan metode Retrieval-Augmented Generation pada layanan informasi akademik Universitas Gunadarma, disertai keterbatasan yang ditemukan selama penelitian. Keterbatasan yang teridentifikasi selanjutnya dirumuskan menjadi saran bagi penelitian berikutnya, sehingga hasil penelitian ini dapat dikembangkan lebih lanjut.
