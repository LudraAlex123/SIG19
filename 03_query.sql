-- 03_query.sql  SafeCheck, query untuk halaman aplikasi (P21)
-- Jalankan setelah 01_skema.sql dan 02_data.sql.

-- Q1
-- Pertanyaan bisnis: Berapa skor total dan kategori keparahan tiap screening yang sudah selesai? (kategori dicocokkan lewat rentang skor, bukan FK)
-- Halaman/fitur   : Halaman hasil screening
-- Teknik          : JOIN 3 tabel + subquery turunan + SUM
-- Jumlah baris    : 6
SELECT s.id_screening, t.skor_total, k.nama_kategori
FROM (SELECT id_screening, SUM(nilai) AS skor_total FROM jawaban GROUP BY id_screening) t
JOIN screening s ON s.id_screening = t.id_screening
JOIN kategori_keparahan k ON t.skor_total BETWEEN k.skor_min AND k.skor_maks
WHERE s.waktu_selesai IS NOT NULL
ORDER BY s.id_screening;

-- Q2
-- Pertanyaan bisnis: Bagaimana riwayat skor screening pengguna tertentu (id 1) dari waktu ke waktu?
-- Halaman/fitur   : Halaman riwayat dan grafik tren
-- Teknik          : JOIN 3 tabel + GROUP BY
-- Jumlah baris    : 2
SELECT s.id_screening, s.waktu_mulai, SUM(j.nilai) AS skor_total
FROM pengguna p
JOIN screening s ON s.id_pengguna = p.id_pengguna
JOIN jawaban j ON j.id_screening = s.id_screening
WHERE p.id_pengguna = 1 AND s.waktu_selesai IS NOT NULL
GROUP BY s.id_screening, s.waktu_mulai
ORDER BY s.waktu_mulai;

-- Q3
-- Pertanyaan bisnis: Layanan bantuan apa yang direkomendasikan untuk screening 3 sesuai kategorinya?
-- Halaman/fitur   : Halaman rekomendasi layanan
-- Teknik          : JOIN + subquery
-- Jumlah baris    : 2
SELECT l.nama_layanan, l.jenis_layanan, l.kontak
FROM rekomendasi_layanan r
JOIN layanan_bantuan l ON l.id_layanan = r.id_layanan
WHERE r.id_kategori = (
  SELECT k.id_kategori FROM kategori_keparahan k
  WHERE (SELECT SUM(nilai) FROM jawaban WHERE id_screening = 3) BETWEEN k.skor_min AND k.skor_maks);

-- Q4
-- Pertanyaan bisnis: Pengguna mana yang belum pernah melakukan screening?
-- Halaman/fitur   : Dashboard admin
-- Teknik          : LEFT JOIN + IS NULL
-- Jumlah baris    : 1
SELECT p.id_pengguna, p.email
FROM pengguna p LEFT JOIN screening s ON s.id_pengguna = p.id_pengguna
WHERE s.id_screening IS NULL;

-- Q5
-- Pertanyaan bisnis: Screening selesai mana yang belum diberi penilaian kepuasan?
-- Halaman/fitur   : Fitur pengingat penilaian
-- Teknik          : LEFT JOIN + IS NULL
-- Jumlah baris    : 1
SELECT s.id_screening, s.waktu_selesai
FROM screening s LEFT JOIN penilaian_kepuasan n ON n.id_screening = s.id_screening
WHERE s.waktu_selesai IS NOT NULL AND n.id_penilaian IS NULL;

-- Q6
-- Pertanyaan bisnis: Pengguna mana yang sudah screening minimal 2 kali?
-- Halaman/fitur   : Dashboard admin (pengguna aktif)
-- Teknik          : GROUP BY + HAVING
-- Jumlah baris    : 2
SELECT p.email, COUNT(*) AS jumlah_screening
FROM pengguna p JOIN screening s ON s.id_pengguna = p.id_pengguna
GROUP BY p.id_pengguna, p.email
HAVING COUNT(*) >= 2;

-- Q7
-- Pertanyaan bisnis: Screening mana yang belum selesai dan sudah berapa pertanyaan yang dijawab?
-- Halaman/fitur   : Fitur lanjutkan screening
-- Teknik          : LEFT JOIN + GROUP BY
-- Jumlah baris    : 1
SELECT s.id_screening, COUNT(j.id_pertanyaan) AS terjawab
FROM screening s LEFT JOIN jawaban j ON j.id_screening = s.id_screening
WHERE s.waktu_selesai IS NULL
GROUP BY s.id_screening;

