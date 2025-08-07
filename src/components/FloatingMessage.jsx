import React, { useState, useEffect } from "react";

export default function FloatingMessage() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 8000);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-4 z-50">
      <div className="bg-yellow-100 text-yellow-800 border border-yellow-400 px-4 py-3 rounded-lg shadow-lg max-w-xs w-full text-sm md:text-base">
        ⚠️ Waspada penipuan digital. Jangan klik link dari nomor tak dikenal!
      </div>
    </div>
  );
}
