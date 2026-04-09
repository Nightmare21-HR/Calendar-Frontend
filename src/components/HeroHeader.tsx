"use client";
import { useState } from "react";

export default function HeroHeader({ theme, year, onNavigate }: any) {
  const [imgError, setImgError] = useState(false);

  return (
    // Removed the horizontal height constraint. It now fills the vertical space.
    <div className={`absolute inset-0 w-full h-full ${imgError ? 'bg-slate-800' : 'bg-gray-200'}`}>
      
      {!imgError && (
        <img 
          src={theme.heroBg} 
          alt={theme.superhero} 
          onError={() => setImgError(true)} 
          className="absolute inset-0 w-full h-full object-cover" 
          style={{ objectPosition: 'center 20%' }} // Helps keep faces/focal points in view!
        />
      )}
      
      {/* Updated gradient to be stronger at the bottom for readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
      
      {/* Navigation and Text are now stacked beautifully at the bottom */}
      <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-4 text-white z-10">
        <div>
          <h1 className="text-5xl font-black tracking-wider uppercase mb-1">{theme.name}</h1>
          <p className="text-lg font-medium text-gray-300 tracking-wide">{year} • {theme.superhero}</p>
        </div>
        
        <div className="flex gap-3">
          <button onClick={() => { setImgError(false); onNavigate(-1); }} className="p-3 bg-white/20 hover:bg-white/30 rounded-lg transition backdrop-blur-md flex-1 text-center font-bold">← Prev</button>
          <button onClick={() => { setImgError(false); onNavigate(1); }} className="p-3 bg-white/20 hover:bg-white/30 rounded-lg transition backdrop-blur-md flex-1 text-center font-bold">Next →</button>
        </div>
      </div>
    </div>
  );
}