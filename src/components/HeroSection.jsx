import React from "react";

export default function HeroSection() {
    return (
        <section className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900">
                SENTRI – Asisten Digital Anti Penipuan & Edukasi Keuangan
            </h2>
            <p className="text-gray-700 text-lg max-w-2xl mx-auto">
                Didesain khusus untuk masyarakat Papua dan daerah rentan, SENTRI membantu mengenali penipuan, memberikan edukasi finansial, dan jadi teman digital terpercaya.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
                <a href="#chat" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow">
                    Mulai Tanya SENTRI
                </a>
                <a href="#deteksi" className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-lg shadow">
                    Deteksi Penipuan
                </a>
                <a href="#edukasi" className="bg-gray-700 hover:bg-gray-800 text-white px-5 py-2 rounded-lg shadow">
                    Dengar Edukasi
                </a>
            </div>
        </section>
    );
}
