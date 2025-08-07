import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import WarningBanner from "./components/WarningBanner";
import Chatbot from "./components/Chatbot";
import DeteksiPenipuan from "./components/DeteksiPenipuan";
import KontakAdmin from "./components/KontakAdmin";
import FloatingMessage from "./components/FloatingMessage";

export default function App() {
    return (
        <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
            {/* Navigasi Atas */}
            <Navbar />

            {/* Konten Utama */}
            <main className="max-w-4xl mx-auto px-4 py-6 space-y-12">
                {/* Hero Section */}
                <HeroSection />

                {/* Banner Peringatan Umum */}
                <WarningBanner />

                {/* Chatbot Interaktif */}
                <Chatbot />

                {/* Deteksi Penipuan */}
                <DeteksiPenipuan />

                {/* Kontak Admin via WhatsApp */}
                <KontakAdmin />
            </main>

            {/* Floating Message Notifikasi Kanan Bawah */}
            <FloatingMessage />
        </div>
    );
}
