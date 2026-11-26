// 1. Data Materi (Disesuaikan dengan kebutuhan Siswa SMP Kelas VII)
const materiProvinsi = {
    "Aceh": "Aceh terletak di ujung paling barat Indonesia dan dikenal dengan julukan Serambi Mekkah. Wilayah ini memiliki sejarah perjuangan yang kuat dan kekayaan alam yang melimpah, seperti kopi Gayo.",
    "Sumatera Utara": "Sumatera Utara terkenal dengan Danau Toba, sebuah danau vulkanik terbesar di dunia yang terbentuk dari letusan supervulkan jutaan tahun lalu.",
    "Jawa Barat": "Jawa Barat beribukota di Bandung. Wilayah ini merupakan salah satu provinsi dengan penduduk terbanyak di Indonesia dan terkenal dengan kebudayaan Sunda.",
    "Jakarta Raya": "DKI Jakarta adalah pusat pemerintahan dan ekonomi Indonesia. Kota metropolitan ini merupakan wilayah paling padat penduduk di Nusantara.",
    "Bali": "Bali dikenal di seluruh dunia sebagai Pulau Dewata. Wilayah ini sangat terkenal dengan keindahan pantai, kesenian, dan budaya Hindu yang kental.",
    "Papua": "Provinsi Papua berada di ujung timur Indonesia. Wilayah ini memiliki keanekaragaman hayati yang sangat kaya dan pegunungan tinggi seperti Puncak Jaya yang bersalju.",
    "Kalimantan Timur": "Kalimantan Timur adalah lokasi dari Ibu Kota Nusantara (IKN) yang baru. Wilayah ini kaya akan sumber daya alam berupa batu bara dan hutan hujan tropis."
    // Tambahkan provinsi lain di sini
};

// 2. Setup Audio Effects menggunakan Howler.js
// Menggunakan URL audio publik gratis untuk contoh. Anda bisa menggantinya dengan file lokal seperti 'audio/hover.mp3'
const hoverSound = new Howl({
    src: ['https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3'], // Suara "pop" kecil
    volume: 0.1
});

const clickSound = new Howl({
    src: ['https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3'], // Suara klik tegas
    volume: 0.4
});

const modalCloseSound = new Howl({
    src: ['https://assets.mixkit.co/active_storage/sfx/2572/2572-preview.mp3'], // Suara "swoosh"
    volume: 0.2
});

// 3. Animasi Intro saat Halaman Dimuat (GSAP)
window.addEventListener('DOMContentLoaded', () => {
    // Animasi masuk untuk teks header
    gsap.from(".main-title", { duration: 1, y: -50, opacity: 0, ease: "bounce.out" });
    gsap.from(".subtitle", { duration: 1, y: -20, opacity: 0, delay: 0.3, ease: "back.out(1.7)" });
    
    // Animasi masuk untuk tombol bawah
    gsap.from(".nav-buttons button", { 
        duration: 0.8, 
        y: 50, 
        opacity: 0, 
        stagger: 0.2, 
        ease: "power3.out",
        delay: 0.5
    });

    // Animasi Pop-up per provinsi di Peta
    gsap.from("#features path", {
        duration: 0.6,
        scale: 0,
        opacity: 0,
        stagger: 0.02, // Muncul berurutan dengan sangat cepat
        ease: "back.out(1.5)",
        delay: 0.2,
        transformOrigin: "center center"
    });
});

// 4. Interaksi Peta (Hover & Click)
const semuaProvinsi = document.querySelectorAll('#features path');

semuaProvinsi.forEach(provinsi => {
    // Efek Hover (Audio + Animasi SVG)
    provinsi.addEventListener('mouseenter', function() {
        hoverSound.play();
        // Sedikit membesar menggunakan GSAP saat dihover
        gsap.to(this, { scale: 1.02, duration: 0.2, transformOrigin: "center center" });
    });

    provinsi.addEventListener('mouseleave', function() {
        // Kembalikan ukuran semula
        gsap.to(this, { scale: 1, duration: 0.2, transformOrigin: "center center" });
    });

    // Efek Klik (Buka Modal)
    provinsi.addEventListener('click', function() {
        clickSound.play();
        
        let namaProvinsi = this.getAttribute('name'); 
        let deskripsi = materiProvinsi[namaProvinsi] || `Informasi detail mengenai wilayah provinsi ${namaProvinsi} sedang dalam tahap pembaruan materi kelas VII.`;
        
        // Isi konten modal
        document.getElementById('provName').innerText = namaProvinsi.toUpperCase();
        document.getElementById('provDesc').innerText = deskripsi;
        
        // Animasi buka modal dengan GSAP
        const modal = document.getElementById('infoModal');
        const modalContent = document.getElementById('modalContent');
        
        modal.classList.remove('hidden');
        modal.classList.add('flex'); // Pakai flex agar letaknya di tengah
        
        // Fade in background gelap
        gsap.fromTo(modal, { opacity: 0 }, { opacity: 1, duration: 0.3 });
        
        // Pop-up animasi untuk kotak putihnya
        gsap.fromTo(modalContent, 
            { scale: 0.5, y: 50, opacity: 0 }, 
            { scale: 1, y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.2)" }
        );
    });
});

// 5. Fungsi Tutup Modal
function closeInfo() {
    modalCloseSound.play();
    
    const modal = document.getElementById('infoModal');
    const modalContent = document.getElementById('modalContent');
    
    // Animasi menghilang untuk kotak
    gsap.to(modalContent, { 
        scale: 0.8, 
        y: -30, 
        opacity: 0, 
        duration: 0.3, 
        ease: "power2.in" 
    });
    
    // Fade out background gelap
    gsap.to(modal, { 
        opacity: 0, 
        duration: 0.3, 
        delay: 0.1,
        onComplete: () => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }
    });
}

// 6. Fungsi Tombol Kuis (Bisa Anda kembangkan nanti)
function startQuiz() {
    clickSound.play();
    // Arahkan ke halaman kuis atau jalankan modul kuis
    alert("Modul Kuis Evaluasi akan segera dimulai!");
}