
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function GantiPassword() {
  const navigate = useNavigate();

  const [passwordLama, setPasswordLama] = useState("");
  const [passwordBaru, setPasswordBaru] = useState("");
  const [konfirmasiPassword, setKonfirmasiPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (passwordBaru.length < 8) {
      setError("Password baru minimal 8 karakter.");
      return;
    }

    if (passwordBaru !== konfirmasiPassword) {
      setError("Konfirmasi password baru tidak sama.");
      return;
    }

    setLoading(true);

    try {
      const token = sessionStorage.getItem("edushare_token");

      const response = await fetch(
        "http://127.0.0.1:8000/api/ganti-password",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            password_lama: passwordLama,
            password_baru: passwordBaru,
            password_baru_confirmation: konfirmasiPassword,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.errors?.password_lama?.[0] ||
          data.errors?.password_baru?.[0] ||
          data.message ||
          "Gagal mengganti password."
        );
      }

      // Perbarui status pengguna di sessionStorage
      const user = JSON.parse(
        sessionStorage.getItem("user") || "{}"
      );

      user.harus_ganti_password = false;

      sessionStorage.setItem("user", JSON.stringify(user));

      setSuccess("Password berhasil diperbarui!");

      // Arahkan ke Dashboard Guru
      setTimeout(() => {
        navigate("/guru/dashboard", { replace: true });
      }, 1000);

    } catch (error) {
      setError(
        error.message || "Tidak dapat terhubung ke server."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#1E293B] outline-none transition focus:border-[#2878F8] focus:ring-2 focus:ring-[#BFDBFE]";

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F1F5F9] p-4 sm:p-6">

      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-xl">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-[#2563EB] to-[#3B82F6] px-6 py-8 text-center text-white">

          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white/20">
            <svg
              viewBox="0 0 24 24"
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="4" y="10" width="16" height="11" rx="2" />
              <path d="M8 10V7a4 4 0 0 1 8 0v3" />
            </svg>
          </div>

          <h1 className="text-2xl font-bold">
            Ganti Password
          </h1>

          <p className="mt-2 text-sm text-blue-100">
            Perbarui password sementara akun EDUSHARE Anda.
          </p>
        </div>

        {/* FORM */}
        <div className="p-6 sm:p-8">

          <div className="mb-6 rounded-lg border border-blue-100 bg-blue-50 p-3">
            <p className="text-sm leading-6 text-blue-800">
              Demi keamanan akun, silakan ganti password sementara
              dengan password pribadi sebelum melanjutkan ke Dashboard Guru.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* PASSWORD LAMA */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#334155]">
                Password Lama
              </label>

              <input
                type={showPassword ? "text" : "password"}
                value={passwordLama}
                onChange={(e) => setPasswordLama(e.target.value)}
                placeholder="Masukkan password sementara"
                className={inputClass}
                required
              />
            </div>

            {/* PASSWORD BARU */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#334155]">
                Password Baru
              </label>

              <input
                type={showPassword ? "text" : "password"}
                value={passwordBaru}
                onChange={(e) => setPasswordBaru(e.target.value)}
                placeholder="Minimal 8 karakter"
                className={inputClass}
                minLength={8}
                required
              />
            </div>

            {/* KONFIRMASI PASSWORD */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#334155]">
                Konfirmasi Password Baru
              </label>

              <input
                type={showPassword ? "text" : "password"}
                value={konfirmasiPassword}
                onChange={(e) => setKonfirmasiPassword(e.target.value)}
                placeholder="Masukkan ulang password baru"
                className={inputClass}
                required
              />
            </div>

            {/* TAMPILKAN PASSWORD */}
            <label className="flex cursor-pointer items-center gap-2 text-sm text-[#475569]">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={(e) => setShowPassword(e.target.checked)}
                className="h-4 w-4 accent-[#2563EB]"
              />
              Tampilkan password
            </label>

            {/* PESAN ERROR */}
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* PESAN BERHASIL */}
            {success && (
              <div className="rounded-lg border border-green-200 bg-green-50 px-3 py-3 text-sm text-green-700">
                {success}
              </div>
            )}

            {/* TOMBOL SIMPAN */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#2878F8] py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1D64DB] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Menyimpan..." : "Simpan Password Baru"}
            </button>

          </form>

          <p className="mt-5 text-center text-xs text-[#94A3B8]">
            EDUSHARE - SMKN 1 Batam
          </p>

        </div>
      </div>
    </div>
  );
}

export default GantiPassword;
