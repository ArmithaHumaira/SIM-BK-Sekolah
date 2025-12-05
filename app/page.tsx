// app/page.tsx
import Image from "next/image";
import Link from "next/link";
import { Heart, Users, Briefcase, BookOpen, Facebook, Instagram, Mail, Phone, MapPin } from "lucide-react";

export default function LandingPage() {
  return (
    <main className="bg-white min-h-screen">
      {/* HEADER */}
      <header className="bg-[#e8f3ff] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src="/LogoTB.png" alt="logo" className="w-9 h-9" />
            <div className="leading-tight">
              <div className="text-sm font-bold text-gray-900">SMK Taruna Bhakti</div>
              <div className="text-[11px] text-gray-600">Bimbingan Konseling</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-4 text-xs text-gray-700">
            <a href="#" className="hover:text-blue-600">Beranda</a>
            <span className="text-gray-400">|</span>
            <a href="#" className="hover:text-blue-600">Tentang Kami</a>
            <span className="text-gray-400">|</span>
            <a href="#" className="hover:text-blue-600">Layanan</a>

            <Link href="/login" className="text-blue-600 font-medium">
              Masuk
            </Link>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-[28px] leading-tight font-bold text-[#0065F8]">
            Selamat Datang di Web Bimbingan Konseling<br />SMK TARUNA BHAKTI DEPOK
          </h1>

          <p className="mt-5 text-sm text-gray-600 max-w-2xl mx-auto">
            Website ini disediakan untuk mendukung proses layanan BK yang lebih terstruktur,
            cepat, dan mudah diakses oleh seluruh siswa.
          </p>

          {/* BUTTON AJUKAN KONSELING (LINK KE LOGIN) */}
          <Link
            href="/login"
            className="mt-8 inline-block bg-white border-2 border-[#0065F8] text-[#0065F8] 
                       px-10 py-3 rounded-full text-sm font-medium 
                       hover:bg-[#0065F8] hover:text-white transition"
          >
            Ajukan Konseling
          </Link>
        </div>
      </section>

      {/* LAYANAN */}
      <section className="bg-[#e8f8ff] py-14">
        <div className="max-w-5xl mx-auto px-5">
          <h2 className="text-center text-2xl font-bold text-[#0065F8] mb-10">
            Layanan Konseling Star.bk
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">

            {/* Kartu 1 */}
            <div className="bg-white rounded-2xl shadow-sm border p-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-orange-50 rounded-full"></div>
                <div>
                  <h3 className="font-bold text-base mb-2">Layanan Bimbingan Belajar</h3>
                  <p className="text-gray-600 text-xs leading-relaxed">
                    Mendampingi siswa yang mengalami kesulitan belajar seperti manajemen waktu,
                    teknik belajar, kemalasan belajar, nilai turun, atau kebingungan materi.
                  </p>
                </div>
              </div>
            </div>

            {/* Kartu 2 */}
            <div className="bg-white rounded-2xl shadow-sm border p-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-purple-50 rounded-full"></div>
                <div>
                  <h3 className="font-bold text-base mb-2">Layanan Bimbingan Pribadi & Sosial</h3>
                  <p className="text-gray-600 text-xs leading-relaxed">
                    Membantu siswa mengembangkan percaya diri, komunikasi yang baik, etika
                    pergaulan, pengendalian emosi, dan penyelesaian konflik.
                  </p>
                </div>
              </div>
            </div>

            {/* Kartu 3 */}
            <div className="bg-white rounded-2xl shadow-sm border p-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-amber-50 rounded-full"></div>
                <div>
                  <h3 className="font-bold text-base mb-2">Layanan Bimbingan Karier</h3>
                  <p className="text-gray-600 text-xs leading-relaxed">
                    Membantu merencanakan masa depan: minat dan bakat, konsultasi jurusan kuliah,
                    etika wawancara, hingga persiapan dunia kerja.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* GURU */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-5 text-center">
          <h2 className="text-2xl font-bold text-[#0065F8] mb-10">
            Guru Konseling Star.bk
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { name: "Heni Siswanti, S.psi", img: "/Heni.jpeg" },
              { name: "Ika Rafika, S.Pd", img: "/Ika.jpeg" },
              { name: "Nadya Afriani Areista, S.Pd", img: "/Nadya.jpeg" },
              { name: "Kasandra Fitriani, S.Pd", img: "/Kasandra.jpeg" },
            ].map((guru) => (
              <div key={guru.name} className="bg-white rounded-2xl shadow-md overflow-hidden border">
                <img src={guru.img} alt={guru.name} className="w-full h-56 object-cover" />
                <div className="py-4 px-3 bg-white">
                  <p className="text-sm font-semibold text-gray-800">{guru.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER WITH IMAGE */}
      <footer className="relative h-80 md:h-96 overflow-hidden">
        <img src="/siswa.png" alt="Siswa" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/55"></div>

        <div className="relative z-10 flex items-center justify-center h-full px-6">
          <div className="text-white text-center max-w-4xl">
            <p className="text-[15px] leading-relaxed mb-5">
              Bimbingan Konseling SMK Taruna Bhakti Depok berkomitmen memberikan layanan yang
              profesional, aman, dan ramah bagi seluruh siswa...
            </p>

            <p className="text-[13px] mb-3">Untuk info lebih lanjut:</p>

            <div className="text-[13px] space-y-1">
              <p>Email: bk@smktarunabhakti.sch.id</p>
              <p>Telepon: (021) 7788-1234</p>
              <p>Alamat: Jl. Raya Bogor No. 29, Depok, Jawa Barat</p>
            </div>
          </div>
        </div>
      </footer>

      <div className="bg-[#0065F8] text-white text-center py-4 text-xs">
        © 2025 SMK Taruna Bhakti Depok • Dibuat dengan ❤️ oleh Armitha
      </div>
    </main>
  );
}