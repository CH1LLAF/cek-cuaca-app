// Mengimpor React dan hooks yang dibutuhkan
import React, { useState } from "react";

// Mengimpor komponen-komponen dari React Native
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";

// Komponen utama aplikasi
export default function CekCuaca() {
  // State untuk menyimpan input kota dari pengguna
  const [kota, setKota] = useState("");

  // State untuk mengetahui apakah proses fetch sedang berjalan
  const [loading, setLoading] = useState(false);

  // State untuk menyimpan hasil data cuaca
  const [hasil, setHasil] = useState(null);

  // State untuk menyimpan pesan error jika terjadi kesalahan
  const [error, setError] = useState("");

  // Fungsi asynchronous untuk mengambil data cuaca
  const cekCuaca = async () => {

    // Validasi: pastikan input kota tidak kosong
    if (kota.trim() === "") {
      Alert.alert("Peringatan", "Nama kota tidak boleh kosong!");
      return;
    }

    try {

      // Mengaktifkan loading dan mereset state sebelumnya
      setLoading(true);
      setHasil(null);
      setError("");

      // Simulasi proses pengambilan data dari server (2 detik)
      await new Promise((resolve) => setTimeout(resolve, 2000));

      /*
      Contoh jika menggunakan API cuaca sungguhan (OpenWeatherMap):

      const apiKey = "YOUR_API_KEY";
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${kota}&appid=${apiKey}&units=metric&lang=id`
      );

      if (!response.ok) {
        throw new Error("Kota tidak ditemukan");
      }

      const data = await response.json();
      */

      // Data simulasi cuaca berdasarkan nama kota yang diinput
      const dataSimulasi = {
        kota: kota,
        suhu: Math.floor(Math.random() * 15) + 25, // 25-39 derajat Celcius
        kondisi: ["Cerah", "Berawan", "Hujan Ringan", "Mendung"][
          Math.floor(Math.random() * 4)
        ],
        kelembaban: Math.floor(Math.random() * 30) + 60, // 60-89 persen
      };

      // Menyimpan hasil ke state untuk ditampilkan
      setHasil(dataSimulasi);

    } catch (err) {

      // Menampilkan pesan error jika terjadi kegagalan
      setError("Gagal mengambil data cuaca. Coba lagi.");

    } finally {

      // Menonaktifkan loading setelah proses selesai (berhasil atau gagal)
      setLoading(false);
    }
  };

  // Fungsi untuk mereset semua state ke kondisi awal
  const reset = () => {
    setKota("");
    setHasil(null);
    setError("");
  };

  // Tampilan aplikasi
  return (
    <View style={styles.container}>

      {/* Judul aplikasi */}
      <Text style={styles.title}>Cek Cuaca Kota</Text>
      <Text style={styles.subtitle}>Masukkan nama kota untuk melihat info cuaca</Text>

      {/* Input nama kota */}
      <TextInput
        style={styles.input}
        placeholder="Contoh: Malang, Jakarta, Surabaya"
        value={kota}
        onChangeText={setKota}
        editable={!loading}
      />

      {/* Tombol cek cuaca */}
      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={cekCuaca}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? "Sedang Mengambil Data..." : "Cek Cuaca"}
        </Text>
      </TouchableOpacity>

      {/* Indikator loading */}
      {loading && (
        <ActivityIndicator
          size="large"
          color="#2196F3"
          style={styles.loader}
        />
      )}

      {/* Menampilkan hasil data cuaca jika tersedia */}
      {hasil && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Lokasi: {hasil.kota}</Text>
          <Text style={styles.cardItem}>Suhu       : {hasil.suhu} derajat C</Text>
          <Text style={styles.cardItem}>Kondisi    : {hasil.kondisi}</Text>
          <Text style={styles.cardItem}>Kelembaban : {hasil.kelembaban}%</Text>

          {/* Tombol reset */}
          <TouchableOpacity style={styles.resetButton} onPress={reset}>
            <Text style={styles.resetText}>Cek Kota Lain</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Menampilkan pesan error jika terjadi kegagalan */}
      {error !== "" && (
        <Text style={styles.error}>{error}</Text>
      )}

    </View>
  );
}

// Styling tampilan
const styles = StyleSheet.create({

  // Kontainer utama
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#F0F4FF",
  },

  // Judul utama
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 6,
    color: "#1A237E",
  },

  // Subjudul
  subtitle: {
    fontSize: 13,
    textAlign: "center",
    color: "#666",
    marginBottom: 24,
  },

  // Input kota
  input: {
    borderWidth: 1,
    borderColor: "#90CAF9",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 14,
    fontSize: 15,
  },

  // Tombol utama
  button: {
    backgroundColor: "#2196F3",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },

  // Tombol saat loading (dinonaktifkan)
  buttonDisabled: {
    backgroundColor: "#90CAF9",
  },

  // Teks tombol
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  // ActivityIndicator loading
  loader: {
    marginTop: 20,
  },

  // Card hasil cuaca
  card: {
    marginTop: 24,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },

  // Nama kota di card
  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1A237E",
    marginBottom: 12,
  },

  // Baris info cuaca
  cardItem: {
    fontSize: 15,
    color: "#333",
    marginBottom: 6,
  },

  // Tombol reset / cek lagi
  resetButton: {
    marginTop: 14,
    backgroundColor: "#E3F2FD",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },

  // Teks tombol reset
  resetText: {
    color: "#1565C0",
    fontWeight: "bold",
  },

  // Pesan error
  error: {
    marginTop: 16,
    textAlign: "center",
    color: "red",
    fontSize: 14,
  },
});