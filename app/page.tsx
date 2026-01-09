"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features = [
    {
      title: "Otomatisasi Upload",
      description: "Upload MBTiles & XYZ Tiles secara otomatis dengan satu klik",
      icon: "⚡",
    },
    {
      title: "Efisiensi Waktu",
      description: "Hemat waktu hingga 70% dalam proses upload dan processing",
      icon: "⏱️",
    },
    {
      title: "Skalabilitas",
      description: "Tangani lebih banyak proyek PUNA/PTSL sekaligus",
      icon: "📈",
    },
    {
      title: "Support 24/7",
      description: "Tim support siap membantu kapan saja Anda membutuhkan",
      icon: "💬",
    },
  ];

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const openWhatsApp = () => {
    const phoneNumber = "6282192159989";
    const message = "Halo Wikrana, saya tertarik dengan layanan SerahPeta.";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  if (!mounted) return null;

  return (
    <div className="bg-black text-white">
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-black/80 backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex justify-between items-center h-16 sm:h-14">
            <button
              onClick={() => scrollToSection("home")}
              className="text-2xl font-bold tracking-tight"
            >
              <img src='/logo4.png' alt="Wikrana Logo" className="h-5 sm:h-6 w-auto object-contain" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-white"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
              {["Product", "About", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="hover:text-gray-400 transition-colors"
                >
                  {item}
                </button>
              ))}
              <button
                onClick={() => scrollToSection("contact")}
                className="bg-white text-black px-6 py-2 rounded-sm hover:bg-gray-200 transition-colors font-semibold"
              >
                Get Started
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 bg-black/95 backdrop-blur-xl border-t border-gray-800">
              <div className="flex flex-col space-y-4 text-sm font-medium">
                {["Product", "About", "Contact"].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="hover:text-gray-400 transition-colors text-left px-4 py-2"
                  >
                    {item}
                  </button>
                ))}
                <button
                  onClick={() => {
                    scrollToSection("contact");
                    setMobileMenuOpen(false);
                  }}
                  className="bg-white text-black px-6 py-3 rounded-sm hover:bg-gray-200 transition-colors font-semibold mx-4"
                >
                  Get Started
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#143079] via-[#0a1a3d] to-black"></div>

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>

        <div className="relative z-10 max-w-5xl mx-auto text-center px-4 sm:px-6 py-24 sm:py-32">
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-4 sm:mb-6 tracking-tight leading-[1.1] bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
            GIS Automation
          </h1>
          
          <p className="text-base sm:text-xl md:text-2xl text-gray-300 mb-8 sm:mb-12 font-light max-w-3xl mx-auto px-4">
            Transformasi infrastruktur data spasial Anda dengan teknologi otomatisasi modern
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
            <button
              onClick={() => scrollToSection("product")}
              className="bg-white text-black px-8 sm:px-10 py-3 sm:py-4 rounded-sm font-semibold hover:bg-gray-200 transition-all shadow-xl hover:shadow-2xl hover:scale-105 text-sm sm:text-base"
            >
              Lihat Produk
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="border-2 border-white px-8 sm:px-10 py-3 sm:py-4 rounded-sm font-semibold hover:bg-white hover:text-black transition-all text-sm sm:text-base"
            >
              Hubungi Kami
            </button>
          </div>
        </div>
      </section>

      {/* Product Section - SerahPeta */}
      <section id="product" className="bg-white text-black py-16 sm:py-20 md:py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">Product</h2>
          </div>

          {/* Description and Image */}
          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center mb-12 sm:mb-16">
            <div className="order-2 md:order-1">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 leading-tight">
               SerahPeta: Otomatisasi Upload MBTiles & XYZ Tiles
              </h3>
              <p className="text-base sm:text-lg text-gray-600 font-light leading-relaxed mb-6 sm:mb-8">
                Bekerja di proyek PUNA / PTSL? SerahPeta membantu otomatisasi
                upload MBTiles & XYZ Tiles sehingga lebih efisien biaya dan waktu,
                serta memungkinkan menangani lebih banyak proyek.
              </p>
              
              <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                <div className="flex items-start gap-3">
                  <div className="bg-[#143079] text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center flex-shrink-0 mt-1 text-xs sm:text-sm">
                    ✓
                  </div>
                  <p className="text-gray-700 text-sm sm:text-base">Hemat waktu hingga 70%</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-[#143079] text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center flex-shrink-0 mt-1 text-xs sm:text-sm">
                    ✓
                  </div>
                  <p className="text-gray-700 text-sm sm:text-base">Proses otomatis tanpa manual error</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-[#143079] text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center flex-shrink-0 mt-1 text-xs sm:text-sm">
                    ✓
                  </div>
                  <p className="text-gray-700 text-sm sm:text-base">Tangani lebih banyak proyek sekaligus</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={openWhatsApp}
                  className="bg-[#143079] text-white px-6 sm:px-8 py-3 sm:py-4 font-semibold rounded-sm hover:bg-[#0f2560] transition-all shadow-lg hover:shadow-xl text-sm sm:text-base group"
                >
                  <span className="flex items-center justify-center gap-2">
                    Konsultasi Gratis
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </button>
                <button
                  onClick={() => document.getElementById('demo-video')?.scrollIntoView({ behavior: 'smooth' })}
                  className="border-2 border-[#143079] text-[#143079] px-6 sm:px-8 py-3 sm:py-4 font-semibold rounded-sm hover:bg-[#143079] hover:text-white transition-all text-sm sm:text-base"
                >
                  Lihat Demo
                </button>
              </div>
            </div>

            <div className="order-1 md:order-2">
              <img
                src="/serahpeta1.png"
                alt="SerahPeta Preview"
                className="rounded-xl shadow-2xl w-full hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
          </div>

          {/* Video Section Below */}
          <div id="demo-video" className="max-w-5xl mx-auto">
            <div className="text-center mb-6 sm:mb-8">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Lihat Demo SerahPeta</h3>
              <p className="text-base sm:text-lg text-gray-600 px-4">
                Saksikan bagaimana SerahPeta dapat mengotomatisasi pekerjaan Anda
              </p>
            </div>
            <div className="aspect-video rounded-xl overflow-hidden shadow-2xl">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/k0eyjAU7tV4"
                title="SerahPeta Demo"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

       {/* About Section - Tentang Wikrana */}
      <section id="about" className="bg-gradient-to-b from-black to-[#0a1a3d] py-16 sm:py-20 md:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 sm:gap-12 md:gap-16 items-center">
            {/* Left: Company Info */}
            <div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 sm:mb-8">Tentang Wikrana</h2>
              <div className="space-y-4 sm:space-y-6 text-base sm:text-lg text-gray-300 leading-relaxed">
                <p>
                  Wikrana adalah <span className="text-white font-semibold">konsultan teknologi GIS</span> yang 
                  mengkhususkan diri dalam pengembangan software dan otomatisasi data spasial untuk 
                  mendukung kebutuhan pemetaan di Indonesia.
                </p>
                <p>
                  Melihat adanya kesenjangan di sektor pemetaan terkait implementasi teknologi software engineering, 
                  kami hadir sebagai solusi komprehensif—mulai dari otomatisasi proses kerja hingga pengembangan 
                  software custom untuk kebutuhan spesifik proyek Anda.
                </p>
                <p>
                  Tim kami menggabungkan keahlian GIS, software engineering, dan pemahaman mendalam 
                  tentang workflow industri pemetaan untuk menghadirkan solusi yang tidak hanya canggih, 
                  tetapi juga praktis dan mudah diterapkan dalam operasional sehari-hari.
                </p>
              </div>
            </div>

            {/* Right: Values/Stats */}
            <div className="space-y-4 sm:space-y-6">
              <div className="bg-white/5 backdrop-blur-sm p-6 sm:p-8 rounded-xl border border-white/10 hover:border-white/30 transition-all">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="bg-[#143079] rounded-lg p-2 sm:p-3">
                    <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold mb-2">Visi Kami</h3>
                    <p className="text-gray-400 text-sm sm:text-base">
                      Menjadi pemimpin dalam solusi GIS automation yang membantu 
                      mempercepat pembangunan infrastruktur data spasial Indonesia.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-sm p-6 sm:p-8 rounded-xl border border-white/10 hover:border-white/30 transition-all">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="bg-[#143079] rounded-lg p-2 sm:p-3">
                    <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold mb-2">Misi Kami</h3>
                    <p className="text-gray-400 text-sm sm:text-base">
                      Menghadirkan teknologi otomatisasi yang mudah diakses, terjangkau, 
                      dan dapat meningkatkan produktivitas profesional GIS di seluruh Indonesia.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-sm p-6 sm:p-8 rounded-xl border border-white/10 hover:border-white/30 transition-all">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="bg-[#143079] rounded-lg p-2 sm:p-3">
                    <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold mb-2">Komitmen Kami</h3>
                    <p className="text-gray-400 text-sm sm:text-base">
                      Memberikan dukungan penuh kepada setiap klien dengan layanan 
                      konsultasi, training, dan technical support berkualitas tinggi.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-gradient-to-b from-[#0a1a3d] to-black py-16 sm:py-20 md:py-24 px-4 sm:px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6">
            Siap Memulai?
          </h2>
          <p className="text-base sm:text-xl md:text-2xl text-gray-400 mb-8 sm:mb-12 leading-relaxed px-4">
            Konsultasikan kebutuhan atau permasalahan GIS Anda bersama tim ahli kami. 
            Dapatkan solusi terbaik untuk proyek PUNA/PTSL dan kebutuhan pemetaan lainnya.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
            <button
              onClick={openWhatsApp}
              className="bg-[#25D366] text-white px-8 sm:px-10 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg hover:bg-[#1ea952] transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-3 group w-full sm:w-auto"
            >
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              Chat WhatsApp
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#143079] border-t border-gray-900 py-4 sm:py-6 px-2 sm:px-4">
        <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-center items-center text-xs sm:text-sm text-gray-100 gap-4 sm:gap-6">
          <div>&copy; 2026 Wikrana</div>
          <div className="flex gap-6 mt-2 md:mt-0">
            <a href="#" className="hover:text-white transition-colors text-center">
              Solusi Kebutuhan GIS Anda
            </a>
          </div>
        </div>
      </footer>

     {/* WhatsApp FAB */}
      <button
        onClick={openWhatsApp}
        aria-label="Chat on WhatsApp"
        className="
          fixed 
          bottom-4 right-4 
          sm:bottom-6 sm:right-6
          md:bottom-8 md:right-8
          bg-[#25D366] text-white 
          w-14 h-14 
          sm:w-16 sm:h-16
          rounded-full shadow-2xl 
          hover:scale-110 
          hover:shadow-[0_0_30px_rgba(37,211,102,0.5)]
          transition-all duration-300 
          flex items-center justify-center 
          z-50 group
        "
      >
        <svg
          className="w-7 h-7 sm:w-8 sm:h-8 group-hover:scale-110 transition-transform"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>

        {/* Tooltip – hanya desktop */}
        <span
          className="
            hidden lg:block
            absolute right-20 
            bg-gray-900 text-white 
            px-4 py-2 rounded-lg 
            text-sm font-medium 
            whitespace-nowrap 
            opacity-0 group-hover:opacity-100 
            transition-opacity duration-300
            pointer-events-none
          "
        >
          Chat dengan kami
        </span>
      </button>

    </div>
  );
}