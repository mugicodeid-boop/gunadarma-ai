# BAB I
# PENDAHULUAN

## 1.1 Latar Belakang

Perkembangan teknologi informasi yang semakin pesat telah membawa perubahan signifikan dalam berbagai aspek kehidupan, termasuk di bidang pendidikan tinggi. Universitas Gunadarma sebagai salah satu perguruan tinggi swasta terkemuka di Indonesia memiliki ribuan mahasiswa yang aktif mencari informasi akademik setiap harinya. Informasi tersebut mencakup pedoman skripsi, panduan Kartu Rencana Studi (KRS), Kartu Hasil Studi (KHS), peraturan akademik, prosedur cuti, jadwal wisuda, dan Frequently Asked Questions (FAQ) terkait kehidupan kampus.

Saat ini, sebagian besar informasi akademik di Universitas Gunadarma disajikan dalam format dokumen statis yang tersebar di berbagai platform, seperti website resmi fakultas, portal mahasiswa, dan dokumen PDF yang diunggah secara terpisah. Kondisi ini menimbulkan beberapa permasalahan bagi mahasiswa. Pertama, mahasiswa harus menghabiskan waktu yang cukup lama untuk mencari informasi spesifik karena harus menelusuri多个平台 secara manual. Kedua, tidak adanya mekanisme pencarian cerdas yang memungkinkan mahasiswa mengajukan pertanyaan dalam bahasa alami dan mendapatkan jawaban yang relevan. Ketiga, informasi yang tersedia sering kali bersifat umum dan tidak kontekstual, sehingga mahasiswa tetap perlu membaca seluruh dokumen untuk menemukan jawaban yang tepat.

Teknologi Artificial Intelligence (AI) telah berkembang pesat dalam beberapa tahun terakhir, khususnya dalam bidang Natural Language Processing (NLP) dan Large Language Models (LLM). Salah satu pendekatan yang menjanjikan untuk mengatasi permasalahan pencarian informasi adalah Retrieval-Augmented Generation (RAG). RAG merupakan arsitektur yang menggabungkan kemampuan retrieval (pengambilan informasi) dari basis pengetahuan dengan kemampuan generatif dari LLM untuk menghasilkan jawaban yang akurat dan kontekstual (Lewis et al., 2020). Dengan RAG, sistem dapat mencari dokumen yang relevan dari basis pengetahuan, kemudian menggunakan informasi tersebut sebagai konteks untuk menghasilkan jawaban yang natural dan informatif.

Penerapan teknologi RAG dalam konteks layanan informasi akademik memiliki potensi besar untuk meningkatkan kualitas layanan informasi di perguruan tinggi. Mahasiswa dapat mengajukan pertanyaan dalam bahasa sehari-hari dan mendapatkan jawaban yang diambil dari dokumen resmi universitas, lengkap dengan referensi sumber yang dapat diverifikasi. Pendekatan ini tidak hanya menghemat waktu mahasiswa, tetapi juga memastikan bahwa informasi yang diberikan akurat dan berasal dari sumber yang terpercaya.

Berdasarkan latar belakang tersebut, peneliti tertarik untuk membangun sistem informasi akademik berbasis RAG yang dikhususkan untuk Program Studi Sistem Informasi Universitas Gunadarma. Sistem ini akan menjadi studi kasus yang dapat dijadikan referensi untuk pengembangan serupa di program studi lain di lingkungan Universitas Gunadarma maupun perguruan tinggi lainnya.

## 1.2 Rumusan Masalah

Berdasarkan latar belakang yang telah diuraikan, rumusan masalah dalam penelitian ini adalah:

1. Bagaimana merancang dan membangun sistem informasi akademik berbasis Retrieval-Augmented Generation (RAG) yang dapat menjawab pertanyaan mahasiswa secara akurat dan kontekstual berdasarkan dokumen resmi Program Studi Sistem Informasi Universitas Gunadarma?

2. Bagaimana mengimplementasikan pipeline RAG yang mencakup proses chunking dokumen, pencarian similarity berbasis vektor, dan generasi jawaban menggunakan Large Language Model (LLM)?

3. Seberapa efektif sistem yang dibangun dalam memberikan jawaban yang relevan dan akurat terhadap pertanyaan-pertanyaan akademik mahasiswa?

## 1.3 Batasan Masalah

Agar penelitian ini dapat berjalan dengan fokus dan terarah, maka peneliti membatasi permasalahan sebagai berikut:

1. Sistem hanya mencakup informasi akademik untuk Program Studi Sistem Informasi Universitas Gunadarma, tidak mencakup program studi lain.
2. Basis pengetahuan sistem terdiri dari dokumen-dokumen resmi yang telah disediakan oleh pihak program studi, seperti pedoman skripsi, panduan KRS/KHS, peraturan akademik, dan FAQ mahasiswa.
3. Sistem menggunakan arsitektur RAG dengan LLM melalui API proxy (9Router), bukan model yang di-hosting sendiri.
4. Autentikasi pengguna menggunakan NPM (Nomor Pokok Mahasiswa) dan password yang terdaftar.
5. Sistem tidak menyediakan fitur pengubahan dokumen oleh mahasiswa; hanya admin yang dapat mengelola basis pengetahuan.
6. Evaluasi sistem dilakukan secara kualitatif berdasarkan relevansi dan akurasi jawaban, bukan dengan metrik otomatis seperti BLEU atau ROUGE.

## 1.4 Tujuan Penelitian

Tujuan dari penelitian ini adalah:

1. Merancang dan membangun sistem informasi akademik berbasis Retrieval-Augmented Generation (RAG) untuk Program Studi Sistem Informasi Universitas Gunadarma.
2. Mengimplementasikan pipeline RAG yang mencakup proses chunking dokumen, pencarian similarity berbasis vektor (pgvector), dan generasi jawaban menggunakan Large Language Model.
3. Membangun antarmuka pengguna yang profesional dan responsif, mencakup halaman utama (landing page), halaman login, dashboard, chat AI, basis pengetahuan, dan panel admin.
4. Mengevaluasi efektivitas sistem dalam memberikan jawaban yang relevan dan akurat terhadap pertanyaan-pertanyaan akademik mahasiswa.

## 1.5 Manfaat Penelitian

### 1.5.1 Manfaat Akademis

1. Memberikan kontribusi dalam pengembangan pengetahuan tentang penerapan teknologi RAG dalam konteks layanan informasi akademik di perguruan tinggi.
2. Menjadi referensi bagi penelitian selanjutnya yang mengembangkan sistem serupa untuk program studi atau universitas lain.
3. Menunjukkan integrasi berbagai teknologi modern (Next.js, Supabase pgvector, LLM) dalam membangun sistem informasi berbasis AI.

### 1.5.2 Manfaat Praktis

1. Bagi mahasiswa: menyediakan sarana pencarian informasi akademik yang cepat, akurat, dan mudah diakses melalui antarmuka chat berbasis AI.
2. Bagi program studi: mengurangi beban layanan informasi manual dan meningkatkan kepuasan mahasiswa terhadap akses informasi akademik.
3. Bagi pengembang sistem: menyediakan arsitektur dan kode sumber yang dapat dikembangkan lebih lanjut untuk cakupan yang lebih luas.

## 1.6 Sistematika Penulisan

Penulisan skripsi ini disusun dalam lima bab dengan sistematika sebagai berikut:

**BAB I — Pendahuluan**, berisi latar belakang masalah, rumusan masalah, batasan masalah, tujuan penelitian, manfaat penelitian, dan sistematika penulisan.

**BAB II — Tinjauan Pustaka**, berisi landasan teori yang mencakup konsep dasar Retrieval-Augmented Generation (RAG), Large Language Model (LLM), vector database dan pgvector, Natural Language Processing (NLP), serta penelitian terdahulu yang relevan.

**BAB III — Metodologi Penelitian**, berisi metode penelitian yang digunakan, teknik pengumpulan data, perancangan sistem yang mencakup diagram arsitektur, use case diagram, dan rancangan database, serta teknik pengembangan sistem yang meliputi tools dan framework yang digunakan.

**BAB IV — Hasil dan Pembahasan**, berisi implementasi sistem, hasil pengujian fungsionalitas, evaluasi kualitas jawaban yang dihasilkan oleh sistem RAG, serta pembahasan terhadap hasil yang diperoleh.

**BAB V — Kesimpulan dan Saran**, berisi kesimpulan dari hasil penelitian serta saran untuk pengembangan lebih lanjut.
