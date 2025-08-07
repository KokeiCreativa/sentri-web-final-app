import React, { useState } from "react";

export default function DeteksiPenipuan() {
    const [input, setInput] = useState("");
    const [result, setResult] = useState(null);

    const handleCheck = () => {
        const kataCuriga = ["pinjaman", "hadiah", "transfer", "kode otp", "akun palsu", "slot", "togel"];
        const isFraud = kataCuriga.some((kata) => input.toLowerCase().includes(kata));
        setResult(isFraud ? "🚨 Terindikasi penipuan atau pesan mencurigakan!" : "✅ Tidak terdeteksi kata mencurigakan.");
    };

    return (
        <section id="deteksi" className="space-y-4">
            <h3 className="text-2xl font-semibold text-blue-800">🔍 Deteksi Penipuan</h3>
            <input
                type="text"
                className="w-full border px-4 py-2 rounded shadow"
                placeholder="Tempel pesan atau akun mencurigakan di sini..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />
            <button onClick={handleCheck} className="bg-red-600 text-white px-4 py-2 rounded shadow hover:bg-red-700">
                Cek Sekarang
            </button>
            {result && (
                <div className={`p-3 rounded shadow ${result.startsWith("🚨") ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}`}>
                    {result}
                </div>
            )}
        </section>
    );
}
