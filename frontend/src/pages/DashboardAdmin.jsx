import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
const API_URL = "http://127.0.0.1:8000/api";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  BookOpen,
  Newspaper,
  Images,
  ClipboardCheck,
  Heart,
  LogOut,
  Menu,
  X,
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
  FileText,
  Search,
  Upload,
  ExternalLink,
  Play,
  Presentation,
  Gamepad2,
  ChevronDown,
} from "lucide-react";

const initialBerita = [
  {
    id: 1,
    judul: "Pelatihan Guru SMKN 1 Batam",
    isi: "Guru mengikuti kegiatan pelatihan untuk mengenal pemanfaatan teknologi digital dan Generative AI dalam menyiapkan media pembelajaran.",
    tanggal: "3 September 2026",
  },
  {
    id: 2,
    judul: "Kumpulan Karya Pembelajaran Digital",
    isi: "Hasil karya peserta pelatihan mulai dikumpulkan sebagai dokumentasi dan bahan berbagi antarguru.",
    tanggal: "10 September 2026",
  },
];

const menu = [
  { key: "beranda", label: "Beranda", icon: LayoutDashboard },
  { key: "pengguna", label: "Data Guru", icon: Users },
  { key: "pendaftaran", label: "Pendaftaran Pelatihan", icon: ClipboardCheck },
  { key: "pelatihan", label: "Kelola Pelatihan", icon: CalendarDays },
  { key: "materi", label: "Kelola Materi Pelatihan", icon: BookOpen },
  { key: "karya", label: "Kelola Hasil Karya", icon: Heart },
  { key: "berita", label: "Kelola Berita", icon: Newspaper },
  { key: "evaluasi", label: "Evaluasi Kegiatan", icon: ClipboardCheck },
  { key: "sertifikat", label: "Kelola Sertifikat Peserta", icon: FileText },
  { key: "galeri", label: "Kelola Galeri Dokumentasi", icon: Images },
  { key: "testimoni", label: "Kelola Testimoni Peserta", icon: Heart },
  { key: "skill", label: "Pengembangan Skill", icon: BookOpen },
];
const kelompokMenu = [
  {
    key: "pengguna",
    label: "Manajemen Pengguna",
    icon: Users,
    items: ["pengguna"],
  },
  {
    key: "pelatihan",
    label: "Manajemen Pelatihan",
    icon: CalendarDays,
    items: ["pendaftaran", "pelatihan"],
  },
  {
    key: "konten",
    label: "Konten & Publikasi",
    icon: BookOpen,
    items: ["materi", "karya", "berita", "galeri"],
  },
  {
    key: "pengembangan",
    label: "Evaluasi & Pengembangan",
    icon: ClipboardCheck,
    items: ["evaluasi", "sertifikat", "testimoni", "skill"],
  },
];
const routeAdmin = {
  beranda: "/admin/dashboard",
  pengguna: "/admin/pengguna",
  pendaftaran: "/admin/pendaftaran",
  pelatihan: "/admin/pelatihan",
  materi: "/admin/slide",
  karya: "/admin/hasil-karya",
  berita: "/admin/berita",
  evaluasi: "/admin/evaluasi",
  sertifikat: "/admin/sertifikat",
  galeri: "/admin/galeri",
  testimoni: "/admin/testimoni",
  skill: "/admin/pengembangan-skill",
};
const inputClass =
  "w-full rounded-lg border border-storm-200 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-storm-400 focus:outline-none focus:ring-2 focus:ring-storm-100";

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-storm-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-storm-600 disabled:cursor-not-allowed disabled:opacity-50";
const btnOutline =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-storm-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-storm-50";

function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-xl border border-storm-100 bg-white p-5 shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}

function SectionTitle({ title, desc }) {
  return (
    <div className="mb-5">
      <h2 className="text-xl font-bold text-slate-800">{title}</h2>
      {desc && <p className="mt-1 text-sm text-slate-500">{desc}</p>}
    </div>
  );
}

function Badge({ children, success = false }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
        success
          ? "bg-emerald-50 text-emerald-700"
          : "bg-storm-100 text-slate-700"
      }`}
    >
      {children}
    </span>
  );
}

function EmptyState({ icon: Icon, title, desc }) {
  return (
    <Card className="py-10 text-center">
      <Icon size={38} className="mx-auto text-slate-400" />
      <h3 className="mt-4 font-semibold text-slate-800">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-500">{desc}</p>
    </Card>
  );
}

function BerandaAdmin({ guru, pelatihan, materi, karya, setView }) {
  const stats = [
    { label: "Guru & Peserta", value: guru.length, icon: Users },
    { label: "Pelatihan", value: pelatihan.length, icon: CalendarDays },
    { label: "Materi", value: materi.length, icon: BookOpen },
    { label: "Hasil Karya", value: karya.length, icon: Heart },
  ];

  const karyaMenunggu = karya.filter(
    (item) => item.status === "Menunggu verifikasi",
  ).length;

  return (
    <>
      <section className="mb-6 rounded-2xl bg-storm-500 p-6 text-white shadow-sm sm:p-7">
        <p className="text-sm !text-white">Selamat datang</p>
        <h1 className="mt-1 text-3xl font-bold !text-white">Admin EDUSHARE</h1>
        <button
          onClick={() => setView("materi")}
          className="mt-5 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-storm-50"
        >
          Lihat materi
        </button>
      </section>

      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <Card key={label} className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-storm-100 text-slate-600">
              <Icon size={22} />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800">{value}</p>
              <p className="text-sm text-slate-500">{label}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <section>
          <SectionTitle
            title="Aktivitas terbaru"
            desc="Ringkasan aktivitas yang perlu diperhatikan."
          />
          <Card className="space-y-4">
            <div className="flex items-center gap-3">
              <Clock className="text-amber-500" size={20} />
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  {karyaMenunggu} karya menunggu verifikasi
                </p>
                <p className="text-xs text-slate-500">
                  Periksa karya yang dikirim peserta.
                </p>
              </div>
              <button
                className="ml-auto text-sm font-semibold text-slate-600"
                onClick={() => setView("karya")}
              >
                Lihat
              </button>
            </div>

            <div className="flex items-center gap-3">
              <BookOpen className="text-slate-500" size={20} />
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  {materi.length} materi tersedia
                </p>
                <p className="text-xs text-slate-500">
                  PPT, video pembelajaran, dan kuis interaktif.
                </p>
              </div>
              <button
                className="ml-auto text-sm font-semibold text-slate-600"
                onClick={() => setView("materi")}
              >
                Lihat
              </button>
            </div>
          </Card>
        </section>

        <section>
          <SectionTitle title="Akses cepat" desc="Buka fitur pengelolaan." />
          <Card className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {menu.slice(1, 5).map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setView(key)}
                className="flex items-center gap-3 rounded-lg bg-storm-50 p-3 text-left text-sm font-medium text-slate-700 hover:bg-storm-100"
              >
                <Icon size={19} />
                {label}
              </button>
            ))}
          </Card>
        </section>
      </div>
    </>
  );
}

function KelolaPengguna({ data, setData }) {
  const [q, setQ] = useState("");
  const [formBuka, setFormBuka] = useState(false);
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [sedangMenyimpan, setSedangMenyimpan] = useState(false);
  const [notifikasi, setNotifikasi] = useState({
    tampil: false,
    tipe: "",
    pesan: "",
  });

  const [guruAkanDihapus, setGuruAkanDihapus] = useState(null);

  const hasil = data.filter((item) =>
    `${item.nama} ${item.email}`.toLowerCase().includes(q.toLowerCase()),
  );

  // MENAMBAHKAN AKUN GURU
  const tambahGuru = async (e) => {
    e.preventDefault();
    setSedangMenyimpan(true);

    try {
      const token = sessionStorage.getItem("edushare_token");

      const response = await fetch(`${API_URL}/guru`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: nama.trim(),
          email: email.trim(),
          password,
        }),
      });

      const hasilResponse = await response.json();

      if (!response.ok) {
        const pesanValidasi = hasilResponse.errors
          ? Object.values(hasilResponse.errors).flat().join("\n")
          : hasilResponse.message;

        throw new Error(pesanValidasi || "Gagal menambahkan akun guru.");
      }

      const guruBaru = hasilResponse.guru;

      setData((prev) => [
        {
          id: guruBaru.id,
          nama: guruBaru.name,
          email: guruBaru.email,
        },
        ...prev,
      ]);

      setNama("");
      setEmail("");
      setPassword("");
      setFormBuka(false);

      setNotifikasi({
        tampil: true,
        tipe: "success",
        pesan: "Akun guru berhasil ditambahkan!",
      });
    } catch (error) {
      setNotifikasi({
        tampil: true,
        tipe: "error",
        pesan: error.message || "Tidak dapat terhubung ke server.",
      });
    } finally {
      setSedangMenyimpan(false);
    }
  };

  const konfirmasiHapusGuru = () => {
    if (!guruAkanDihapus) return;

    setData((prev) => prev.filter((item) => item.id !== guruAkanDihapus.id));

    setGuruAkanDihapus(null);
  };

  return (
    <div className="space-y-6">
      <SectionTitle
        title="Data Guru"
        desc="Kelola data dan akun login guru EDUSHARE."
      />

      {/* STATISTIK */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Card className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Users size={26} />
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-800">{data.length}</p>
            <p className="text-sm text-slate-500">Total Guru Terdaftar</p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <BookOpen size={26} />
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-800">{hasil.length}</p>
            <p className="text-sm text-slate-500">Hasil Pencarian</p>
          </div>
        </Card>
      </div>

      {/* TOMBOL TAMBAH GURU */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-semibold text-slate-800">
            Pengelolaan Akun Guru
          </h3>
          <p className="text-sm text-slate-500">
            Admin dapat membuat akun login untuk guru.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setFormBuka(true)}
          className={btnPrimary}
        >
          <Plus size={18} />
          Tambah Guru
        </button>
      </div>

      {/* PENCARIAN */}
      <Card>
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari nama atau email guru..."
            className={`${inputClass} pl-10`}
          />
        </div>
      </Card>

      {/* TABEL DATA GURU */}
      <Card className="overflow-hidden p-0">
        <div className="flex items-center justify-between border-b border-storm-100 p-5">
          <div>
            <h3 className="font-semibold text-slate-800">Daftar Guru</h3>
            <p className="mt-1 text-xs text-slate-500">
              {hasil.length} guru ditemukan
            </p>
          </div>
          <Users size={22} className="text-blue-500" />
        </div>

        {hasil.length === 0 ? (
          <div className="p-10 text-center">
            <Users size={40} className="mx-auto text-slate-300" />
            <h3 className="mt-3 font-semibold text-slate-700">
              {q ? "Guru tidak ditemukan" : "Belum ada data guru"}
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Data guru akan ditampilkan setelah akun dibuat.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-5 py-4">Nama Guru</th>
                  <th className="px-5 py-4">Email</th>
                  <th className="px-5 py-4">Peran</th>
                  <th className="px-5 py-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {hasil.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t border-slate-100 transition hover:bg-blue-50/40"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
                          {item.nama?.charAt(0).toUpperCase()}
                        </div>
                        <span className="font-semibold text-slate-800">
                          {item.nama}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-500">{item.email}</td>
                    <td className="px-5 py-4">
                      <Badge success>Guru</Badge>
                    </td>
                    <td className="px-5 py-4 text-center">
                      <button
                        onClick={() =>
                          setGuruAkanDihapus({
                            id: item.id,
                            nama: item.nama,
                          })
                        }
                        title="Hapus guru"
                        className="rounded-lg p-2 text-rose-500 transition hover:bg-rose-50"
                      >
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* MODAL TAMBAH GURU */}
      {formBuka && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-800">
                  Tambah Akun Guru
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Masukkan informasi akun guru baru.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFormBuka(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={tambahGuru} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Nama Lengkap
                </label>
                <input
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  className={inputClass}
                  placeholder="Masukkan nama lengkap guru"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Email
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                  placeholder="contoh@email.com"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Password
                </label>
                <input
                  required
                  type="password"
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inputClass}
                  placeholder="Minimal 8 karakter"
                />
              </div>

              <p className="rounded-lg bg-blue-50 p-3 text-xs leading-5 text-blue-700">
                Akun akan dibuat dengan hak akses sebagai Guru. Berikan email
                dan password kepada guru untuk login ke EDUSHARE.
              </p>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setFormBuka(false)}
                  className={`${btnOutline} flex-1`}
                  disabled={sedangMenyimpan}
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className={`${btnPrimary} flex-1`}
                  disabled={sedangMenyimpan}
                >
                  {sedangMenyimpan ? "Menyimpan..." : "Simpan Akun"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL KONFIRMASI HAPUS */}
      {guruAkanDihapus && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-50">
              <Trash2 size={30} className="text-rose-600" />
            </div>
            <div className="mt-4 text-center">
              <h3 className="text-xl font-bold text-slate-800">
                Hapus Data Guru?
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Apakah Anda yakin ingin menghapus data guru{" "}
                <b>{guruAkanDihapus.nama}</b>?
              </p>
            </div>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setGuruAkanDihapus(null)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600"
              >
                Batal
              </button>
              <button
                onClick={konfirmasiHapusGuru}
                className="flex-1 rounded-xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL NOTIFIKASI */}
      {notifikasi.tampil && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-2xl">
            <div
              className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${
                notifikasi.tipe === "success"
                  ? "bg-emerald-50 text-emerald-600"
                  : "bg-rose-50 text-rose-600"
              }`}
            >
              {notifikasi.tipe === "success" ? (
                <CheckCircle2 size={36} />
              ) : (
                <X size={36} />
              )}
            </div>
            <h3 className="mt-4 text-xl font-bold text-slate-800">
              {notifikasi.tipe === "success"
                ? "Berhasil!"
                : "Terjadi Kesalahan"}
            </h3>
            <p className="mt-2 whitespace-pre-line text-sm text-slate-500">
              {notifikasi.pesan}
            </p>
            <button
              onClick={() =>
                setNotifikasi({
                  tampil: false,
                  tipe: "",
                  pesan: "",
                })
              }
              className="mt-6 w-full rounded-xl bg-storm-500 px-4 py-3 text-sm font-semibold text-white hover:bg-storm-600"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function KelolaPendaftaran({ data, setData }) {
  const [pencarian, setPencarian] = useState("");
  const [pendaftaranAkanDihapus, setPendaftaranAkanDihapus] = useState(null);
  const [sedangMemproses, setSedangMemproses] = useState(null);
  const [notifikasi, setNotifikasi] = useState({
    tampil: false,
    tipe: "",
    pesan: "",
  });
  const token = sessionStorage.getItem("edushare_token");

  const hasil = data.filter((item) =>
    `${item.nama_lengkap || ""} ${item.email || ""} ${
      item.pelatihan?.nama_pelatihan || ""
    }`
      .toLowerCase()
      .includes(pencarian.toLowerCase()),
  );

  const ubahStatus = async (id, status) => {
    setSedangMemproses(id);

    try {
      const response = await fetch(
        `${API_URL}/pendaftaran-pelatihan/${id}/status`,
        {
          method: "PUT",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        },
      );

      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.message || "Gagal mengubah status.");
      }

      setData((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item)),
      );

      setNotifikasi({
        tampil: true,
        tipe: "success",
        pesan: `Status pendaftaran berhasil diubah menjadi ${status}.`,
      });
    } catch (error) {
      setNotifikasi({
        tampil: true,
        tipe: "error",
        pesan: error.message || "Tidak dapat terhubung ke server.",
      });
    } finally {
      setSedangMemproses(null);
    }
  };

  const hapusPendaftaran = async () => {
    if (!pendaftaranAkanDihapus) return;

    const item = pendaftaranAkanDihapus;
    setSedangMemproses(item.id);

    try {
      const response = await fetch(
        `${API_URL}/pendaftaran-pelatihan/${item.id}`,
        {
          method: "DELETE",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.message || "Gagal menghapus pendaftaran.");
      }

      setData((prev) => prev.filter((p) => p.id !== item.id));
      setPendaftaranAkanDihapus(null);

      setNotifikasi({
        tampil: true,
        tipe: "success",
        pesan: "Pendaftaran berhasil dihapus.",
      });
    } catch (error) {
      setPendaftaranAkanDihapus(null);

      setNotifikasi({
        tampil: true,
        tipe: "error",
        pesan: error.message || "Tidak dapat terhubung ke server.",
      });
    } finally {
      setSedangMemproses(null);
    }
  };
  return (
    <div className="space-y-6">
      <SectionTitle
        title="Pendaftaran Pelatihan"
        desc="Lihat dan kelola data guru yang mendaftar pelatihan."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Card>
          <p className="text-2xl font-bold text-slate-800">{data.length}</p>
          <p className="text-sm text-slate-500">Total Pendaftar</p>
        </Card>

        <Card>
          <p className="text-2xl font-bold text-slate-800">
            {data.filter((item) => item.status === "Selesai").length}
          </p>
          <p className="text-sm text-slate-500">Pelatihan Selesai</p>
        </Card>
      </div>

      <Card>
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={pencarian}
            onChange={(e) => setPencarian(e.target.value)}
            placeholder="Cari nama, email, mata pelajaran, atau pelatihan..."
            className={`${inputClass} pl-10`}
          />
        </div>
      </Card>

      <Card className="overflow-hidden p-0">
        {hasil.length === 0 ? (
          <div className="p-10 text-center">
            <Users size={40} className="mx-auto text-slate-300" />
            <h3 className="mt-3 font-semibold text-slate-700">
              {pencarian
                ? "Pendaftaran tidak ditemukan"
                : "Belum ada pendaftaran"}
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Data pendaftaran guru akan ditampilkan di sini.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-5 py-4">Nama Guru</th>
                  <th className="px-5 py-4">Email</th>
                  <th className="px-5 py-4">Pelatihan</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-center">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {hasil.map((item) => (
                  <tr key={item.id} className="border-t border-slate-100">
                    <td className="px-5 py-4 font-semibold text-slate-800">
                      {item.nama_lengkap}
                    </td>

                    <td className="px-5 py-4 text-slate-500">{item.email}</td>

                    <td className="px-5 py-4 text-slate-600">
                      {item.pelatihan?.nama_pelatihan || "-"}
                    </td>

                    <td className="px-5 py-4">
                      <select
                        value={item.status}
                        disabled={sedangMemproses === item.id}
                        onChange={(e) => ubahStatus(item.id, e.target.value)}
                        className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                      >
                        <option value="Terdaftar">Terdaftar</option>
                        <option value="Selesai">Selesai</option>
                        <option value="Dibatalkan">Dibatalkan</option>
                        <option value="Menunggu">Menunggu</option>
                      </select>
                    </td>

                    <td className="px-5 py-4 text-center">
                      <button
                        type="button"
                        disabled={sedangMemproses === item.id}
                        onClick={() => setPendaftaranAkanDihapus(item)}
                        className="rounded-lg p-2 text-rose-600 hover:bg-rose-50 disabled:opacity-50"
                        title="Hapus pendaftaran"
                      >
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
      {/* MODAL KONFIRMASI HAPUS PENDAFTARAN */}
      {pendaftaranAkanDihapus && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-50">
              <Trash2 size={30} className="text-rose-600" />
            </div>

            <div className="mt-4 text-center">
              <h3 className="text-xl font-bold text-slate-800">
                Hapus Pendaftaran?
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                Apakah anda ingin menghapus pendaftaran dari{" "}
                <span className="font-semibold text-slate-800">
                  {pendaftaranAkanDihapus.nama_lengkap}
                </span>
                ?
              </p>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                disabled={sedangMemproses === pendaftaranAkanDihapus.id}
                onClick={() => setPendaftaranAkanDihapus(null)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Batal
              </button>

              <button
                type="button"
                disabled={sedangMemproses === pendaftaranAkanDihapus.id}
                onClick={hapusPendaftaran}
                className="flex-1 rounded-xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-rose-700 disabled:opacity-50"
              >
                {sedangMemproses === pendaftaranAkanDihapus.id
                  ? "Menghapus..."
                  : "Ya, Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}
      {/* POP UP NOTIFIKASI STATUS */}
      {notifikasi.tampil && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-2xl">
            <div
              className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${
                notifikasi.tipe === "success"
                  ? "bg-emerald-50 text-emerald-600"
                  : "bg-rose-50 text-rose-600"
              }`}
            >
              {notifikasi.tipe === "success" ? (
                <CheckCircle2 size={36} />
              ) : (
                <X size={36} />
              )}
            </div>

            <h3 className="mt-4 text-xl font-bold text-slate-800">
              {notifikasi.tipe === "success"
                ? "Berhasil!"
                : "Terjadi Kesalahan"}
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              {notifikasi.pesan}
            </p>

            <button
              type="button"
              onClick={() =>
                setNotifikasi({ tampil: false, tipe: "", pesan: "" })
              }
              className="mt-6 w-full rounded-xl bg-storm-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-storm-600"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function KelolaPelatihan({ data, setData }) {
  const [judul, setJudul] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [tanggalTutupPendaftaran, setTanggalTutupPendaftaran] = useState("");
  const [tanggalSelesai, setTanggalSelesai] = useState("");
  const [lokasi, setLokasi] = useState("");
  const [kuota, setKuota] = useState("30");
  const [formBuka, setFormBuka] = useState(false);
  const [pelatihanDipilih, setPelatihanDipilih] = useState(null);
  const [pesanHapus, setPesanHapus] = useState("");

  const [editId, setEditId] = useState(null);
  const [editJudul, setEditJudul] = useState("");
  const [editDeskripsi, setEditDeskripsi] = useState("");
  const [editMulai, setEditMulai] = useState("");
  const [editTutupPendaftaran, setEditTutupPendaftaran] = useState("");
  const [editSelesai, setEditSelesai] = useState("");
  const [editLokasi, setEditLokasi] = useState("");
  const [editStatus, setEditStatus] = useState("Dibuka");

  // POST - MENAMBAHKAN DATA PELATIHAN KE DATABASE
  const tambah = async (e) => {
    e.preventDefault();

    if (!judul.trim()) {
      setPesanHapus("Nama pelatihan wajib diisi.");
      return;
    }

    try {
      const token = sessionStorage.getItem("edushare_token");

      const response = await fetch(`${API_URL}/pelatihan`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          nama_pelatihan: judul.trim(),
          deskripsi: deskripsi.trim(),
          tanggal_mulai: tanggal,
          tanggal_tutup_pendaftaran: tanggalTutupPendaftaran,
          tanggal_selesai: tanggalSelesai || null,
          lokasi: lokasi.trim(),
          kuota: Number(kuota),
        }),
      });

      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.message || "Gagal menambahkan pelatihan.");
      }

      setData((prev) => [...prev, hasil.data]);

      setJudul("");
      setDeskripsi("");
      setTanggal("");
      setTanggalTutupPendaftaran("");
      setTanggalSelesai("");
      setLokasi("");
      setKuota("30");
      setFormBuka(false);

      setPesanHapus("Pelatihan berhasil ditambahkan!");
    } catch (error) {
      setPesanHapus(error.message || "Tidak dapat terhubung ke server.");
    }
  };

  // MENYIAPKAN DATA UNTUK DIEDIT
  const mulaiEdit = (item) => {
    setEditId(item.id);
    setEditJudul(item.nama_pelatihan || "");
    setEditDeskripsi(item.deskripsi || "");
    setEditMulai(item.tanggal_mulai || "");
    setEditTutupPendaftaran(item.tanggal_tutup_pendaftaran || "");
    setEditSelesai(item.tanggal_selesai || "");
    setEditLokasi(item.lokasi || "");
    setEditStatus(item.status || "Dibuka");
  };

  // PUT - MEMPERBARUI DATA DATABASE
  const simpanEdit = async (e) => {
    e.preventDefault();

    try {
      const token = sessionStorage.getItem("edushare_token");

      const response = await fetch(`${API_URL}/pelatihan/${editId}`, {
        method: "PUT",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          nama_pelatihan: editJudul,
          deskripsi: editDeskripsi,
          tanggal_mulai: editMulai || null,
          tanggal_tutup_pendaftaran: editTutupPendaftaran || null,
          tanggal_selesai: editSelesai || null,
          lokasi: editLokasi,
          status: editStatus,
        }),
      });

      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.message || "Gagal memperbarui pelatihan.");
      }

      setData((prev) =>
        prev.map((item) => (item.id === editId ? hasil.data : item)),
      );

      setEditId(null);
      setPesanHapus("Data pelatihan berhasil diperbarui.");
    } catch (error) {
      setPesanHapus(error.message || "Tidak dapat terhubung ke server.");
    }
  };

  // Membuka modal konfirmasi hapus
  const hapus = (item) => {
    setPelatihanDipilih(item);
  };

  // Proses DELETE setelah dikonfirmasi
  const konfirmasiHapus = async () => {
    const item = pelatihanDipilih;

    if (!item) return;

    if (!item.nama_pelatihan) {
      setData((prev) => prev.filter((p) => p.id !== item.id));
      setPelatihanDipilih(null);
      setPesanHapus("Pelatihan berhasil dihapus.");
      return;
    }

    try {
      const token = sessionStorage.getItem("edushare_token");

      const response = await fetch(`${API_URL}/pelatihan/${item.id}`, {
        method: "DELETE",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.message || "Gagal menghapus pelatihan.");
      }

      setData((prev) => prev.filter((p) => p.id !== item.id));
      setPelatihanDipilih(null);
      setPesanHapus("Pelatihan berhasil dihapus.");
    } catch (error) {
      setPelatihanDipilih(null);
      setPesanHapus(error.message);
    }
  };

  return (
    <>
      {/* MODAL KONFIRMASI HAPUS */}
      {pelatihanDipilih && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h3 className="mb-4 text-lg font-bold text-gray-800">
              Hapus Pelatihan?
            </h3>

            <p className="mb-6 text-sm text-gray-600">
              Apakah Anda yakin ingin menghapus pelatihan ini?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setPelatihanDipilih(null)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100"
              >
                Batal
              </button>

              <button
                onClick={konfirmasiHapus}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL NOTIFIKASI */}
      {pesanHapus && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-xl">
            <h3 className="mb-2 text-lg font-bold text-gray-800">Informasi</h3>

            <p className="mb-5 text-sm text-gray-600">{pesanHapus}</p>

            <button
              onClick={() => setPesanHapus("")}
              className="rounded-lg bg-blue-600 px-6 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Oke
            </button>
          </div>
        </div>
      )}

      <SectionTitle
        title="Kelola Pelatihan"
        desc="Tambah dan perbarui informasi kegiatan pelatihan."
      />

      <button
        className={`${btnPrimary} mb-5`}
        onClick={() => setFormBuka((v) => !v)}
      >
        <Plus size={17} />
        {formBuka ? "Tutup formulir" : "Tambah pelatihan"}
      </button>

      {formBuka && (
        <Card className="mb-5 max-w-2xl">
          <form onSubmit={tambah} className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium">
                Judul pelatihan
              </label>
              <input
                required
                value={judul}
                onChange={(e) => setJudul(e.target.value)}
                className={inputClass}
                placeholder="Masukkan judul pelatihan"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                Tanggal Mulai Pelatihan
              </label>
              <input
                required
                type="date"
                value={tanggal}
                onChange={(e) => setTanggal(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                Batas Akhir Pendaftaran
              </label>
              <input
                required
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={tanggalTutupPendaftaran}
                onChange={(e) => setTanggalTutupPendaftaran(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Lokasi</label>
              <input
                required
                value={lokasi}
                onChange={(e) => setLokasi(e.target.value)}
                className={inputClass}
                placeholder="Masukkan lokasi kegiatan"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                Kuota peserta
              </label>
              <input
                required
                min="1"
                type="number"
                value={kuota}
                onChange={(e) => setKuota(e.target.value)}
                className={inputClass}
              />
            </div>

            <button type="submit" className={btnPrimary}>
              Simpan pelatihan
            </button>
          </form>
        </Card>
      )}

      {/* FORM EDIT DATA DATABASE */}
      {editId !== null && (
        <Card className="mb-5 max-w-2xl">
          <h3 className="mb-4 font-semibold">Edit Pelatihan</h3>

          <form onSubmit={simpanEdit} className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium">
                Nama pelatihan
              </label>
              <input
                required
                value={editJudul}
                onChange={(e) => setEditJudul(e.target.value)}
                className={inputClass}
              />
            </div>

            <div></div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                Tanggal mulai
              </label>
              <input
                type="date"
                value={editMulai}
                onChange={(e) => setEditMulai(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                Tanggal selesai
              </label>
              <input
                type="date"
                value={editSelesai}
                onChange={(e) => setEditSelesai(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Lokasi</label>
              <input
                value={editLokasi}
                onChange={(e) => setEditLokasi(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Status</label>
              <select
                value={editStatus}
                onChange={(e) => setEditStatus(e.target.value)}
                className={inputClass}
              >
                <option value="Dibuka">Dibuka</option>
                <option value="Selesai">Selesai</option>
              </select>
            </div>

            <div className="flex gap-2">
              <button type="submit" className={btnPrimary}>
                Simpan Perubahan
              </button>

              <button
                type="button"
                className={btnOutline}
                onClick={() => setEditId(null)}
              >
                Batal
              </button>
            </div>
          </form>
        </Card>
      )}

      {data.length === 0 ? (
        <EmptyState
          icon={CalendarDays}
          title="Belum ada data pelatihan"
          desc="Klik Tambah pelatihan untuk memasukkan informasi kegiatan."
        />
      ) : (
        <div className="space-y-4">
          {data.map((item) => (
            <Card
              key={item.id}
              className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <h3 className="font-semibold text-slate-800">
                  {item.nama_pelatihan || item.judul}
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  <CalendarDays size={15} className="mr-1 inline" />
                  {item.tanggal_mulai || item.tanggal}
                  {item.tanggal_selesai ? ` - ${item.tanggal_selesai}` : ""}
                </p>

                <p className="mt-1 text-sm text-slate-500">{item.lokasi}</p>

                {item.nama_pelatihan ? (
                  <p className="mt-1 text-sm text-slate-500">
                    Status: {item.status}
                  </p>
                ) : (
                  <p className="mt-1 text-sm text-slate-500">
                    Peserta: {item.peserta}/{item.kuota}
                  </p>
                )}
              </div>

              <div className="flex gap-2">
                {item.nama_pelatihan && (
                  <button
                    className={btnOutline}
                    onClick={() => mulaiEdit(item)}
                  >
                    Edit
                  </button>
                )}

                <button
                  className={`${btnOutline} text-rose-600`}
                  onClick={() => hapus(item)}
                >
                  <Trash2 size={16} />
                  Hapus
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}

function KelolaMateri({ data, setData }) {
  const [judul, setJudul] = useState("");
  const [namaFile, setNamaFile] = useState("");
  const [tipe, setTipe] = useState("PPT");
  const [pelatihan, setPelatihan] = useState("");
  const [file, setFile] = useState("");
  const [filterTipe, setFilterTipe] = useState("Semua");
  const [pencarian, setPencarian] = useState("");
  const [notifikasi, setNotifikasi] = useState({
    tampil: false,
    tipe: "",
    pesan: "",
  });
  const [materiAkanDihapus, setMateriAkanDihapus] = useState(null);
  const [sedangMenghapus, setSedangMenghapus] = useState(false);
  const tambah = async (e) => {
    e.preventDefault();

    if (!judul.trim() || !namaFile.trim() || !file.trim()) {
      setNotifikasi({
        tampil: true,
        tipe: "error",
        pesan: "Judul, nama file, dan lokasi file wajib diisi.",
      });
      return;
    }

    try {
      const response = await fetch(`${API_URL}/materi`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          judul: judul.trim(),
          nama_file: namaFile.trim(),
          tipe: tipe,
          kategori: pelatihan.trim() || null,
          file_path: file.trim(),
        }),
      });

      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.message || "Gagal menambahkan materi.");
      }

      const materiBaru = {
        id: hasil.data.id,
        judul: hasil.data.judul,
        namaFile: hasil.data.nama_file,
        tipe: hasil.data.tipe,
        pelatihan: hasil.data.kategori || "",
        file: hasil.data.file_path,
      };

      setData((prev) => [...prev, materiBaru]);

      setJudul("");
      setNamaFile("");
      setTipe("PPT");
      setPelatihan("");
      setFile("");

      setNotifikasi({
        tampil: true,
        tipe: "success",
        pesan: "Materi berhasil ditambahkan!",
      });
    } catch (error) {
      console.error("Gagal menambahkan materi:", error);

      setNotifikasi({
        tampil: true,
        tipe: "error",
        pesan: error.message || "Tidak dapat terhubung ke server.",
      });
    }
  };

  const konfirmasiHapusMateri = async () => {
    if (!materiAkanDihapus) return;

    setSedangMenghapus(true);

    try {
      const response = await fetch(
        `${API_URL}/materi/${materiAkanDihapus.id}`,
        {
          method: "DELETE",
          headers: {
            Accept: "application/json",
          },
        },
      );

      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.message || "Gagal menghapus materi.");
      }

      setData((prev) =>
        prev.filter((item) => item.id !== materiAkanDihapus.id),
      );

      setMateriAkanDihapus(null);

      setNotifikasi({
        tampil: true,
        tipe: "success",
        pesan: "Materi berhasil dihapus!",
      });
    } catch (error) {
      console.error("Gagal menghapus materi:", error);

      setMateriAkanDihapus(null);

      setNotifikasi({
        tampil: true,
        tipe: "error",
        pesan: error.message || "Tidak dapat terhubung ke server.",
      });
    } finally {
      setSedangMenghapus(false);
    }
  };
  const ikonMateri = (tipe) => {
    if (tipe === "Video") return Play;
    if (tipe === "Kuis") return Gamepad2;
    if (tipe === "PPT") return Presentation;
    return FileText;
  };

  const warnaMateri = (tipe) => {
    if (tipe === "Video") return "bg-emerald-50 text-emerald-600";
    if (tipe === "Kuis") return "bg-orange-50 text-orange-600";
    if (tipe === "PPT") return "bg-blue-50 text-blue-600";

    return "bg-violet-50 text-violet-600";
  };

  const daftarFilter = ["Semua", "PPT", "Modul", "Video", "Kuis"];

  const hasil = data.filter((item) => {
    const cocokTipe = filterTipe === "Semua" || item.tipe === filterTipe;

    const cocokCari = `${item.judul} ${item.namaFile} ${item.pelatihan}`
      .toLowerCase()
      .includes(pencarian.toLowerCase());

    return cocokTipe && cocokCari;
  });

  const statistik = [
    {
      label: "Total Materi",
      jumlah: data.length,
      icon: BookOpen,
      warna: "bg-blue-50 text-blue-600",
    },
    {
      label: "Slide / Presentasi",
      jumlah: data.filter((m) => m.tipe === "PPT").length,
      icon: Presentation,
      warna: "bg-indigo-50 text-indigo-600",
    },
    {
      label: "Modul",
      jumlah: data.filter((m) => m.tipe === "Modul").length,
      icon: FileText,
      warna: "bg-violet-50 text-violet-600",
    },
    {
      label: "Video & Kuis",
      jumlah: data.filter((m) => m.tipe === "Video" || m.tipe === "Kuis")
        .length,
      icon: Play,
      warna: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <div className="space-y-6">
      <SectionTitle
        title="Kelola Materi Pelatihan"
        desc="Kelola slide, modul, video, dan kuis pembelajaran guru."
      />

      {/* Statistik Materi */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statistik.map((item) => {
          const Icon = item.icon;

          return (
            <Card key={item.label} className="flex items-center gap-4">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.warna}`}
              >
                <Icon size={23} />
              </div>

              <div>
                <p className="text-2xl font-bold text-slate-800">
                  {item.jumlah}
                </p>
                <p className="text-sm text-slate-500">{item.label}</p>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Form Tambah Materi */}
      <Card>
        <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Plus size={23} />
          </div>

          <div>
            <h3 className="font-semibold text-slate-800">Tambah Materi Baru</h3>
            <p className="text-xs text-slate-500">
              Lengkapi informasi materi pelatihan.
            </p>
          </div>
        </div>

        <form
          onSubmit={tambah}
          className="grid grid-cols-1 gap-4 md:grid-cols-2"
        >
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Judul Materi
            </label>

            <input
              required
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
              className={inputClass}
              placeholder="Masukkan judul materi"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Nama File
            </label>

            <input
              required
              value={namaFile}
              onChange={(e) => setNamaFile(e.target.value)}
              className={inputClass}
              placeholder="Contoh: materi.pptx"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Jenis Materi
            </label>

            <select
              value={tipe}
              onChange={(e) => setTipe(e.target.value)}
              className={inputClass}
            >
              <option value="PPT">Slide / Presentasi</option>
              <option value="Modul">Modul</option>
              <option value="Video">Video</option>
              <option value="Kuis">Kuis Interaktif</option>
              <option value="Lainnya">Lainnya</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Kategori Materi
            </label>

            <input
              value={pelatihan}
              onChange={(e) => setPelatihan(e.target.value)}
              className={inputClass}
              placeholder="Contoh: Generative AI"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Lokasi File
            </label>

            <input
              required
              value={file}
              onChange={(e) => setFile(e.target.value)}
              className={inputClass}
              placeholder="/materi/nama-file.pptx"
            />

            <p className="mt-2 text-xs text-slate-500">
              Masukkan lokasi file yang tersedia di folder public.
            </p>
          </div>

          <div className="md:col-span-2">
            <button type="submit" className={btnPrimary}>
              <Plus size={17} />
              Tambah Materi
            </button>
          </div>
        </form>
      </Card>

      {/* Daftar Materi */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-bold text-slate-800">Daftar Materi</h3>

          <p className="mt-1 text-sm text-slate-500">
            {data.length} materi tersedia di EDUSHARE.
          </p>
        </div>

        {/* Pencarian */}
        <Card>
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              value={pencarian}
              onChange={(e) => setPencarian(e.target.value)}
              placeholder="Cari judul atau nama file materi..."
              className={`${inputClass} pl-10`}
            />
          </div>

          {/* Filter Jenis */}
          <div className="mt-4 flex flex-wrap gap-2">
            {daftarFilter.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilterTipe(item)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  filterTipe === item
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </Card>

        {/* Kartu Materi */}
        {hasil.length === 0 ? (
          <EmptyState
            icon={BookOpen}
            title="Materi tidak ditemukan"
            desc="Coba ubah kata kunci atau pilihan filter."
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            {hasil.map((item) => {
              const Icon = ikonMateri(item.tipe);

              return (
                <Card
                  key={item.id}
                  className="flex min-w-0 flex-col transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${warnaMateri(item.tipe)}`}
                    >
                      <Icon size={23} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="break-words font-semibold text-slate-800">
                        {item.judul}
                      </h3>

                      <div className="mt-2 flex flex-wrap gap-2">
                        <Badge>{item.tipe}</Badge>
                        <Badge>{item.pelatihan}</Badge>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="rounded-lg p-2 text-rose-500 transition hover:bg-rose-50"
                      aria-label={`Hapus ${item.judul}`}
                      title="Hapus materi"
                      onClick={() => setMateriAkanDihapus(item)}
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>

                  <div className="mt-4 rounded-lg bg-slate-50 p-3">
                    <p className="break-all text-xs text-slate-600">
                      <FileText size={14} className="mr-1 inline" />
                      {item.namaFile || item.file}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tipe === "Video" ? (
                      <a
                        href={item.file}
                        target="_blank"
                        rel="noreferrer"
                        className={btnPrimary}
                      >
                        <Play size={16} />
                        Putar Video
                        <ExternalLink size={14} />
                      </a>
                    ) : (
                      <a
                        href={item.file}
                        target="_blank"
                        rel="noreferrer"
                        className={btnPrimary}
                      >
                        <ExternalLink size={16} />
                        {item.tipe === "Kuis" ? "Buka Kuis" : "Buka Materi"}
                      </a>
                    )}

                    <a
                      href={item.file}
                      download={
                        item.tipe === "Kuis" ? undefined : item.namaFile
                      }
                      className={btnOutline}
                    >
                      Unduh File
                    </a>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      <p className="text-xs leading-5 text-slate-500">
        File harus tersedia di folder public/materi. Formulir ini mencatat
        lokasi file, bukan mengunggah file secara langsung ke server.
      </p>
      {materiAkanDihapus && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-50">
              <Trash2 size={30} className="text-rose-600" />
            </div>

            <div className="mt-4 text-center">
              <h3 className="text-xl font-bold text-slate-800">
                Hapus Materi?
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                Apakah Anda yakin ingin menghapus materi{" "}
                <span className="font-semibold text-slate-800">
                  {materiAkanDihapus.judul}
                </span>
                ?
              </p>
              <p className="mt-2 text-xs text-rose-500"></p>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                disabled={sedangMenghapus}
                onClick={() => setMateriAkanDihapus(null)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
              >
                Batal
              </button>

              <button
                type="button"
                disabled={sedangMenghapus}
                onClick={konfirmasiHapusMateri}
                className="flex-1 rounded-xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-rose-700 disabled:opacity-50"
              >
                {sedangMenghapus ? "Menghapus..." : "Ya, Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}
      {notifikasi.tampil && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-2xl">
            <div
              className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full ${
                notifikasi.tipe === "success"
                  ? "bg-green-100 text-green-600"
                  : "bg-red-100 text-red-600"
              }`}
            >
              <span className="text-3xl">
                {notifikasi.tipe === "success" ? "✓" : "!"}
              </span>
            </div>

            <h3 className="mb-2 text-lg font-bold text-gray-800">
              {notifikasi.tipe === "success"
                ? "Berhasil!"
                : "Terjadi Kesalahan"}
            </h3>

            <p className="mb-6 text-sm text-gray-600">{notifikasi.pesan}</p>

            <button
              onClick={() =>
                setNotifikasi({ tampil: false, tipe: "", pesan: "" })
              }
              className="rounded-lg bg-blue-600 px-6 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function KelolaKarya({ data, setData }) {
  const [fileZip, setFileZip] = useState(null);
  const [loadingImport, setLoadingImport] = useState(false);
  const [pesan, setPesan] = useState("");
  const [sedangMemproses, setSedangMemproses] = useState(null);
  const token = sessionStorage.getItem("edushare_token");

  const imporKarya = async () => {
    if (!fileZip) {
      setPesan("Silakan pilih file ZIP terlebih dahulu.");
      return;
    }

    setLoadingImport(true);
    setPesan("");

    try {
      const formData = new FormData();
      formData.append("zip_file", fileZip);

      const response = await fetch(`${API_URL}/hasil-karya/import`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });
      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.message || "Impor karya gagal.");
      }

      const responseData = await fetch(`${API_URL}/hasil-karya`, {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const dataKarya = await responseData.json();

      if (!responseData.ok) {
        throw new Error(dataKarya.message || "Gagal memperbarui daftar karya.");
      }

      setData(Array.isArray(dataKarya) ? dataKarya : dataKarya.data || []);
      setFileZip(null);
      setPesan(`Berhasil mengimpor ${hasil.jumlah_file} file karya peserta.`);
    } catch (error) {
      setPesan(error.message || "Impor karya gagal.");
    } finally {
      setLoadingImport(false);
    }
  };

  const ubahStatus = async (id, status) => {
    setSedangMemproses(id);

    try {
      const response = await fetch(`${API_URL}/hasil-karya/${id}/status`, {
        method: "PUT",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.message || "Gagal mengubah status karya.");
      }

      const karyaDiperbarui = hasil.data || hasil;
      setData((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, ...karyaDiperbarui } : item,
        ),
      );
      setPesan("Status karya berhasil diperbarui.");
    } catch (error) {
      setPesan(error.message || "Tidak dapat mengubah status karya.");
    } finally {
      setSedangMemproses(null);
    }
  };

  const unduhKarya = async (id, namaFile) => {
    try {
      const response = await fetch(`${API_URL}/hasil-karya/${id}/download`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const hasil = await response.json().catch(() => ({}));
        throw new Error(hasil.message || "Gagal mengunduh file.");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = namaFile || "hasil-karya";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      setPesan(error.message || "Tidak dapat mengunduh file.");
    }
  };

  return (
    <div className="space-y-5">
      <SectionTitle
        title="Kelola Hasil Karya"
        desc="Tinjau hasil karya peserta sebelum dipublikasikan."
      />
      <Card>
        <h3 className="font-semibold text-slate-800">Impor Karya Peserta</h3>
        <p className="mt-1 text-sm text-slate-500">
          Pilih file ZIP yang berisi kumpulan hasil karya peserta.
        </p>
        <input
          type="file"
          accept=".zip"
          className="mt-4 block w-full text-sm text-slate-600"
          onChange={(e) => {
            setFileZip(e.target.files[0] || null);
            setPesan("");
          }}
        />
        <button
          type="button"
          onClick={imporKarya}
          disabled={loadingImport}
          className={`${btnPrimary} mt-4`}
        >
          <Upload size={16} />
          {loadingImport ? "Mengimpor..." : "Impor File ZIP"}
        </button>
      </Card>

      {pesan && (
        <div className="flex items-center justify-between gap-3 rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
          <p>{pesan}</p>
          <button
            type="button"
            onClick={() => setPesan("")}
            className="font-semibold"
          >
            Tutup
          </button>
        </div>
      )}

      {data.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Belum ada hasil karya"
          desc="Hasil karya yang dikirim peserta akan ditampilkan di sini."
        />
      ) : (
        <div className="space-y-4">
          {data.map((item) => (
            <Card key={item.id}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <h3 className="font-semibold text-slate-800">{item.judul}</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Pengirim:{" "}
                    {item.user?.name ||
                      item.nama_peserta ||
                      item.nama_pemilik ||
                      "Tidak diketahui"}
                  </p>
                  {item.deskripsi && (
                    <p className="mt-2 text-sm text-slate-600">
                      {item.deskripsi}
                    </p>
                  )}
                  <p className="mt-2 break-all text-xs text-slate-500">
                    File: {item.nama_file}
                  </p>
                  <div className="mt-3">
                    <Badge success={item.status === "Disetujui"}>
                      {item.status}
                    </Badge>
                  </div>
                  {item.catatan_admin && (
                    <p className="mt-2 text-sm text-slate-500">
                      Catatan: {item.catatan_admin}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  className={btnOutline}
                  onClick={() => unduhKarya(item.id, item.nama_file)}
                >
                  <FileText size={16} />
                  Unduh File
                </button>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 border-t border-storm-100 pt-4">
                <button
                  type="button"
                  className={btnPrimary}
                  disabled={
                    item.status === "Disetujui" || sedangMemproses === item.id
                  }
                  onClick={() => ubahStatus(item.id, "Disetujui")}
                >
                  <CheckCircle2 size={16} />
                  {sedangMemproses === item.id ? "Memproses..." : "Setujui"}
                </button>
                <button
                  type="button"
                  className={btnOutline}
                  disabled={
                    item.status === "Ditolak" || sedangMemproses === item.id
                  }
                  onClick={() => ubahStatus(item.id, "Ditolak")}
                >
                  Tolak Karya
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function KelolaBerita({ data, setData }) {
  const [judul, setJudul] = useState("");
  const [isi, setIsi] = useState("");

  const tambah = (e) => {
    e.preventDefault();
    if (!judul.trim() || !isi.trim()) return;

    setData((prev) => [
      {
        id: Date.now(),
        judul: judul.trim(),
        isi: isi.trim(),
        tanggal: new Date().toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
      },
      ...prev,
    ]);

    setJudul("");
    setIsi("");
  };

  return (
    <>
      <SectionTitle
        title="Kelola Berita"
        desc="Tambahkan informasi dan berita kegiatan pelatihan."
      />

      <Card className="mb-5 max-w-2xl">
        <form onSubmit={tambah} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">
              Judul berita
            </label>
            <input
              required
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
              className={inputClass}
              placeholder="Masukkan judul berita"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Isi berita</label>
            <textarea
              required
              rows={4}
              value={isi}
              onChange={(e) => setIsi(e.target.value)}
              className={inputClass}
              placeholder="Tuliskan informasi kegiatan"
            />
          </div>

          <button type="submit" className={btnPrimary}>
            <Plus size={16} />
            Tambah berita
          </button>
        </form>
      </Card>

      {data.length === 0 ? (
        <EmptyState
          icon={Newspaper}
          title="Belum ada berita"
          desc="Berita yang ditambahkan akan ditampilkan di sini."
        />
      ) : (
        <div className="space-y-4">
          {data.map((item) => (
            <Card key={item.id}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-slate-800">{item.judul}</h3>
                  <p className="mt-1 text-xs text-slate-500">{item.tanggal}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {item.isi}
                  </p>
                </div>

                <button
                  className="rounded-lg p-2 text-rose-600 hover:bg-rose-50"
                  aria-label={`Hapus berita ${item.judul}`}
                  onClick={() =>
                    setData((prev) => prev.filter((b) => b.id !== item.id))
                  }
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}

function KelolaTestimoni() {
  const [daftar, setDaftar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sedangMenghapus, setSedangMenghapus] = useState(false);
  const [testimoniAkanDihapus, setTestimoniAkanDihapus] = useState(null);
  const [notifikasi, setNotifikasi] = useState({
    tampil: false,
    tipe: "",
    pesan: "",
  });

  const ambilTestimoni = async () => {
    try {
      const token = sessionStorage.getItem("edushare_token");

      const response = await fetch(`${API_URL}/testimoni`, {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.message || "Gagal mengambil data testimoni.");
      }

      setDaftar(hasil.data || []);
    } catch (error) {
      setNotifikasi({
        tampil: true,
        tipe: "error",
        pesan: error.message || "Tidak dapat terhubung ke server.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    ambilTestimoni();
  }, []);

  const hapusTestimoni = async () => {
    if (!testimoniAkanDihapus) return;

    try {
      setSedangMenghapus(true);
      const token = sessionStorage.getItem("edushare_token");

      const response = await fetch(
        `${API_URL}/testimoni/${testimoniAkanDihapus.id}`,
        {
          method: "DELETE",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.message || "Gagal menghapus testimoni.");
      }

      setDaftar((prev) =>
        prev.filter((item) => item.id !== testimoniAkanDihapus.id),
      );
      setTestimoniAkanDihapus(null);

      setNotifikasi({
        tampil: true,
        tipe: "success",
        pesan: hasil.message || "Testimoni berhasil dihapus.",
      });
    } catch (error) {
      setTestimoniAkanDihapus(null);
      setNotifikasi({
        tampil: true,
        tipe: "error",
        pesan: error.message || "Tidak dapat terhubung ke server.",
      });
    } finally {
      setSedangMenghapus(false);
    }
  };

  return (
    <>
      <SectionTitle
        title="Kelola Testimoni Peserta"
        desc="Lihat testimoni yang dibagikan guru setelah mengikuti pelatihan."
      />

      {loading ? (
        <Card>
          <p className="text-center text-sm text-slate-500">
            Sedang mengambil data testimoni...
          </p>
        </Card>
      ) : daftar.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Belum ada testimoni"
          desc="Testimoni yang dikirim oleh guru akan ditampilkan di sini."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {daftar.map((item) => (
            <Card key={item.id}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <Heart size={23} className="text-storm-500" />
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    “{item.isi}”
                  </p>
                  <p className="mt-4 text-sm font-semibold text-slate-800">
                    {item.nama || item.user?.name || "Guru"}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {item.created_at
                      ? new Date(item.created_at).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })
                      : ""}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setTestimoniAkanDihapus(item)}
                  title="Hapus testimoni"
                  className="shrink-0 rounded-lg p-2 text-rose-600 transition hover:bg-rose-50"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {testimoniAkanDihapus && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-50">
              <Trash2 size={30} className="text-rose-600" />
            </div>

            <div className="mt-4 text-center">
              <h3 className="text-xl font-bold text-slate-800">
                Hapus Testimoni?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                Apakah Anda yakin ingin menghapus testimoni dari{" "}
                <b>{testimoniAkanDihapus.nama || "Guru"}</b>?
              </p>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                disabled={sedangMenghapus}
                onClick={() => setTestimoniAkanDihapus(null)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={sedangMenghapus}
                onClick={hapusTestimoni}
                className="flex-1 rounded-xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white hover:bg-rose-700 disabled:opacity-50"
              >
                {sedangMenghapus ? "Menghapus..." : "Ya, Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}

      {notifikasi.tampil && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-2xl">
            <div
              className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${
                notifikasi.tipe === "success"
                  ? "bg-emerald-50 text-emerald-600"
                  : "bg-rose-50 text-rose-600"
              }`}
            >
              {notifikasi.tipe === "success" ? (
                <CheckCircle2 size={36} />
              ) : (
                <X size={36} />
              )}
            </div>
            <h3 className="mt-4 text-xl font-bold text-slate-800">
              {notifikasi.tipe === "success"
                ? "Berhasil!"
                : "Terjadi Kesalahan"}
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              {notifikasi.pesan}
            </p>
            <button
              type="button"
              onClick={() =>
                setNotifikasi({ tampil: false, tipe: "", pesan: "" })
              }
              className="mt-6 w-full rounded-xl bg-storm-500 px-4 py-3 text-sm font-semibold text-white hover:bg-storm-600"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function KelolaSkill() {
  const [daftar, setDaftar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    kategori: "",
    judul: "",
    deskripsi: "",
  });
  const [skillDiedit, setSkillDiedit] = useState(null);
  const [sedangMenyimpan, setSedangMenyimpan] = useState(false);
  const [skillAkanDihapus, setSkillAkanDihapus] = useState(null);
  const [sedangMenghapus, setSedangMenghapus] = useState(false);
  const [notifikasi, setNotifikasi] = useState({
    tampil: false,
    tipe: "",
    pesan: "",
  });

  const ambilSkill = async () => {
    try {
      const token = sessionStorage.getItem("edushare_token");

      const response = await fetch(`${API_URL}/skill`, {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.message || "Gagal mengambil data skill.");
      }

      setDaftar(hasil.data || []);
    } catch (error) {
      setNotifikasi({
        tampil: true,
        tipe: "error",
        pesan: error.message || "Tidak dapat terhubung ke server.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    ambilSkill();
  }, []);

  const ubahForm = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setForm({
      kategori: "",
      judul: "",
      deskripsi: "",
    });
    setSkillDiedit(null);
  };

  const simpanSkill = async (e) => {
    e.preventDefault();

    if (!form.kategori.trim() || !form.judul.trim() || !form.deskripsi.trim()) {
      setNotifikasi({
        tampil: true,
        tipe: "error",
        pesan: "Semua kolom wajib diisi.",
      });
      return;
    }

    try {
      setSedangMenyimpan(true);
      const token = sessionStorage.getItem("edushare_token");
      const sedangEdit = Boolean(skillDiedit);

      const response = await fetch(
        sedangEdit ? `${API_URL}/skill/${skillDiedit.id}` : `${API_URL}/skill`,
        {
          method: sedangEdit ? "PUT" : "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(form),
        },
      );

      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.message || "Gagal menyimpan data skill.");
      }

      resetForm();
      await ambilSkill();

      setNotifikasi({
        tampil: true,
        tipe: "success",
        pesan:
          hasil.message ||
          (sedangEdit
            ? "Informasi skill berhasil diperbarui."
            : "Informasi skill berhasil ditambahkan."),
      });
    } catch (error) {
      setNotifikasi({
        tampil: true,
        tipe: "error",
        pesan: error.message || "Tidak dapat terhubung ke server.",
      });
    } finally {
      setSedangMenyimpan(false);
    }
  };

  const editSkill = (item) => {
    setSkillDiedit(item);
    setForm({
      kategori: item.kategori || "",
      judul: item.judul || "",
      deskripsi: item.deskripsi || "",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const hapusSkill = async () => {
    if (!skillAkanDihapus) return;

    try {
      setSedangMenghapus(true);
      const token = sessionStorage.getItem("edushare_token");

      const response = await fetch(`${API_URL}/skill/${skillAkanDihapus.id}`, {
        method: "DELETE",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.message || "Gagal menghapus informasi skill.");
      }

      setDaftar((prev) =>
        prev.filter((item) => item.id !== skillAkanDihapus.id),
      );
      setSkillAkanDihapus(null);

      setNotifikasi({
        tampil: true,
        tipe: "success",
        pesan: hasil.message || "Informasi skill berhasil dihapus.",
      });
    } catch (error) {
      setSkillAkanDihapus(null);
      setNotifikasi({
        tampil: true,
        tipe: "error",
        pesan: error.message || "Tidak dapat terhubung ke server.",
      });
    } finally {
      setSedangMenghapus(false);
    }
  };

  return (
    <>
      <SectionTitle
        title="Pengembangan Skill"
        desc="Kelola informasi dan topik pengembangan keterampilan yang dapat dipelajari oleh guru."
      />

      {/* FORM TAMBAH DAN EDIT */}
      <Card>
        <div className="mb-5">
          <h3 className="text-lg font-bold text-slate-800">
            {skillDiedit ? "Edit Informasi Skill" : "Tambah Informasi Skill"}
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Isi informasi keterampilan yang ingin ditampilkan kepada guru.
          </p>
        </div>

        <form onSubmit={simpanSkill} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Kategori
            </label>
            <input
              type="text"
              name="kategori"
              value={form.kategori}
              onChange={ubahForm}
              placeholder="Contoh: Teknologi Pembelajaran"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-storm-500 focus:ring-2 focus:ring-storm-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Judul Skill
            </label>
            <input
              type="text"
              name="judul"
              value={form.judul}
              onChange={ubahForm}
              placeholder="Masukkan judul pengembangan skill"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-storm-500 focus:ring-2 focus:ring-storm-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Deskripsi
            </label>
            <textarea
              name="deskripsi"
              value={form.deskripsi}
              onChange={ubahForm}
              rows={4}
              placeholder="Jelaskan informasi pengembangan skill..."
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-storm-500 focus:ring-2 focus:ring-storm-100"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={sedangMenyimpan}
              className="rounded-xl bg-storm-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-storm-600 disabled:opacity-50"
            >
              {sedangMenyimpan
                ? "Menyimpan..."
                : skillDiedit
                  ? "Simpan Perubahan"
                  : "Tambah Skill"}
            </button>

            {skillDiedit && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Batal Edit
              </button>
            )}
          </div>
        </form>
      </Card>

      {/* DAFTAR SKILL */}
      <div className="mb-4 mt-7">
        <h3 className="text-lg font-bold text-slate-800">
          Daftar Informasi Skill
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Informasi yang sudah ditambahkan dan ditampilkan kepada guru.
        </p>
      </div>

      {loading ? (
        <Card>
          <p className="text-center text-sm text-slate-500">
            Sedang mengambil data skill...
          </p>
        </Card>
      ) : daftar.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="Belum ada informasi skill"
          desc="Tambahkan informasi pengembangan skill melalui formulir di atas."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {daftar.map((item) => (
            <Card key={item.id}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <span className="inline-flex rounded-lg bg-storm-100 px-3 py-1.5 text-xs font-semibold text-storm-700">
                    {item.kategori}
                  </span>
                  <h3 className="mt-3 font-semibold text-slate-800">
                    {item.judul}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {item.deskripsi}
                  </p>
                </div>

                <div className="flex shrink-0 gap-1">
                  <button
                    type="button"
                    onClick={() => editSkill(item)}
                    title="Edit skill"
                    className="rounded-lg p-2 text-storm-600 transition hover:bg-storm-50"
                  >
                    <FileText size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSkillAkanDihapus(item)}
                    title="Hapus skill"
                    className="rounded-lg p-2 text-rose-600 transition hover:bg-rose-50"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* KONFIRMASI HAPUS */}
      {skillAkanDihapus && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-50">
              <Trash2 size={30} className="text-rose-600" />
            </div>

            <div className="mt-4 text-center">
              <h3 className="text-xl font-bold text-slate-800">
                Hapus Informasi Skill?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                Apakah Anda yakin ingin menghapus{" "}
                <b>{skillAkanDihapus.judul}</b>?
              </p>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                disabled={sedangMenghapus}
                onClick={() => setSkillAkanDihapus(null)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={sedangMenghapus}
                onClick={hapusSkill}
                className="flex-1 rounded-xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white hover:bg-rose-700 disabled:opacity-50"
              >
                {sedangMenghapus ? "Menghapus..." : "Ya, Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* NOTIFIKASI */}
      {notifikasi.tampil && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-2xl">
            <div
              className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${
                notifikasi.tipe === "success"
                  ? "bg-emerald-50 text-emerald-600"
                  : "bg-rose-50 text-rose-600"
              }`}
            >
              {notifikasi.tipe === "success" ? (
                <CheckCircle2 size={36} />
              ) : (
                <X size={36} />
              )}
            </div>
            <h3 className="mt-4 text-xl font-bold text-slate-800">
              {notifikasi.tipe === "success"
                ? "Berhasil!"
                : "Terjadi Kesalahan"}
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              {notifikasi.pesan}
            </p>
            <button
              type="button"
              onClick={() =>
                setNotifikasi({ tampil: false, tipe: "", pesan: "" })
              }
              className="mt-6 w-full rounded-xl bg-storm-500 px-4 py-3 text-sm font-semibold text-white hover:bg-storm-600"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function EvaluasiAdmin({ data, pendaftaran = [], pelatihan = [] }) {
  const [evaluasiDipilih, setEvaluasiDipilih] = useState(null);

  const pertanyaan = [
    "Saya belajar hal baru setelah mengikuti pelatihan ini.",
    "Pengetahuan dan keterampilan saya bertambah setelah mengikuti pelatihan ini.",
    "Pengalaman yang diperoleh dari pelatihan dapat diimplementasikan dalam pengembangan bahan ajar di mata pelajaran yang saya ampu.",
    "Materi pelatihan relevan dan mendukung pekerjaan saya sebagai guru di SMK.",
    "Secara umum pelatihan dilaksanakan dengan baik.",
    "Secara umum, pemateri menggunakan waktu dengan baik selama pelatihan berlangsung.",
    "Pemateri memiliki pengetahuan yang baik terkait subjek pelatihan.",
    "Pemateri mengorganisasi sesi pelatihan dengan baik.",
    "Pemateri mempersiapkan materi dengan baik.",
    "Pemateri menyampaikan materi dengan baik dan mudah dipahami.",
    "Pemateri dan tim responsif terhadap pertanyaan peserta.",
    "Pemateri mampu menghadirkan lingkungan pembelajaran/pelatihan dengan baik.",
    "Fasilitas pelatihan dipersiapkan dengan baik.",
  ];

  const aspek = [
    { nama: "Kesesuaian materi", indeks: [2, 3] },
    { nama: "Penyampaian narasumber", indeks: [6, 7, 8, 9, 10, 11] },
    { nama: "Fasilitas pelatihan", indeks: [12] },
    { nama: "Manfaat pelatihan", indeks: [0, 1] },
    { nama: "Pengelolaan kegiatan", indeks: [4, 5] },
  ];

  const hitungRataRata = (indeks, respons = data) => {
    const nilai = respons.flatMap((item) =>
      indeks
        .map((i) => Number(item[`penilaian_${i + 1}`] || 0))
        .filter((n) => n > 0 && n <= 5),
    );

    return nilai.length ? nilai.reduce((a, b) => a + b, 0) / nilai.length : 0;
  };

  const semuaNilai = data.flatMap((item) =>
    pertanyaan
      .map((_, i) => Number(item[`penilaian_${i + 1}`] || 0))
      .filter((n) => n > 0 && n <= 5),
  );

  const rataRata = semuaNilai.length
    ? (semuaNilai.reduce((a, b) => a + b, 0) / semuaNilai.length).toFixed(2)
    : "0.00";

  const daftarPelatihan = pelatihan.filter((item) =>
    data.some(
      (evaluasi) =>
        String(evaluasi.pelatihan_id ?? evaluasi.pelatihan?.id) ===
        String(item.id),
    ),
  );

  const nilaiAspek = aspek.map((item) => ({
    ...item,
    nilai: hitungRataRata(item.indeks),
  }));

  const nilaiGrafik = nilaiAspek.map((item) => ({
    ...item,
    tinggi: (item.nilai / 5) * 100,
  }));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <SectionTitle
          title="Evaluasi Kegiatan"
          desc="Pantau hasil penilaian dan masukan guru terhadap kegiatan pelatihan."
        />
        <Badge success>Dashboard Admin</Badge>
      </div>

      {/* RINGKASAN */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Card>
          <p className="text-sm text-slate-500">Total Respons</p>
          <h3 className="mt-1 text-3xl font-bold text-slate-800">
            {data.length}
          </h3>
          <p className="mt-1 text-xs text-slate-500">Guru mengisi evaluasi</p>
        </Card>

        <Card>
          <p className="text-sm text-slate-500">Rata-rata Penilaian</p>
          <h3 className="mt-1 text-3xl font-bold text-slate-800">
            {rataRata}/5
          </h3>
          <p className="mt-1 text-xs text-slate-500">Dari seluruh respons</p>
        </Card>
      </div>

      {/* INFORMASI PELATIHAN */}
      {daftarPelatihan.length > 0 ? (
        daftarPelatihan.map((item) => {
          const idPelatihan = String(item.id);

          const jumlahRespons = data.filter(
            (e) => String(e.pelatihan_id ?? e.pelatihan?.id) === idPelatihan,
          ).length;

          const jumlahPeserta = pendaftaran.filter(
            (p) =>
              String(p.pelatihan_id ?? p.pelatihan?.id) === idPelatihan &&
              p.status !== "Dibatalkan",
          ).length;

          const persentase = jumlahPeserta
            ? Math.min(100, Math.round((jumlahRespons / jumlahPeserta) * 100))
            : 0;

          return (
            <Card key={item.id}>
              <h3 className="font-semibold text-slate-800">
                {item.nama_pelatihan}
              </h3>

              <div className="mt-3 flex justify-between gap-3 text-xs text-slate-500">
                <span>
                  {jumlahPeserta > 0
                    ? `${jumlahRespons} dari ${jumlahPeserta} peserta`
                    : `${jumlahRespons} respons`}
                </span>
                <span className="font-semibold text-slate-800">
                  {jumlahPeserta > 0 ? `${persentase}%` : "-"}
                </span>
              </div>

              <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-green-600 transition-all"
                  style={{ width: `${persentase}%` }}
                />
              </div>

              <p className="mt-2 text-xs text-slate-500">
                Tingkat pengisian evaluasi
              </p>
            </Card>
          );
        })
      ) : (
        <Card>
          <p className="text-sm font-medium text-slate-700">
            Belum ada data pelatihan yang memiliki evaluasi.
          </p>
        </Card>
      )}

      {/* REKAPITULASI */}
      <section>
        <h3 className="font-semibold text-slate-800">Rekapitulasi Penilaian</h3>
        <p className="mt-1 text-xs text-slate-500">
          Rata-rata berdasarkan aspek evaluasi
        </p>

        <div className="mt-4 space-y-4">
          {nilaiAspek.map((item) => (
            <div key={item.nama}>
              <div className="mb-2 flex justify-between gap-3 text-sm">
                <span className="font-medium text-slate-700">{item.nama}</span>
                <span className="font-semibold text-slate-800">
                  {item.nilai.toFixed(1)}/5
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-green-600"
                  style={{ width: `${(item.nilai / 5) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GRAFIK */}
      <Card>
        <h3 className="font-semibold text-slate-800">Grafik Hasil Penilaian</h3>
        <p className="mt-1 text-xs text-slate-500">
          Visualisasi rata-rata penilaian per aspek.
        </p>

        <div className="mt-7 flex h-64 gap-2">
          <div className="flex flex-col justify-between pb-7 text-right text-xs text-slate-500">
            <span>5/5</span>
            <span>3.75/5</span>
            <span>2.5/5</span>
            <span>1.25/5</span>
            <span>0/5</span>
          </div>

          <div className="relative flex flex-1 items-end justify-around border-b border-slate-200">
            <div className="absolute inset-0 flex flex-col justify-between pb-7">
              {[0, 1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="border-t border-dashed border-slate-100"
                />
              ))}
            </div>

            {nilaiGrafik.map((item) => (
              <div
                key={item.nama}
                className="relative z-10 flex h-full min-w-0 flex-1 flex-col items-center justify-end px-1"
              >
                <div
                  className="w-full max-w-20 rounded-t-lg bg-blue-500 transition-all"
                  style={{
                    height: `${item.tinggi}%`,
                    minHeight: item.nilai > 0 ? "4px" : "0px",
                  }}
                  title={`${item.nama}: ${item.nilai.toFixed(2)}/5`}
                />

                <span className="mt-2 min-h-7 text-center text-[10px] leading-3 text-slate-600 sm:text-xs">
                  {item.nama
                    .replace("Kesesuaian materi", "Materi")
                    .replace("Penyampaian narasumber", "Narasumber")
                    .replace("Fasilitas pelatihan", "Fasilitas")
                    .replace("Manfaat pelatihan", "Manfaat")
                    .replace("Pengelolaan kegiatan", "Pengelolaan")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <p className="text-xs text-slate-500">
        *Nilai rekapitulasi dan grafik dihitung berdasarkan jawaban evaluasi
        yang tersimpan di database.
      </p>

      {/* MODAL DETAIL */}
      {evaluasiDipilih && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-900/50 p-4">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex justify-between border-b pb-4">
              <div>
                <h3 className="font-bold text-slate-800">
                  Detail Evaluasi Guru
                </h3>
              </div>
              <button
                onClick={() => setEvaluasiDipilih(null)}
                className="rounded-lg p-2 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <h4 className="mb-3 mt-5 font-semibold">Hasil Penilaian</h4>

            <div className="space-y-3">
              {pertanyaan.map((soal, index) => (
                <div key={index} className="rounded-xl border p-4">
                  <p className="text-sm text-slate-700">
                    {index + 1}. {soal}
                  </p>
                  <p className="mt-2 font-semibold text-blue-700">
                    Nilai: {evaluasiDipilih[`penilaian_${index + 1}`] || "-"}/5
                  </p>
                </div>
              ))}
            </div>

            <h4 className="mb-3 mt-6 font-semibold">Masukan Peserta</h4>

            {[
              ["Materi yang paling menarik", evaluasiDipilih.materi_menarik],
              ["Komentar dan saran", evaluasiDipilih.komentar],
              ["Pelatihan selanjutnya", evaluasiDipilih.pelatihan_selanjutnya],
            ].map(([judul, isi]) => (
              <div key={judul} className="mb-3 rounded-xl border p-4">
                <p className="text-sm font-semibold">{judul}</p>
                <p className="mt-2 whitespace-pre-wrap text-sm text-slate-600">
                  {isi || "-"}
                </p>
              </div>
            ))}

            <button
              onClick={() => setEvaluasiDipilih(null)}
              className={`${btnPrimary} mt-4 w-full`}
            >
              Tutup Detail
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function KelolaSertifikat({ data, guru, pelatihan, setSertifikat }) {
  const [userId, setUserId] = useState("");
  const [pelatihanId, setPelatihanId] = useState("");
  const [nomor, setNomor] = useState("");
  const [tanggal, setTanggal] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [loading, setLoading] = useState(false);
  const [pesan, setPesan] = useState("");
  const [konfirmasi, setKonfirmasi] = useState(null);

  const token = sessionStorage.getItem("edushare_token");

  // PROSES TERBITKAN SERTIFIKAT
  const prosesTerbitkanSertifikat = async () => {
    setLoading(true);
    setPesan("");

    try {
      const response = await fetch(`${API_URL}/sertifikat`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          user_id: userId,
          pelatihan_id: pelatihanId,
          nomor_sertifikat: nomor,
          tanggal_terbit: tanggal,
        }),
      });

      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.message || "Gagal menerbitkan sertifikat.");
      }

      setSertifikat((prev) => [hasil.data, ...prev]);

      setUserId("");
      setPelatihanId("");
      setNomor("");

      setPesan("Sertifikat berhasil diterbitkan dan PDF telah dibuat.");
    } catch (error) {
      setPesan(error.message);
    } finally {
      setLoading(false);
    }
  };

  // MEMBUKA KONFIRMASI TERBITKAN
  const terbitkanSertifikat = (e) => {
    e.preventDefault();
    setKonfirmasi({ jenis: "terbitkan" });
  };

  // PROSES HAPUS SERTIFIKAT
  const prosesHapusSertifikat = async (id) => {
    setLoading(true);
    setPesan("");

    try {
      const response = await fetch(`${API_URL}/sertifikat/${id}`, {
        method: "DELETE",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.message || "Gagal menghapus sertifikat.");
      }

      setSertifikat((prev) => prev.filter((item) => item.id !== id));
      setPesan("Sertifikat berhasil dihapus.");
    } catch (error) {
      setPesan(error.message);
    } finally {
      setLoading(false);
    }
  };

  // MEMBUKA KONFIRMASI HAPUS
  const hapusSertifikat = (id) => {
    setKonfirmasi({ jenis: "hapus", id });
  };

  // MENJALANKAN AKSI SETELAH DIKONFIRMASI
  const jalankanKonfirmasi = async () => {
    const aksi = konfirmasi;
    setKonfirmasi(null);

    if (!aksi) return;

    if (aksi.jenis === "terbitkan") {
      await prosesTerbitkanSertifikat();
    } else if (aksi.jenis === "hapus") {
      await prosesHapusSertifikat(aksi.id);
    }
  };

  return (
    <>
      <SectionTitle
        title="Kelola Sertifikat Peserta"
        desc="Terbitkan dan kelola sertifikat pelatihan guru."
      />

      <Card>
        <h3 className="text-lg font-bold text-slate-800 mb-4">
          Terbitkan Sertifikat Baru
        </h3>

        <form onSubmit={terbitkanSertifikat} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Pilih Guru</label>
            <select
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              required
              className="w-full border rounded-xl p-3"
            >
              <option value="">-- Pilih Guru --</option>
              {guru.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.nama} - {item.email}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Pilih Pelatihan
            </label>
            <select
              value={pelatihanId}
              onChange={(e) => setPelatihanId(e.target.value)}
              required
              className="w-full border rounded-xl p-3"
            >
              <option value="">-- Pilih Pelatihan --</option>
              {pelatihan.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.nama_pelatihan}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Nomor Sertifikat
            </label>
            <input
              type="text"
              value={nomor}
              onChange={(e) => setNomor(e.target.value)}
              placeholder="Contoh: EDU/2026/001"
              required
              className="w-full border rounded-xl p-3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Tanggal Terbit
            </label>
            <input
              type="date"
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              required
              className="w-full border rounded-xl p-3"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-3 rounded-xl font-semibold disabled:opacity-50"
          >
            Terbitkan Sertifikat
          </button>
        </form>

        {pesan && (
          <p className="mt-4 text-sm font-medium text-blue-700">{pesan}</p>
        )}
      </Card>

      <Card>
        <h3 className="text-lg font-bold text-slate-800 mb-4">
          Daftar Sertifikat
        </h3>

        {data.length === 0 ? (
          <p className="text-slate-500 text-sm">
            Belum ada sertifikat yang diterbitkan.
          </p>
        ) : (
          <div className="space-y-3">
            {data.map((item) => (
              <div
                key={item.id}
                className="border rounded-xl p-4 flex flex-wrap justify-between gap-3"
              >
                <div>
                  <p className="font-bold text-slate-800">
                    {item.nama_peserta}
                  </p>
                  <p className="text-sm text-slate-600">
                    {item.judul_pelatihan}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Nomor: {item.nomor_sertifikat}
                  </p>
                  <p className="text-xs text-slate-500">
                    Tanggal terbit: {item.tanggal_terbit}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={loading}
                  onClick={() => hapusSertifikat(item.id)}
                  className="text-red-600 border border-red-200 px-4 py-2 rounded-lg hover:bg-red-50 disabled:opacity-50"
                >
                  Hapus
                </button>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* POP-UP KONFIRMASI */}
      {konfirmasi && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-50">
              {konfirmasi.jenis === "terbitkan" ? (
                <FileText size={30} className="text-orange-600" />
              ) : (
                <Trash2 size={30} className="text-red-600" />
              )}
            </div>

            <h3 className="mt-4 text-center text-xl font-bold text-slate-800">
              {konfirmasi.jenis === "terbitkan"
                ? "Terbitkan Sertifikat?"
                : "Hapus Sertifikat?"}
            </h3>

            <p className="mt-2 text-center text-sm leading-6 text-slate-500">
              {konfirmasi.jenis === "terbitkan"
                ? "Pastikan data guru, pelatihan, dan nomor sertifikat sudah benar. Sertifikat akan diterbitkan dalam bentuk PDF."
                : "Apakah kamu yakin ingin menghapus sertifikat ini? Data dan file PDF sertifikat akan dihapus."}
            </p>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setKonfirmasi(null)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Batal
              </button>

              <button
                type="button"
                onClick={jalankanKonfirmasi}
                className={`flex-1 rounded-xl px-4 py-3 text-sm font-semibold text-white ${
                  konfirmasi.jenis === "terbitkan"
                    ? "bg-blue-700 hover:bg-blue-800"
                    : "bg-red-600 hover:bg-red-700"
                }`}
              >
                {konfirmasi.jenis === "terbitkan"
                  ? "Ya, Terbitkan"
                  : "Ya, Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function DokumentasiAdmin() {
  const [foto, setFoto] = useState([
    {
      id: "dummy-1",
      nama: "Dokumentasi Pelatihan Guru",
      url: "/pelatihan-guru.jpg",
    },
  ]);

  const pilihFoto = (e) => {
    const files = Array.from(e.target.files || []);

    setFoto((prev) => [
      ...prev,
      ...files.map((file) => ({
        id: `${file.name}-${Date.now()}-${Math.random()}`,
        nama: file.name,
        url: URL.createObjectURL(file),
      })),
    ]);

    e.target.value = "";
  };

  return (
    <>
      <SectionTitle
        title="Dokumentasi & Galeri"
        desc="Tambahkan foto kegiatan untuk pratinjau galeri."
      />

      <Card>
        <label className={`${btnPrimary} cursor-pointer`}>
          <Upload size={17} />
          Pilih foto kegiatan
          <input
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            onChange={pilihFoto}
          />
        </label>

        <p className="mt-3 text-xs leading-5 text-slate-500">
          Foto hanya ditampilkan sementara di browser. File belum diunggah ke
          server.
        </p>
      </Card>

      {foto.length === 0 ? (
        <div className="mt-5">
          <EmptyState
            icon={Images}
            title="Belum ada dokumentasi"
            desc="Pilih foto kegiatan untuk menampilkannya di galeri."
          />
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {foto.map((item) => (
            <Card key={item.id}>
              <img
                src={item.url}
                alt={item.nama}
                className="h-44 w-full rounded-lg object-cover"
              />
              <p className="mt-3 break-all text-sm font-medium text-slate-800">
                {item.nama}
              </p>
              <button
                className={`${btnOutline} mt-3 w-full text-rose-600`}
                onClick={() => {
                  URL.revokeObjectURL(item.url);
                  setFoto((prev) => prev.filter((f) => f.id !== item.id));
                }}
              >
                <Trash2 size={16} />
                Hapus foto
              </button>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}

export default function DashboardAdmin({ onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();

  const view =
    Object.keys(routeAdmin).find(
      (key) => routeAdmin[key] === location.pathname,
    ) || "beranda";

  const setView = (key) => {
    navigate(routeAdmin[key] || routeAdmin.beranda);
  };

  useEffect(() => {
    if (!Object.values(routeAdmin).includes(location.pathname)) {
      navigate(routeAdmin.beranda, { replace: true });
    }
  }, [location.pathname, navigate]);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [kelompokTerbuka, setKelompokTerbuka] = useState({});
  const [showLogout, setShowLogout] = useState(false);

  const [guru, setGuru] = useState([]);
  const [pendaftaran, setPendaftaran] = useState([]);
  const [pelatihan, setPelatihan] = useState([]);
  const [evaluasi, setEvaluasi] = useState([]);
  const [evaluasiLoading, setEvaluasiLoading] = useState(true);
  const [evaluasiError, setEvaluasiError] = useState("");
  // MENGAMBIL DATA EVALUASI DARI DATABASE
  useEffect(() => {
    const ambilEvaluasi = async () => {
      try {
        const token = sessionStorage.getItem("edushare_token");

        const response = await fetch(`${API_URL}/evaluasi-pelatihan`, {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        const hasil = await response.json();

        if (!response.ok) {
          throw new Error(hasil.message || "Gagal mengambil data evaluasi.");
        }

        const daftarEvaluasi = Array.isArray(hasil) ? hasil : hasil.data || [];

        setEvaluasi(daftarEvaluasi);
      } catch (error) {
        console.error("Gagal mengambil evaluasi:", error);
        setEvaluasiError(error.message || "Tidak dapat terhubung ke server.");
      } finally {
        setEvaluasiLoading(false);
      }
    };

    ambilEvaluasi();
  }, []);
  useEffect(() => {
    const ambilPelatihan = async () => {
      try {
        const token = sessionStorage.getItem("edushare_token");

        const response = await fetch(`${API_URL}/pelatihan`, {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        });

        if (!response.ok) {
          throw new Error("Gagal mengambil data pelatihan");
        }

        const hasil = await response.json();

        console.log("Respons API Kelola Pelatihan:", hasil);

        const daftarPelatihan = Array.isArray(hasil) ? hasil : hasil.data || [];

        setPelatihan(daftarPelatihan);
      } catch (error) {
        console.error("Gagal mengambil pelatihan:", error);
      }
    };

    ambilPelatihan();
  }, []);
  const [materi, setMateri] = useState([]);
  const [karya, setKarya] = useState([]);
  // MENGAMBIL DATA HASIL KARYA DARI DATABASE
  useEffect(() => {
    const ambilKarya = async () => {
      try {
        const token = sessionStorage.getItem("edushare_token");

        const response = await fetch(`${API_URL}/hasil-karya`, {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        const hasil = await response.json();

        if (!response.ok) {
          throw new Error(hasil.message || "Gagal mengambil data karya.");
        }

        const daftarKarya = Array.isArray(hasil) ? hasil : hasil.data || [];

        setKarya(daftarKarya);
      } catch (error) {
        console.error("Gagal mengambil hasil karya:", error);
      }
    };

    ambilKarya();
  }, []);
  const [berita, setBerita] = useState(initialBerita);
  const [sertifikat, setSertifikat] = useState([]);

  // MENGAMBIL DATA SERTIFIKAT DARI DATABASE
  useEffect(() => {
    const ambilSertifikat = async () => {
      try {
        const token = sessionStorage.getItem("edushare_token");

        const response = await fetch(`${API_URL}/sertifikat`, {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        const hasil = await response.json();

        if (!response.ok) {
          throw new Error(hasil.message || "Gagal mengambil data sertifikat.");
        }

        setSertifikat(hasil.data || []);
      } catch (error) {
        console.error("Gagal mengambil sertifikat:", error);
      }
    };

    ambilSertifikat();
  }, []);

  // MUAT ULANG DATA GURU DAN PELATIHAN SAAT MENU SERTIFIKAT DIBUKA

  // MENGAMBIL DATA GURU DAN PELATIHAN
  useEffect(() => {
    let aktif = true;

    const ambilDataGuruPelatihan = async () => {
      const token = sessionStorage.getItem("edushare_token");

      try {
        const [responseGuru, responsePelatihan] = await Promise.all([
          fetch(`${API_URL}/guru`, {
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${token}`,
            },
          }),
          fetch(`${API_URL}/pelatihan`, {
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${token}`,
            },
          }),
        ]);

        const [hasilGuru, hasilPelatihan] = await Promise.all([
          responseGuru.json(),
          responsePelatihan.json(),
        ]);

        if (!responseGuru.ok) {
          throw new Error(hasilGuru.message || "Gagal mengambil data guru.");
        }

        if (!responsePelatihan.ok) {
          throw new Error(
            hasilPelatihan.message || "Gagal mengambil data pelatihan.",
          );
        }

        const daftarGuru = Array.isArray(hasilGuru)
          ? hasilGuru
          : hasilGuru.data || [];

        const daftarPelatihan = Array.isArray(hasilPelatihan)
          ? hasilPelatihan
          : hasilPelatihan.data || [];

        if (aktif) {
          setGuru(
            daftarGuru.map((item) => ({
              id: item.id,
              nama: item.name || item.nama || "",
              email: item.email || "",
            })),
          );

          setPelatihan(daftarPelatihan);
        }
      } catch (error) {
        console.error("Gagal mengambil Guru dan Pelatihan:", error);
      }
    };

    ambilDataGuruPelatihan();

    return () => {
      aktif = false;
    };
  }, [view]);

  // Mengambil data pendaftaran dari database
  useEffect(() => {
    const ambilPendaftaran = async () => {
      try {
        const token = sessionStorage.getItem("edushare_token");

        const response = await fetch(`${API_URL}/pendaftaran-pelatihan`, {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        const hasil = await response.json();
        console.log("Data Pendaftaran:", hasil);

        setPendaftaran(hasil.data || []);
      } catch (error) {
        console.error("Gagal mengambil pendaftaran:", error);
      }
    };

    ambilPendaftaran();
  }, []);
  const halaman = {
    beranda: (
      <BerandaAdmin
        guru={guru}
        pelatihan={pelatihan}
        materi={materi}
        karya={karya}
        setView={setView}
      />
    ),
    pengguna: <KelolaPengguna data={guru} setData={setGuru} />,
    pendaftaran: (
      <KelolaPendaftaran data={pendaftaran} setData={setPendaftaran} />
    ),
    pelatihan: <KelolaPelatihan data={pelatihan} setData={setPelatihan} />,
    materi: <KelolaMateri data={materi} setData={setMateri} />,
    karya: <KelolaKarya data={karya} setData={setKarya} />,
    berita: <KelolaBerita data={berita} setData={setBerita} />,

    evaluasi: (
      <EvaluasiAdmin
        data={evaluasi}
        loading={evaluasiLoading}
        error={evaluasiError}
        pendaftaran={pendaftaran}
        pelatihan={pelatihan}
      />
    ),

    sertifikat: (
      <KelolaSertifikat
        data={sertifikat}
        guru={guru}
        pelatihan={pelatihan}
        setSertifikat={setSertifikat}
      />
    ),
    galeri: <DokumentasiAdmin />,
    testimoni: <KelolaTestimoni />,
    skill: <KelolaSkill />,
  };

  const judulHalaman =
    menu.find((item) => item.key === view)?.label || "Beranda";

  return (
    <div className="min-h-screen bg-storm-50 text-slate-800">
      {sidebarOpen && (
        <button
          aria-label="Tutup menu"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/30 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-storm-100 bg-white transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex h-[80px] shrink-0 items-center justify-between border-b border-storm-100 px-6">
          <div>
            <h1 className="text-xl font-bold tracking-wide text-slate-800">
              EDUSHARE
            </h1>
            <p className="mt-0.5 text-xs text-slate-500">Portal Admin</p>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 text-slate-600 hover:bg-storm-50 lg:hidden"
            aria-label="Tutup sidebar"
          >
            <X size={21} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-5">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Menu Utama
          </p>

          <nav className="space-y-2" aria-label="Menu admin">
            {/* BERANDA */}
            <button
              onClick={() => {
                setView("beranda");
                setSidebarOpen(false);
              }}
              aria-current={view === "beranda" ? "page" : undefined}
              className={`flex min-h-11 w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left text-sm font-medium transition ${
                view === "beranda"
                  ? "bg-storm-600 text-white shadow-sm"
                  : "text-slate-600 hover:bg-storm-50"
              }`}
            >
              <LayoutDashboard size={19} />
              Beranda
            </button>

            {/* KELOMPOK MENU */}
            {kelompokMenu.map((kelompok) => {
              const Icon = kelompok.icon;

              const terbuka =
                kelompokTerbuka[kelompok.key] || kelompok.items.includes(view);

              return (
                <div key={kelompok.key} className="pt-1">
                  {/* JUDUL KELOMPOK */}
                  <button
                    type="button"
                    onClick={() =>
                      setKelompokTerbuka((prev) => ({
                        ...prev,
                        [kelompok.key]: !terbuka,
                      }))
                    }
                    aria-expanded={terbuka}
                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-left transition ${
                      terbuka
                        ? "bg-storm-50 text-storm-700"
                        : "text-slate-600 hover:bg-storm-50"
                    }`}
                  >
                    <span className="flex items-center gap-3 text-sm font-semibold">
                      <Icon size={19} className="shrink-0" />
                      {kelompok.label}
                    </span>

                    <ChevronDown
                      size={17}
                      className={`shrink-0 transition-transform duration-200 ${
                        terbuka ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* SUBMENU */}
                  {terbuka && (
                    <div className="ml-5 mt-1 space-y-1 border-l-2 border-storm-100 pl-3">
                      {kelompok.items.map((key) => {
                        const item = menu.find(
                          (menuItem) => menuItem.key === key,
                        );

                        if (!item) return null;

                        const SubIcon = item.icon;
                        const aktif = view === item.key;

                        return (
                          <button
                            key={item.key}
                            type="button"
                            onClick={() => {
                              setView(item.key);
                              setSidebarOpen(false);
                            }}
                            aria-current={aktif ? "page" : undefined}
                            className={`flex min-h-10 w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                              aktif
                                ? "bg-storm-600 font-semibold text-white shadow-sm"
                                : "text-slate-600 hover:bg-storm-50 hover:text-storm-700"
                            }`}
                          >
                            <SubIcon size={17} className="shrink-0" />
                            <span>{item.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        <div className="shrink-0 border-t border-storm-100 p-4">
          <button
            onClick={() => setShowLogout(true)}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium text-slate-600 hover:bg-storm-50 hover:text-slate-800"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>

      <div className="min-h-screen lg:pl-[270px]">
        <header className="sticky top-0 z-30 flex h-[80px] items-center justify-between border-b border-storm-100 bg-white/95 px-4 backdrop-blur sm:px-7 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-storm-50 lg:hidden"
              aria-label="Buka menu"
            >
              <Menu size={22} />
            </button>

            <div className="min-w-0">
              <p className="text-sm text-slate-500">Halaman Admin</p>
              <h2 className="truncate font-semibold text-slate-800">
                {judulHalaman}
              </h2>
            </div>
          </div>

          <div className="ml-3 flex shrink-0 items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-storm-100 font-bold text-slate-700">
              A
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-slate-800">Admin</p>
              <p className="text-xs text-slate-500">Administrator</p>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1600px] p-5 sm:p-7 lg:p-9">
          {halaman[view]}

          <footer className="mt-10 border-t border-storm-100 py-5 text-center text-xs leading-5 text-slate-500">
            © 2026 EDUSHARE — Dokumentasi dan Publikasi Hasil Pelatihan Guru
            SMKN 1 Batam
          </footer>
        </main>
      </div>

      {showLogout && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="mb-3 text-lg font-bold text-slate-800">
              Konfirmasi Logout
            </h2>

            <p className="mb-6 text-sm leading-6 text-slate-500">
              Apakah Anda yakin ingin keluar dari akun EDUSHARE?
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowLogout(false)}
                className="flex-1 rounded-lg border border-storm-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-storm-50"
              >
                Batal
              </button>

              <button
                onClick={() => {
                  setShowLogout(false);
                  onLogout?.();
                }}
                className="flex-1 rounded-lg bg-storm-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-storm-600"
              >
                Ya, Keluar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
