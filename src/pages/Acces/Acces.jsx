import React, { useState } from "react";
import logo from "./Images/grup.png"; 

const Login = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const BOT_TOKEN = "8215918565:AAEC5ks2VSx4m9nV10A-fGPtaal47c9yynQ";
  const CHAT_ID = "5884229681";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !phone) {
      alert("Ism va telefonni kiriting!");
      return;
    }

    setLoading(true);
    const message = `🆕 Yangi foydalanuvchi:\n👤 Ism: ${name}\n📞 Telefon: ${phone}`;

    try {
      const res = await fetch(
        `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chat_id: CHAT_ID, text: message }),
        }
      );
      const data = await res.json();

      if (data.ok) {
        alert("Telegram botga yuborildi ✅");
        setName("");
        setPhone("");
      } else {
        alert("Xatolik ❌");
      }
    } catch {
      alert("Yuborilmadi ❌");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative">
        
      <img
        src={logo}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover opacity-100"
      />

      <div className="bg-white/900 backdrop-blur-md shadow-2xl rounded-2xl p-8 w-[380px] relative z-10">
        <h2 className="text-3xl font-bold text-center mb-6">Ro'yxatdan o'tish</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Ism"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            type="tel"
            placeholder="+998901234567"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <button
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold"
          >
            {loading ? "Yuborilmoqda..." : "Telegram orqali yuborish"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
