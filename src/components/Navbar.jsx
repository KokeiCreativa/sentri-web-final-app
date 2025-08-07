import React from "react";

export default function Navbar() {
    return (
        <nav className="bg-blue-900 text-white px-6 py-4 flex justify-between items-center shadow-md">
            <h1 className="text-xl font-bold">SENTRI</h1>
            <a
                href="https://wa.me/6281344121216"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded-lg shadow"
            >
                Hubungi Admin
            </a>
        </nav>
    );
}
