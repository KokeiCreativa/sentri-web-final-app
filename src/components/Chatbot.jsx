import React, { useState } from "react";

export default function Chatbot() {
    const [messages, setMessages] = useState([
        { sender: "bot", text: "Halo! Saya SENTRI. Apa yang ingin kamu tanyakan hari ini?" }
    ]);
    const [input, setInput] = useState("");

    const handleSend = async () => {
        if (!input.trim()) return;

        const newMessages = [...messages, { sender: "user", text: input }];
        setMessages(newMessages);

        try {
            const response = await fetch("http://localhost:8000/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: input })
            });
            const data = await response.json();
            setMessages([...newMessages, { sender: "bot", text: data.reply }]);
        } catch (error) {
            setMessages([...newMessages, { sender: "bot", text: "⚠️ Gagal menghubungi server." }]);
        }

        setInput("");
    };

    return (
        <section id="chat" className="space-y-4">
            <h3 className="text-2xl font-semibold text-blue-800">🤖 Chatbot Interaktif</h3>
            <div className="bg-white border rounded-lg shadow p-4 space-y-2 h-80 overflow-y-auto">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`text-sm ${msg.sender === "bot" ? "text-left text-blue-700" : "text-right text-gray-800"}`}>
                        <span className="block bg-gray-100 rounded px-3 py-2 inline-block max-w-xs">{msg.text}</span>
                    </div>
                ))}
            </div>
            <div className="flex gap-2">
                <input
                    type="text"
                    className="flex-grow border px-4 py-2 rounded shadow"
                    placeholder="Tulis pesan..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                />
                <button onClick={handleSend} className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700">
                    Kirim
                </button>
            </div>
        </section>
    );
}
