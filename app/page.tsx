"use client";

import Image from "next/image";
import { useRef } from "react";

export default function Home() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const { current } = carouselRef;
      const scrollAmount = direction === "left" ? -current.offsetWidth : current.offsetWidth;
      current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 font-sans text-neutral-900">
      {/* Navigasi */}
      <nav className="sticky top-0 z-50 flex items-center justify-between gap-8 bg-white px-8 py-4 shadow-sm">
        
        {/* header */}
        <div className="flex items-center gap-8">
          {/* Logo ace hardware di navbar */}
          <Image
            src="/logo-ace.png"
            alt="Logo Ace Hardware"
            width={100}
            height={40}
            className="h-auto w-auto"
            priority
          />
          
          {/* Menu Header */}
          <div className="hidden md:flex space-x-6 text-lg font-semibold text-neutral-800">
            <a href="#" className="flex items-center gap-1 hover:text-red-600">
              Tentang Kami 
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </a>
            <a href="#" className="flex items-center gap-1 hover:text-red-600">
              Produk
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </a>
            <a href="#" className="flex items-center gap-1 hover:text-red-600">
              Promo
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </a>
            <a href="#" className="flex items-center gap-1 hover:text-red-600">
              Lokasi Kami
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </a>
          </div>
        </div>

        {/* Grup kanan, search bar & sign in */}
        <div className="flex flex-1 items-center justify-end gap-6">
          {/* Search bar container */}
          <div className="flex w-full max-w-xl items-center overflow-hidden rounded-md border border-neutral-800 bg-white focus-within:ring-2 focus-within:ring-red-600">
            <input 
              type="text" 
              placeholder="Lagi butuh apa?" 
              className="w-full px-4 py-2 outline-none placeholder:text-neutral-500"
            />
            <button className="bg-[#cc0000] px-4 py-3 text-white transition-colors hover:bg-red-800">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 font-bold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          {/* Sign In atau Login */}
          <div className="flex items-center gap-3 cursor-pointer group">
            {/* profile icon */}
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-100 transition-colors group-hover:bg-neutral-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-neutral-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            {/* teks */}
            <div className="hidden flex-col justify-center md:flex">
              <span className="text-[15px] font-bold text-neutral-900 leading-tight">Halo!</span>
              <span className="text-[15px] text-neutral-500 leading-tight group-hover:text-neutral-700 transition-colors">Sign In atau Login</span>
            </div>
            {/* chevron bwah */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-neutral-500 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>

        </div>
      </nav>

      {/* bagian utama */}
      <main>
        {/* hero section */}
        <section className="relative flex h-[80vh] flex-col items-center justify-center bg-neutral-900 px-6 text-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="/hero-family.jpg"
              alt="Keluarga berbelanja untuk kebutuhan rumah"
              fill
              className="object-cover opacity-50"
              priority
            />
          </div>
          
          <div className="relative z-10 max-w-3xl space-y-6 bg-white/95 p-10 shadow-2xl border-t-8 border-red-600 backdrop-blur-sm">
            <h1 className="text-5xl font-black uppercase leading-tight md:text-6xl">
              Solusi Lengkap <br /> Kebutuhan Rumah
            </h1>
            <p className="text-lg text-neutral-600">
              Temukan berbagai macam perkakas berkualitas tinggi, peralatan rumah tangga cerdas, hingga perlengkapan gaya hidup dengan penawaran harga terbaik bulan ini.
            </p>
            <button className="bg-neutral-900 px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-red-600">
              Lihat Katalog Promo
            </button>
          </div>
        </section>

        {/* Horizontal scrolling carousel, tombol navigasi) */}
        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-8">
            <h2 className="text-3xl font-black uppercase tracking-tight text-neutral-900 text-center">
              BELANJA BERDASARKAN KATEGORI
            </h2>
          </div>

          <div className="relative group">
            {/* Tombol kiri */}
            <button
              onClick={() => scroll("left")}
              className="absolute -left-4 top-1/2 z-10 flex h-16 w-12 -translate-y-1/2 items-center justify-center rounded-r-2xl bg-white shadow-[4px_0_15px_rgba(0,0,0,0.1)] transition-transform hover:scale-105 opacity-0 group-hover:opacity-100"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#cc0000]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* container  scroll horizontal */}
            <div 
              ref={carouselRef}
              className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-8 pt-4 scrollbar-hide scroll-smooth"
            >
              
              {/* category card 1: Outdoor */}
              <div className="group flex min-w-[85%] snap-start flex-col items-center gap-4 sm:min-w-[45%] md:min-w-[calc(33.333%-1rem)]">
                <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-full bg-neutral-100 transition-all duration-300 group-hover:bg-neutral-200 group-hover:shadow-md">
                  <div className="relative h-3/4 w-3/4 transition-transform duration-500 group-hover:scale-110">
                    <Image src="/grill.png" alt="Outdoor" fill className="object-contain" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-neutral-800 transition-colors group-hover:text-red-600">Outdoor</h3>
              </div>

              {/* category card 2: Indoor */}
              <div className="group flex min-w-[85%] snap-start flex-col items-center gap-4 sm:min-w-[45%] md:min-w-[calc(33.333%-1rem)]">
                <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-full bg-neutral-100 transition-all duration-300 group-hover:bg-neutral-200 group-hover:shadow-md">
                  <div className="relative h-3/4 w-3/4 transition-transform duration-500 group-hover:scale-110">
                    <Image src="/indoor.png" alt="Indoor" fill className="object-contain" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-neutral-800 transition-colors group-hover:text-red-600">Indoor</h3>
              </div>

              {/* category card 3: Kamar Mandi */}
              <div className="group flex min-w-[85%] snap-start flex-col items-center gap-4 sm:min-w-[45%] md:min-w-[calc(33.333%-1rem)]">
                <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-full bg-neutral-100 transition-all duration-300 group-hover:bg-neutral-200 group-hover:shadow-md">
                  <div className="relative h-3/4 w-3/4 transition-transform duration-500 group-hover:scale-110">
                    <Image src="/kamar-mandi.png" alt="Kamar Mandi" fill className="object-contain" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-neutral-800 transition-colors group-hover:text-red-600">Kamar Mandi</h3>
              </div>

              {/* category card 4: Perabotan */}
              <div className="group flex min-w-[85%] snap-start flex-col items-center gap-4 sm:min-w-[45%] md:min-w-[calc(33.333%-1rem)]">
                <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-full bg-neutral-100 transition-all duration-300 group-hover:bg-neutral-200 group-hover:shadow-md">
                  <div className="relative h-3/4 w-3/4 transition-transform duration-500 group-hover:scale-110">
                    <Image src="/drill.png" alt="Perabotan" fill className="object-contain" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-neutral-800 transition-colors group-hover:text-red-600">Perabotan</h3>
              </div>

              {/* category card 5: Peralatan Listrik */}
              <div className="group flex min-w-[85%] snap-start flex-col items-center gap-4 sm:min-w-[45%] md:min-w-[calc(33.333%-1rem)]">
                <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-full bg-neutral-100 transition-all duration-300 group-hover:bg-neutral-200 group-hover:shadow-md">
                  <div className="relative h-3/4 w-3/4 transition-transform duration-500 group-hover:scale-110">
                    <Image src="/electrical.png" alt="Peralatan Listrik" fill className="object-contain" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-neutral-800 transition-colors group-hover:text-red-600">Peralatan Listrik</h3>
              </div>

              {/* category card 6: Peralatan Otomotif */}
              <div className="group flex min-w-[85%] snap-start flex-col items-center gap-4 sm:min-w-[45%] md:min-w-[calc(33.333%-1rem)]">
                <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-full bg-neutral-100 transition-all duration-300 group-hover:bg-neutral-200 group-hover:shadow-md">
                  <div className="relative h-3/4 w-3/4 transition-transform duration-500 group-hover:scale-110">
                    <Image src="/aki.png" alt="Peralatan Otomotif" fill className="object-contain" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-neutral-800 transition-colors group-hover:text-red-600">Peralatan Otomotif</h3>
              </div>

            </div>

            {/* Tombol kanan */}
            <button
              onClick={() => scroll("right")}
              className="absolute -right-4 top-1/2 z-10 flex h-16 w-12 -translate-y-1/2 items-center justify-center rounded-l-2xl bg-white shadow-[-4px_0_15px_rgba(0,0,0,0.1)] transition-transform hover:scale-105 opacity-0 group-hover:opacity-100"
            >
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#cc0000]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </section>

        {/* pencapaian (bento layout) */}
        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="text-3xl font-bold uppercase tracking-tight">Perjalanan Kami</h2>
          </div>
          
          <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:auto-rows-[220px]">
            {/* Kotak 1: 30 Tahun orange */}
            <div className="flex flex-col justify-center rounded-3xl bg-orange-500 p-8 text-white transition-transform hover:scale-[1.02] md:col-span-1 md:row-span-1">
              <h3 className="mb-1 text-5xl font-black">30 <span className="text-2xl font-bold">tahun</span></h3>
              <p className="text-sm font-medium leading-snug opacity-90">Inspirasi A-Z untuk kualitas hidup lebih baik.</p>
            </div>

            {/* Kotak 2: pegawai */}
            <div className="group relative flex items-end overflow-hidden rounded-3xl bg-neutral-900 p-6 md:col-span-2 md:row-span-1">
              <div className="absolute inset-0">
                <Image src="/keluarga-ace.jpg" alt="Keluarga Ace Hardware" fill className="object-cover opacity-60 transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="relative z-10 rounded-xl bg-white/90 px-4 py-2 font-bold text-neutral-900 shadow-sm backdrop-blur-sm">Keluarga Ace Hardware</div>
            </div>

            {/* Kotak 3: 43,000+ Produk */}
            <div className="flex flex-col justify-center rounded-3xl bg-yellow-400 p-8 text-neutral-900 transition-transform hover:scale-[1.02] md:col-span-1 md:row-span-2">
              <h3 className="text-5xl font-black tracking-tight">43k+</h3>
              <p className="mb-4 text-2xl font-bold">produk</p>
              <p className="text-sm font-medium leading-snug opacity-80">Dikurasi menjadi solusi ragam kebutuhan rumah tangga Anda.</p>
            </div>

            {/* Kotak 4: Merek Global */}
            <div className="relative flex flex-col justify-end overflow-hidden rounded-3xl bg-red-600 p-8 text-white transition-transform hover:scale-[1.02] md:col-span-2 md:row-span-1">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-yellow-400 opacity-90"></div>
              <div className="relative z-10">
                <h3 className="mb-1 text-3xl font-black">Pilihan Terpercaya</h3>
                <p className="text-sm font-medium opacity-90">World-class excellence untuk rumah Anda.</p>
              </div>
            </div>

            {/* Kotak 5: 250+ Toko */}
            <div className="group relative flex flex-col justify-center overflow-hidden rounded-3xl bg-red-900 p-8 text-white transition-transform hover:scale-[1.02] md:col-span-1 md:row-span-1">
              <div className="absolute inset-0">
                <Image src="/toko-ace.webp" alt="Toko Ace Hardware" fill className="object-cover opacity-40 transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="relative z-10">
                <h3 className="mb-1 text-4xl font-black">250+</h3>
                <p className="mb-2 text-xl font-bold">toko</p>
                <p className="text-sm font-medium leading-snug opacity-90">Terus berkembang untuk memudahkan konsumen.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Bagian promosi (asimetris/bento layout) */}
        <section className="bg-neutral-900 px-6 py-20 text-white">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:grid-rows-2">
              
              {/* Kotak besar kiri (renovasi) */}
              <div className="group relative flex min-h-[400px] flex-col justify-end overflow-hidden bg-neutral-800 p-8 md:col-span-2 md:row-span-2">
                <div className="absolute inset-0">
                  <Image src="/promo-renovasi.jpg" alt="Paket Renovasi Hemat" fill className="object-cover opacity-70 transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/90 via-neutral-900/40 to-transparent"></div>
                </div>
                <div className="relative z-10 max-w-md space-y-4">
                  <span className="bg-red-600 px-3 py-1 text-xs font-bold uppercase tracking-wider">Terlaris</span>
                  <h3 className="text-3xl font-black">Paket Renovasi Hemat</h3>
                  <p className="text-neutral-300">Dapatkan set lengkap bor listrik, palu, dan obeng presisi dengan potongan harga hingga 40% khusus transaksi minggu ini.</p>
                </div>
              </div>

              {/* Kotak kecil kanan atas (penyimpanan) */}
              <div className="group relative flex min-h-[200px] flex-col justify-end overflow-hidden bg-neutral-800 p-6">
                <div className="absolute inset-0">
                  <Image src="/promo-penyimpanan.jpg" alt="Penyimpanan Cerdas" fill className="object-cover opacity-70 transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/90 to-transparent"></div>
                </div>
                <div className="relative z-10">
                  <h3 className="text-xl font-bold">Penyimpanan Cerdas</h3>
                  <a href="#" className="mt-2 inline-block text-sm font-bold text-red-500 hover:text-red-400">Beli Sekarang &rarr;</a>
                </div>
              </div>

              {/* Kotak kecil kanan bawah (lampu) */}
              <div className="group relative flex min-h-[200px] flex-col justify-end overflow-hidden bg-neutral-800 p-6">
                <div className="absolute inset-0">
                  <Image src="/promo-lampu.jpg" alt="Lampu Hemat Energi" fill className="object-cover opacity-70 transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/90 to-transparent"></div>
                </div>
                <div className="relative z-10">
                  <h3 className="text-xl font-bold">Lampu Hemat Energi</h3>
                  <a href="#" className="mt-2 inline-block text-sm font-bold text-red-500 hover:text-red-400">Beli Sekarang &rarr;</a>
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#cc0000] text-white">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row md:gap-0">
            <div className="flex items-center">
              <Image src="/logo-ace.png" alt="Logo Ace Hardware" width={120} height={40} className="h-auto w-auto brightness-0 invert" />
            </div>
            <div className="flex flex-wrap justify-center gap-4 text-sm font-bold md:gap-8">
              <a href="#" className="hover:text-neutral-200">Ace for Business</a>
              <a href="#" className="hover:text-neutral-200">Korporasi</a>
              <a href="#" className="hover:text-neutral-200">Keberlanjutan</a>
              <a href="#" className="hover:text-neutral-200">Karier</a>
              <a href="#" className="hover:text-neutral-200">FAQ</a>
              <a href="#" className="hover:text-neutral-200">Hubungi Kami</a>
            </div>
          </div>
          <div className="mt-8 flex w-full items-center justify-end rounded-md bg-white/20 px-4 py-3 cursor-pointer hover:bg-white/30 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
        <div className="bg-[#990000] px-6 py-4 text-xs font-medium">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row md:gap-0">
            <p>&copy; 2026 Ace Hardware. Hak cipta dilindungi undang-undang.</p>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-neutral-300">Syarat & Ketentuan</a>
              <a href="#" className="hover:text-neutral-300">Kebijakan Privasi</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}