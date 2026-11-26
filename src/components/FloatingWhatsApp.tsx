import React, { useState } from 'react';
import { MessageSquare, X } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-6 left-6 z-40 flex items-center gap-3">
      {/* Tooltip */}
      {showTooltip && (
        <div className="relative bg-white text-slate-800 text-xs font-bold py-2 px-3.5 rounded-2xl shadow-elevated border border-slate-200 hidden sm:flex items-center gap-2 animate-bounce">
          <span>مستشارك المالي متواجد الآن على واتساب!</span>
          <button
            onClick={() => setShowTooltip(false)}
            className="text-slate-400 hover:text-slate-600"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Button */}
      <a
        href="https://wa.me/201093865290?text=مرحباً%20Financial%20Solutions،%20أود%20الاستفسار%20عن%20خدماتكم"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل عبر واتساب"
        className="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-elevated flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 group"
      >
        <MessageSquare className="w-7 h-7 fill-white group-hover:rotate-12 transition-transform" />
      </a>
    </div>
  );
};
