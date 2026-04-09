export default function NotePad({ 
  monthNotesDict, setMonthNotesDict, 
  dateNotesDict, setDateNotesDict, 
  activeNoteDate, currentMonthIndex, 
  theme, viewMode, setViewMode,
  startDate, endDate
}: any) {
  
  const dateKey = activeNoteDate.toISOString().split('T')[0];
  const currentDateNote = dateNotesDict[dateKey] || "";
  const currentMonthNote = monthNotesDict[currentMonthIndex] || "";

  const handleDateNoteChange = (e: any) => {
    setDateNotesDict({ ...dateNotesDict, [dateKey]: e.target.value });
  };
  const handleMonthNoteChange = (e: any) => {
    setMonthNotesDict({ ...monthNotesDict, [currentMonthIndex]: e.target.value });
  };

  let rangeText = "";
  if (startDate && endDate) {
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; 
    const startStr = startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const endStr = endDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    rangeText = `${startStr} — ${endStr} (${diffDays} Days)`;
  } else if (startDate) {
    rangeText = "Select an end date...";
  }

  return (
    // 1. The Outer Container gets the shifting superhero gradient!
    <div className="h-full flex flex-col bg-hero-mix min-h-[300px] md:min-h-full relative overflow-hidden p-3 md:p-4">
      
      {/* 2. The Comic Book Halftone Overlay */}
      <div className="absolute inset-0 comic-halftone pointer-events-none opacity-60"></div>

      {/* 3. The Frosted Glass Inner Card (Keeps text readable!) */}
      <div className="flex-grow flex flex-col bg-white/85 backdrop-blur-md rounded-xl p-5 md:p-6 shadow-2xl border border-white/40 relative z-10">
        
        <div className="mb-4 border-b-2 border-gray-800 pb-2 flex justify-between items-end">
          <h2 className="text-xl font-black text-gray-900 tracking-tight">
            {viewMode === 'month' 
              ? `${theme.name} Notes` 
              : `Notes: ${activeNoteDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`}
          </h2>
          
          {viewMode === 'date' && (
            <button onClick={() => setViewMode('month')} className="text-xs font-bold text-indigo-600 hover:text-indigo-800 uppercase tracking-wider transition-colors bg-indigo-50 px-2 py-1 rounded">
              ← Back
            </button>
          )}
        </div>

        {rangeText && (
          <div className="mb-4 bg-indigo-600 text-white text-sm font-bold px-3 py-2 rounded-md inline-block w-fit shadow-md">
            🗓️ {rangeText}
          </div>
        )}

        <div className={`mb-4 text-xs font-semibold italic p-3 rounded-lg border-l-4 ${theme.color} bg-white/60 shadow-sm`}>
          🦸‍♂️ <strong>{theme.superheroDate}:</strong> Comic debut of {theme.superhero}!
        </div>
        
        <div key={viewMode === 'month' ? `month-${currentMonthIndex}` : `date-${dateKey}`} className="flex-grow flex flex-col animate-[fadeInUp_0.3s_ease-out_forwards] opacity-0">
          <textarea
            value={viewMode === 'month' ? currentMonthNote : currentDateNote}
            onChange={viewMode === 'month' ? handleMonthNoteChange : handleDateNoteChange}
            placeholder={viewMode === 'month' ? `Write your overall goals for ${theme.name}...` : `Add a specific task for ${activeNoteDate.getDate()}...`}
            className="flex-grow bg-transparent resize-none outline-none text-gray-800 font-medium"
            style={{ 
              backgroundImage: 'repeating-linear-gradient(transparent, transparent 31px, rgba(0,0,0,0.1) 31px, rgba(0,0,0,0.1) 32px)', 
              lineHeight: '32px', 
              paddingTop: '6px' 
            }}
          />
        </div>

      </div>
    </div>
  );
}