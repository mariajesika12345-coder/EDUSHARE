import { useEffect, useState } from "react";
const API_URL = "http://127.0.0.1:8000/api";

// ...existing code...
function LandingPage({ onLogin }) {
  // DATA HASIL KARYA DARI DATABASE
  const [karya, setKarya] = useState([]);
  const [loadingKarya, setLoadingKarya] = useState(true);

  useEffect(() => {
    const ambilKarya = async () => {
      try {
        const response = await fetch(`${API_URL}/hasil-karya-publik`);

        if (!response.ok) {
          throw new Error("Gagal mengambil data hasil karya");
        }

        const hasil = await response.json();
        setKarya(hasil.data || []);
      } catch (error) {
        console.error("Gagal mengambil hasil karya:", error);
      } finally {
        setLoadingKarya(false);
      }
    };

    ambilKarya();
  }, []);
  // DATA BERITA DARI DATABASE
  const [berita, setBerita] = useState([]);
  const [loadingBerita, setLoadingBerita] = useState(true);

  useEffect(() => {
    const ambilBerita = async () => {
      try {
        const response = await fetch(`${API_URL}/berita-publik`);

        if (!response.ok) {
          throw new Error("Gagal mengambil data berita");
        }

        const hasil = await response.json();
        setBerita(hasil.data || []);
      } catch (error) {
        console.error("Gagal mengambil berita:", error);
      } finally {
        setLoadingBerita(false);
      }
    };

    ambilBerita();
  }, []);
  // DATA GALERI DARI DATABASE
  const [galeri, setGaleri] = useState([]);
  const [loadingGaleri, setLoadingGaleri] = useState(true);

  useEffect(() => {
    const ambilGaleri = async () => {
      try {
        const response = await fetch(`${API_URL}/galeri`);
        if (!response.ok) {
          throw new Error("Gagal mengambil data galeri");
        }

        const hasil = await response.json();
        setGaleri(hasil.data || []);
      } catch (error) {
        console.error("Gagal mengambil galeri:", error);
      } finally {
        setLoadingGaleri(false);
      }
    };

    ambilGaleri();
  }, []);

  // DATA PENGEMBANGAN SKILL DARI DATABASE
  const [skill, setSkill] = useState([]);
  const [loadingSkill, setLoadingSkill] = useState(true);

  useEffect(() => {
    const ambilSkill = async () => {
      try {
        const response = await fetch(`${API_URL}/skill-publik`);

        if (!response.ok) {
          throw new Error("Gagal mengambil data pengembangan skill.");
        }

        const hasil = await response.json();
        setSkill(hasil.data || []);
      } catch (error) {
        console.error("Gagal mengambil pengembangan skill:", error);
      } finally {
        setLoadingSkill(false);
      }
    };

    ambilSkill();
  }, []);

  return (
    <div className="min-h-screen bg-[#F3F6FC] text-[#1E293B]">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-[#BFDBFE] bg-white/95 px-4 backdrop-blur md:px-8 lg:px-10">
        <div className="relative flex min-h-20 items-center justify-between gap-3">
          <a href="#beranda" className="flex shrink-0 items-center">
            <img
              src="/logo-edushare.png"
              alt="EDUSHARE"
              className="h-14 w-auto object-contain md:h-20"
            />
          </a>

          {/* MENU LAPTOP */}
          <div className="hidden items-center gap-1 text-sm lg:flex">
            <NavLink href="#beranda">Beranda</NavLink>
            <NavLink href="#tentang">Tentang</NavLink>
            <NavLink href="#fitur">Fitur</NavLink>
            <NavLink href="#hasil-karya">Hasil Karya</NavLink>
            <NavLink href="#berita">Berita & Agenda</NavLink>
            <NavLink href="#galeri">Galeri</NavLink>
            <NavLink href="#kontak">Kontak</NavLink>
          </div>

          {/* TOMBOL LOGIN DAN MENU HP */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onLogin}
              className="rounded-lg bg-[#1D4ED8] px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1E3A8A] sm:px-5 sm:text-sm"
            >
              Login Guru
            </button>

            <button
              type="button"
              onClick={() =>
                document.getElementById("menu-hp")?.classList.toggle("hidden")
              }
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#BFDBFE] text-xl text-[#1E293B] hover:bg-[#DBEAFE] lg:hidden"
              aria-label="Buka menu navigasi"
              aria-controls="menu-hp"
            >
              ☰
            </button>
          </div>
        </div>

        {/* MENU HP */}
        <div
          id="menu-hp"
          className="hidden border-t border-[#BFDBFE] py-3 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {[
              ["Beranda", "#beranda"],
              ["Tentang", "#tentang"],
              ["Fitur", "#fitur"],
              ["Hasil Karya", "#hasil-karya"],
              ["Berita & Agenda", "#berita"],
              ["Galeri", "#galeri"],
              ["Kontak", "#kontak"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() =>
                  document.getElementById("menu-hp")?.classList.add("hidden")
                }
                className="rounded-lg px-3 py-3 text-sm font-medium text-[#1E293B] transition hover:bg-[#DBEAFE] hover:text-[#2563EB]"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="beranda"
        className="scroll-mt-20 bg-gradient-to-br from-white via-[#F3F6FC] to-[#DBEAFE] px-6 py-16 lg:px-16 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#DBEAFE] px-4 py-2 text-xs font-semibold text-[#1D4ED8]">
              <span className="h-2 w-2 rounded-full bg-[#FF8A24]" />
              SMKN 1 BATAM •PUSAT DOKUMENTASI PELATIHAN
            </div>

            <h1 className="text-4xl font-bold leading-tight text-[#1E293B] lg:text-5xl">
              Platform Digital
              <br />
              Dokumentasi &
              <br />
              <span className="text-[#2563EB]">
                Berbagi Hasil Pelatihan Guru
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-gray-600">
              Satu wadah terintegrasi untuk mendokumentasikan materi, hasil
              karya, kegiatan, dan informasi hasil pelatihan guru SMKN 1 Batam
              secara terstruktur dan mudah diakses.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={onLogin}
                className="rounded-lg bg-[#1D4ED8] px-7 py-3.5 font-semibold text-white shadow-md transition hover:bg-[#1E3A8A]"
              >
                Masuk Portal →
              </button>

              <a
                href="#fitur"
                className="rounded-lg border border-[#BFDBFE] bg-white px-7 py-3.5 font-semibold text-[#2563EB] transition hover:bg-[#DBEAFE]"
              >
                Jelajahi Fitur
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <div className="flex -space-x-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#1E293B] text-xs text-white">
                  G
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#2563EB] text-xs text-white">
                  P
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#FF8A24] text-xs text-white">
                  +
                </div>
              </div>
              <p className="text-xs text-gray-500">
                Terhubung dengan komunitas guru dan peserta pelatihan
              </p>
            </div>
          </div>

          {/* KARTU DOKUMENTASI PELATIHAN */}
          <div className="relative">
            <div className="mx-auto max-w-lg rounded-2xl border border-[#BFDBFE] bg-white p-5 shadow-xl">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div>
                    <p className="font-bold">Pelatihan Guru</p>
                    <p className="text-xs text-gray-500">
                      Dokumentasi EDUSHARE
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-[#FFF7ED] px-3 py-1 text-[10px] font-bold text-[#C2410C]">
                  DOKUMENTASI
                </span>
              </div>

              <div className="overflow-hidden rounded-xl bg-[#DBEAFE]">
                <img
                  src="/pelatihan-guru.jpg"
                  alt="Dokumentasi pelatihan guru SMKN 1 Batam"
                  className="h-52 w-full object-cover"
                />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[#BFDBFE] bg-[#F3F6FC] p-4">
                  <p className="text-xs text-gray-500">Materi Pelatihan</p>
                  <p className="mt-1 text-sm font-semibold">
                    Dokumentasi Materi
                  </p>
                </div>
                <div className="rounded-xl border border-[#BFDBFE] bg-[#F3F6FC] p-4">
                  <p className="text-xs text-gray-500">Hasil Karya</p>
                  <p className="mt-1 text-sm font-semibold text-[#2563EB]">
                    Karya Guru
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <p className="mb-2 text-xs text-gray-500">
                  Pusat Dokumentasi Pelatihan Guru
                </p>
                <div className="h-2 w-full rounded-full bg-[#DBEAFE]">
                  <div className="h-2 w-2/3 rounded-full bg-[#2563EB]" />
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 right-0 rounded-xl border border-[#BFDBFE] bg-white px-4 py-3 shadow-lg lg:-right-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFF7ED] text-[#EA580C]">
                  ✓
                </div>
                <div>
                  <p className="text-xs text-gray-500">Platform</p>
                  <p className="font-bold">EDUSHARE</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TENTANG */}
      <section
        id="tentang"
        className="scroll-mt-24 bg-[#F3F6FC] px-6 py-16 lg:px-16"
      >
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-3 text-sm font-semibold text-[#2563EB]">
            TENTANG EDUSHARE
          </p>

          <h2 className="text-3xl font-bold leading-tight text-[#1E293B]"></h2>

          <p className="mx-auto mt-5 max-w-3xl leading-7 text-gray-600">
            EDUSHARE hadir sebagai wadah digital untuk menyimpan, mengelola, dan
            membagikan hasil pelatihan guru SMKN 1 Batam dalam satu tempat.
          </p>

          <p className="mx-auto mt-4 max-w-3xl leading-7 text-gray-600">
            Melalui EDUSHARE, guru dapat dengan mudah mengakses materi
            pelatihan, melihat dokumentasi kegiatan, serta menemukan berbagai
            hasil karya yang dikembangkan selama pelatihan. Dengan penyajian
            yang lebih terstruktur, setiap materi dan hasil karya dapat
            dimanfaatkan kembali untuk mendukung proses belajar mengajar
          </p>

          <div className="mt-10 grid gap-5 text-left sm:grid-cols-2">
            <div className="rounded-2xl border border-[#BFDBFE] bg-white p-6">
              <div className="mb-3 text-3xl"></div>
              <h3 className="text-lg font-bold text-[#1E293B]">
                Dokumentasi Terpusat
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Materi, hasil karya, dan dokumentasi pelatihan tersusun dalam
                satu website sehingga lebih mudah ditemukan.
              </p>
            </div>

            <div className="rounded-2xl border border-[#BFDBFE] bg-white p-6">
              <div className="mb-3 text-3xl"></div>
              <h3 className="text-lg font-bold text-[#1E293B]">
                Mudah Diakses
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Guru dapat melihat kembali materi dan hasil pelatihan sebagai
                referensi untuk kegiatan pembelajaran.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FITUR UTAMA */}
      <section id="fitur" className="scroll-mt-20 bg-white px-6 py-20 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="FITUR EDUSHARE"
            title="Fitur untuk Mendukung Pelatihan"
            description="Fitur utama EDUSHARE untuk mengakses materi, mempublikasikan karya, serta mengikuti informasi dan kegiatan pelatihan."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              title="Materi Pelatihan"
              description="Mengakses slide, presentasi, modul, dan video pelatihan."
            />
            <FeatureCard
              title="Hasil Karya dan Like"
              description="Melihat hasil karya peserta dan memberikan apresiasi melalui fitur suka."
            />
            <FeatureCard
              title="Pendaftaran Pelatihan"
              description="Melihat informasi pelatihan dan mendaftar sebagai peserta melalui portal guru."
            />
            <FeatureCard
              title="Sertifikat Pelatihan"
              description="Mengakses dan mengunduh sertifikat pelatihan yang telah diperoleh."
            />
            <FeatureCard
              title="Evaluasi Kegiatan"
              description="Memberikan penilaian dan saran untuk peningkatan kualitas pelatihan."
            />
            <FeatureCard
              title="Berita dan Agenda"
              description="Mendapatkan informasi berita, kegiatan, dan agenda pelatihan."
            />
            <FeatureCard
              title="Galeri Kegiatan"
              description="Melihat dokumentasi foto kegiatan pelatihan guru."
            />
            <FeatureCard
              title="Testimoni Peserta"
              description="Membaca pengalaman dan tanggapan peserta mengenai pelatihan."
            />
            <FeatureCard
              title="Pengembangan Skill"
              description="Menjelajahi topik pembelajaran untuk mendukung peningkatan keterampilan guru."
            />
          </div>
        </div>
      </section>

      {/* HASIL KARYA */}
      <section
        id="hasil-karya"
        className="scroll-mt-20 bg-[#F3F6FC] px-6 py-20 lg:px-16"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="PUBLIKASI KARYA"
            title="Hasil Karya Guru"
            description="Berbagai hasil karya peserta pelatihan yang telah disetujui dan dipublikasikan melalui EDUSHARE."
          />

          {loadingKarya ? (
            <div className="py-12 text-center text-sm text-gray-500">
              Memuat hasil karya...
            </div>
          ) : karya.length === 0 ? (
            <div className="rounded-2xl border border-[#BFDBFE] bg-white px-6 py-12 text-center">
              <p className="font-semibold text-[#1E293B]">
                Belum ada hasil karya yang dipublikasikan.
              </p>
              <p className="mt-2 text-sm text-gray-500">
                Karya peserta yang telah disetujui admin akan tampil di sini.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {karya.map((item) => {
                const ekstensi = (item.nama_file || "")
                  .split(".")
                  .pop()
                  .toLowerCase();

                const fileGambar = [
                  "jpg",
                  "jpeg",
                  "png",
                  "gif",
                  "webp",
                ].includes(ekstensi);

                const fileVideo = ["mp4", "webm", "mov"].includes(ekstensi);

                return (
                  <article
                    key={item.id}
                    className="overflow-hidden rounded-2xl border border-[#BFDBFE] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="flex h-40 items-center justify-center overflow-hidden bg-[#DBEAFE]">
                      {fileGambar ? (
                        <img
                          src={item.file_url}
                          alt={item.judul}
                          className="h-full w-full object-cover"
                        />
                      ) : fileVideo ? (
                        <video
                          src={item.file_url}
                          controls
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="text-center">
                          <div className="text-5xl">📄</div>
                          <p className="mt-2 text-sm font-semibold text-[#1D4ED8]">
                            File {ekstensi.toUpperCase()}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="p-5">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#2563EB]">
                        Karya Peserta Pelatihan
                      </p>

                      <h3 className="mt-2 text-lg font-bold text-[#1E293B]">
                        {item.judul}
                      </h3>

                      <p className="mt-2 text-sm text-gray-500">
                        {item.nama_pemilik ||
                          item.nama_peserta ||
                          "Peserta Pelatihan"}
                      </p>

                      {item.deskripsi && (
                        <p className="mt-2 text-sm leading-6 text-gray-600">
                          {item.deskripsi}
                        </p>
                      )}

                      <div className="mt-4 border-t border-[#BFDBFE] pt-4">
                        <a
                          href={item.file_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center rounded-lg bg-[#1D4ED8] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1E3A8A]"
                        >
                          Lihat Karya ↗
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* BERITA DAN AGENDA */}
      <section
        id="berita"
        className="scroll-mt-20 bg-white px-6 py-20 lg:px-16"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="INFORMASI TERBARU"
            title="Berita & Agenda Pelatihan"
            description="Informasi berita, kegiatan, dan agenda pelatihan guru SMKN 1 Batam."
          />

          {loadingBerita ? (
            <div className="py-12 text-center text-sm text-gray-500">
              Memuat berita...
            </div>
          ) : berita.length === 0 ? (
            <div className="rounded-2xl border border-[#BFDBFE] bg-[#F3F6FC] px-6 py-12 text-center">
              <p className="font-semibold text-[#1E293B]">
                Belum ada berita yang dipublikasikan.
              </p>
              <p className="mt-2 text-sm text-gray-500">
                Berita yang telah dipublikasikan admin akan tampil di sini.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {berita.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col gap-4 rounded-2xl border border-[#BFDBFE] bg-[#F3F6FC] p-6 sm:flex-row"
                >
                  <div className="flex-1">
                    <span className="rounded-full bg-[#FFF7ED] px-3 py-1 text-xs font-semibold text-[#C2410C]">
                      {item.kategori || "Informasi"}
                    </span>

                    <h3 className="mt-3 text-lg font-bold text-[#1E293B]">
                      {item.judul}
                    </h3>

                    {item.tanggal && (
                      <p className="mt-2 text-xs text-gray-500">
                        {new Date(item.tanggal).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                          timeZone: "UTC",
                        })}
                      </p>
                    )}

                    <p className="mt-2 text-sm leading-6 text-gray-600">
                      {item.deskripsi}
                    </p>

                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1E3A8A]"
                      >
                        Baca Selengkapnya
                        <span>↗</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* GALERI KEGIATAN */}
      <section
        id="galeri"
        className="scroll-mt-20 bg-[#F3F6FC] px-6 py-20 lg:px-16"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="DOKUMENTASI KEGIATAN"
            title="Galeri Pelatihan"
            description="Dokumentasi kegiatan pelatihan dan aktivitas berbagi pengalaman guru."
          />

          {loadingGaleri ? (
            <div className="py-12 text-center text-sm text-gray-500">
              Memuat dokumentasi galeri...
            </div>
          ) : galeri.length === 0 ? (
            <div className="rounded-2xl border border-[#BFDBFE] bg-white px-6 py-12 text-center">
              <p className="font-semibold text-[#1E293B]">
                Belum ada dokumentasi galeri.
              </p>
              <p className="mt-2 text-sm text-gray-500">
                Dokumentasi kegiatan akan ditampilkan di sini.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {galeri.map((item) => (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-[#BFDBFE] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="h-48 overflow-hidden bg-[#DBEAFE]">
                    {item.tipe_file === "video" ? (
                      <video
                        src={item.file_url}
                        controls
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <img
                        src={item.file_url}
                        alt={item.judul}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>

                  <div className="p-4">
                    <h3 className="font-semibold text-[#1E293B]">
                      {item.judul}
                    </h3>

                    {item.deskripsi && (
                      <p className="mt-2 text-sm leading-6 text-gray-600">
                        {item.deskripsi}
                      </p>
                    )}

                    <span className="mt-3 inline-block rounded-full bg-[#DBEAFE] px-3 py-1 text-xs font-semibold text-[#1D4ED8]">
                      {item.tipe_file === "video"
                        ? "Video Dokumentasi"
                        : "Foto Dokumentasi"}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* PENGEMBANGAN SKILL */}
      <section
        id="pengembangan-skill"
        className="scroll-mt-20 bg-[#F3F6FC] px-6 py-20 lg:px-16"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="BELAJAR DAN BERKEMBANG"
            title="Pengembangan Skill Guru"
            description="Topik pembelajaran yang dapat mendukung peningkatan keterampilan dan kualitas pembelajaran."
          />

          {loadingSkill ? (
            <div className="py-12 text-center text-sm text-gray-500">
              Memuat pengembangan skill...
            </div>
          ) : skill.length === 0 ? (
            <div className="rounded-2xl border border-[#BFDBFE] bg-white px-6 py-12 text-center">
              <p className="font-semibold text-[#1E293B]">
                Belum ada pengembangan skill yang tersedia.
              </p>
              <p className="mt-2 text-sm text-gray-500">
                Data pengembangan skill yang ditambahkan admin akan tampil di
                sini.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {skill.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-[#BFDBFE] bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
                >
                  <span className="inline-block rounded-full bg-[#DBEAFE] px-3 py-1 text-xs font-semibold text-[#1D4ED8]">
                    {item.kategori}
                  </span>

                  <h3 className="mt-4 text-lg font-bold text-[#1E293B]">
                    {item.judul}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-600">
                    {item.deskripsi}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
      {/* FOOTER */}
      <footer
        id="kontak"
        className="scroll-mt-20 bg-[#1E293B] px-6 py-10 text-white lg:px-16"
      >
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row">
          <div>
            <h3 className="text-xl font-bold">EDUSHARE</h3>
            <p className="mt-2 max-w-lg text-sm leading-6 text-[#DBEAFE]">
              Website dokumentasi dan publikasi hasil pelatihan guru SMKN 1
              Batam.
            </p>
            <a
              href="#beranda"
              className="mt-4 inline-block text-sm font-semibold underline decoration-[#FF8A24] underline-offset-4 hover:text-[#FFB36B]"
            >
              Kembali ke atas ↑
            </a>
          </div>

          <div className="md:text-right">
            <p className="text-sm font-semibold text-[#DBEAFE]">
              Kontak Pengelola
            </p>

            <p className="mt-3 text-sm">🏫 SMKN 1 Batam</p>

            <p className="mt-2 text-sm">✉️ admin@edushare.test</p>

            <p className="mt-2 text-sm">📞 0812-3456-7890</p>

            <p className="mt-2 text-sm text-[#DBEAFE]">
              Senin–Jumat, 08.00–16.00 WIB
            </p>

            <p className="mt-2 text-xs text-[#DBEAFE]"></p>

            <p className="mt-6 text-xs text-[#DBEAFE]">
              © 2026 EDUSHARE — SMKN 1 Batam
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function NavLink({ href, children }) {
  return (
    <a
      href={href}
      className="rounded-lg px-3 py-2 text-[#1E293B] transition hover:bg-[#F3F6FC] hover:text-[#2563EB]"
    >
      {children}
    </a>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-10">
      <p className="mb-3 text-xs font-bold tracking-widest text-[#2563EB]">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold leading-tight text-[#1E293B]">
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600">
        {description}
      </p>
    </div>
  );
}

function FeatureCard({ title, description }) {
  return (
    <article className="rounded-2xl border border-[#BFDBFE] bg-[#F3F6FC] p-6 transition hover:-translate-y-1 hover:border-[#93C5FD] hover:shadow-md">
      <h3 className="text-lg font-bold text-[#1E293B]">{title}</h3>

      <p className="mt-3 text-sm leading-6 text-gray-600">{description}</p>
    </article>
  );
}
export default LandingPage;
