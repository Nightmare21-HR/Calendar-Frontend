export default function SpecialBackground({ superhero }: { superhero: string }) {
  // 1. Spider-Man: Web Shooters
  if (superhero === "Spider-Man") return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute top-0 left-0 h-[2px] bg-white/80 origin-left animate-[shootWeb_3s_infinite_ease-out]" style={{ transform: 'rotate(35deg)' }}></div>
      <div className="absolute top-0 right-0 h-[2px] bg-white/80 origin-left animate-[shootWeb_4s_infinite_ease-out]" style={{ transform: 'rotate(145deg)', animationDelay: '1.2s' }}></div>
    </div>
  );

  // 2. Batman: Heavy Rain
  if (superhero === "Batman") return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-slate-900">
      {[...Array(20)].map((_, i) => (
        <div key={i} className="absolute top-[-10%] w-[1px] h-[20vh] bg-gradient-to-b from-transparent to-blue-200/50 animate-[fallRain_0.8s_linear_infinite]"
          style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random()}s` }}></div>
      ))}
      <div className="absolute inset-0 bg-white/10 animate-[lightning_7s_infinite]"></div>
    </div>
  );

  // 3. Superman: Red and Blue Flying Streaks
  if (superhero === "Superman") return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-blue-900/40">
      {[...Array(8)].map((_, i) => (
        <div key={i} className={`absolute left-[-10%] h-[4px] w-[40vw] blur-[2px] animate-[speedForce_2s_ease-in-out_infinite] ${i % 2 === 0 ? 'bg-red-500' : 'bg-blue-400'}`}
          style={{ top: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 3}s` }}></div>
      ))}
    </div>
  );

// 4. Wonder Woman: Glowing Metallic Sword Slashes
  if (superhero === "Wonder Woman") return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-slate-900/60">
      
      {/* Strike 1: Top Left to Bottom Right */}
      <div 
        className="absolute top-[10%] left-[-10%] h-[4px] bg-white origin-left shadow-[0_0_15px_#fcd34d]" 
        style={{ transform: 'rotate(35deg)', animation: 'amazonStrike 2s infinite ease-out' }}
      ></div>
      
      {/* Strike 2: Bottom Left to Top Right (Crossing strike) */}
      <div 
        className="absolute bottom-[20%] left-[-10%] h-[5px] bg-white origin-left shadow-[0_0_15px_#fcd34d]" 
        style={{ transform: 'rotate(-25deg)', animation: 'amazonStrike 2.5s infinite ease-out 0.4s' }}
      ></div>

      {/* Strike 3: A delayed, massive horizontal cleave */}
      <div 
        className="absolute top-[50%] left-[-10%] h-[6px] bg-yellow-100 origin-left shadow-[0_0_20px_#fcd34d]" 
        style={{ transform: 'rotate(5deg)', animation: 'amazonStrike 3s infinite ease-in 1.2s' }}
      ></div>
    </div>
  );
  // 5. Iron Man: Arc Reactor Glow
  if (superhero === "Iron Man") return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 flex items-center justify-center bg-red-900/30">
      <div className="w-[150px] h-[150px] bg-cyan-400/20 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute w-[100px] h-[100px] border-[10px] border-cyan-300 rounded-full animate-[radialPulse_2s_infinite]"></div>
    </div>
  );

  // 6. Captain America: Floating Red/White/Blue Stars
  if (superhero === "Captain America") return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {[...Array(15)].map((_, i) => (
        <div key={i} className={`absolute animate-[floatUp_4s_linear_infinite] text-2xl ${i % 3 === 0 ? 'text-red-500' : i % 3 === 1 ? 'text-white' : 'text-blue-500'}`}
          style={{ left: `${Math.random() * 100}%`, bottom: '-10%', animationDelay: `${Math.random() * 4}s` }}>★</div>
      ))}
    </div>
  );

  // 7. Thor: Thunderstorm

  if (superhero === "Thor") return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-slate-900/60">
      {/* Background ambient flashes */}
      <div className="absolute inset-0 bg-cyan-300/20 animate-[lightning_4s_infinite]"></div>
      <div className="absolute inset-0 bg-white/30 animate-[lightning_6s_infinite]" style={{animationDelay: '1.5s'}}></div>

      {/* Massive Left Lightning Bolt */}
      <svg 
        className="absolute top-[-5%] left-[15%] w-48 h-auto text-cyan-200 animate-[lightning_4s_infinite] drop-shadow-[0_0_20px_rgba(34,211,238,0.8)]" 
        viewBox="0 0 24 24" fill="currentColor" style={{ transform: 'rotate(10deg)' }}
      >
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>

      {/* Secondary Right Lightning Bolt */}
      <svg 
        className="absolute top-[-10%] right-[20%] w-32 h-auto text-white animate-[lightning_6s_infinite] drop-shadow-[0_0_25px_rgba(255,255,255,1)]" 
        viewBox="0 0 24 24" fill="currentColor" style={{ animationDelay: '1.5s', transform: 'rotate(-15deg)' }}
      >
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    </div>
  );
  // 8. The Flash: Yellow Speed Lightning
  if (superhero === "The Flash") return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-red-900/40">
      {[...Array(10)].map((_, i) => (
        <div key={i} className="absolute left-[-10%] h-[3px] w-[30vw] bg-yellow-400 blur-[2px] animate-[speedForce_0.8s_linear_infinite]"
          style={{ top: `${Math.random() * 100}%`, animationDelay: `${Math.random()}s` }}></div>
      ))}
    </div>
  );

  // 9. The X-Men: Cerebro Scanning Lines
  if (superhero === "The X-Men") return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <div className="w-full h-[5px] bg-purple-500 shadow-[0_0_15px_#a855f7] animate-[fallRain_3s_linear_infinite]"></div>
    </div>
  );

  // 10. Black Panther: Vibranium Purple Shockwaves
  if (superhero === "Black Panther") return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 flex items-end justify-center pb-20">
      <div className="absolute w-[300px] h-[100px] border-purple-500 rounded-[100%] animate-[kineticWave_2s_infinite]"></div>
    </div>
  );

  // 11. Doctor Strange: Magic Sparks
  if (superhero === "Doctor Strange") return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-orange-900/30">
      {[...Array(25)].map((_, i) => (
        <div key={i} className="absolute rounded-full bg-orange-400 blur-[1px] animate-[floatUp_4s_ease-in-out_infinite]"
          style={{ width: `${Math.random() * 6 + 2}px`, height: `${Math.random() * 6 + 2}px`, left: `${Math.random() * 100}%`, bottom: `-10%`, animationDelay: `${Math.random() * 4}s` }}></div>
      ))}
    </div>
  );

  // 12. The Hulk: Gamma Radiation Fog/Orbs
  if (superhero === "The Hulk") return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-green-900/20">
      {[...Array(10)].map((_, i) => (
        <div key={i} className="absolute rounded-full bg-green-500/30 blur-2xl animate-[floatUp_6s_ease-in-out_infinite]"
          style={{ width: '100px', height: '100px', left: `${Math.random() * 100}%`, bottom: `-20%`, animationDelay: `${Math.random() * 5}s` }}></div>
      ))}
    </div>
  );

  return <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-black pointer-events-none z-0"></div>;
}