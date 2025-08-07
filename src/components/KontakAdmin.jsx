import React from "react";

export default function KontakAdmin() {
    return (
        <section className="space-y-3">
            <h3 className="text-2xl font-semibold text-blue-800">📩 Kontak Admin SENTRI</h3>
            <p className="text-sm text-gray-600">Jika kamu menemukan penipuan atau butuh bantuan langsung, hubungi admin kami.</p>
            <a
                href="https://wa.me/6281344121216"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg shadow hover:bg-green-700"
            >
                Kirim Pesan via WhatsApp
            </a>
        </section>
    );
}
