import React from "react";

const BrandBadge = () => {
  return (
    <div className="fixed bottom-4 left-4 z-[10000] flex items-center gap-2.5 px-3.5 py-2 bg-[#222222]/90 backdrop-blur-md border border-white/5 rounded-2xl shadow-xl transition-all hover:scale-105 cursor-default">
      <div className="w-6 h-6 rounded-full overflow-hidden flex-shrink-0">
        <img 
          src="/logo.png" 
          alt="Logo" 
          className="w-full h-full object-cover"
        />
      </div>
      <span className="text-white/95 text-[15px] font-normal tracking-tight">
        Renu's birthday
      </span>
    </div>
  );
};

export default BrandBadge;
