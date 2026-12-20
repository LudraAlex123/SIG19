<?php
$host = 'db'; // Harus sama dengan nama service database di docker-compose.yml
$user = 'user_pabw';
$pass = 'userpassword';
$db   = 'db_pabw';

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    die("<h2 style='color:red;'>Koneksi gagal: " . $conn->connect_error . "</h2>");
}
echo "<h2 style='color:green;'>Berhasil! Web Server dan Database MySQL sudah terhubung.</h2>";
?>