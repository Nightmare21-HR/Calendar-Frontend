export default function DateGrid({ currentDate, startDate, endDate, setStartDate, setEndDate, activeNoteDate, setActiveNoteDate, dateNotesDict = {}, setViewMode }: any) {
  const daysOfWeek = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  
  const generateMonthLayout = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const paddingDays = firstDay === 0 ? 6 : firstDay - 1; 
    
    const daysArray = Array(paddingDays).fill(null);
    for (let i = 1; i <= daysInMonth; i++) {
      daysArray.push(new Date(year, month, i));
    }
    return daysArray;
  };

  const handleDayClick = (day: Date) => {
    if (!day) return;
    setActiveNoteDate(day); 
    setViewMode('date'); 
    
    if (!startDate || (startDate && endDate)) {
      setStartDate(day);
      setEndDate(null);
    } else if (day < startDate) {
      setStartDate(day);
    } else {
      setEndDate(day);
    }
  };
  const hasNote = (day: Date) => {
    // SAFETY CHECK: If the day doesn't exist, or the dictionary is missing, safely return false!
    if (!day || !dateNotesDict) return false;
    
    try {
      const dateKey = day.toISOString().split('T')[0];
      return dateNotesDict[dateKey] && dateNotesDict[dateKey].trim().length > 0;
    } catch (error) {
      // If there is any timezone or parsing error, just silently hide the dot instead of crashing
      return false; 
    }
  };

  const checkSelectionState = (day: Date) => {
    if (!day) return "";
    const time = day.getTime();
    const startObj = startDate?.getTime();
    const endObj = endDate?.getTime();

    // Fix: We calculate if it is today so we can keep the ring, but let the background colors shine through!
    const today = new Date();
    const isToday = day.getDate() === today.getDate() && day.getMonth() === today.getMonth() && day.getFullYear() === today.getFullYear();
    const todayRing = isToday ? "ring-2 ring-gray-400 ring-offset-2" : "";

    // 1. High-Contrast Selection Boundaries (Indigo)
    if (time === startObj && time === endObj) return `bg-indigo-600 text-white rounded-full shadow-lg scale-105 ${todayRing}`;
    if (time === startObj) return `bg-indigo-600 text-white rounded-full shadow-md scale-105 ${todayRing}`;
    if (time === endObj) return `bg-indigo-600 text-white rounded-full shadow-md scale-105 ${todayRing}`;
    
    // 2. Soft Highlight for Connected Range
    if (startObj && endObj && time > startObj && time < endObj) return `bg-indigo-100 text-indigo-900 font-bold rounded-full ${todayRing}`;
    
    // 3. Current Day Marker (if not selected)
    if (isToday) return "text-gray-900 font-black ring-2 ring-gray-300 rounded-full";

    // 4. Default Hover State
    return "text-gray-700 font-medium hover:bg-gray-100 rounded-full hover:scale-110 active:scale-95 transition-all duration-200";
  };
  return (
    <div className="p-6 md:p-8">
      {/* Slightly larger, softer day headers */}
      <div className="grid grid-cols-7 mb-6 text-center text-xs font-bold text-gray-400 tracking-wider">
        {daysOfWeek.map(day => <div key={day}>{day}</div>)}
      </div>
      
      <div className="grid grid-cols-7 gap-y-3 text-center text-base relative">
        {generateMonthLayout().map((day, index) => (
          <div key={index} className="px-1 py-1 relative flex justify-center">
            {/* Added larger touch targets and smooth transitions to the button */}
            <button 
              onClick={() => handleDayClick(day)}
              disabled={!day}
              className={`w-11 h-11 flex items-center justify-center transition-all duration-200 ease-out outline-none ${checkSelectionState(day)} ${!day ? 'invisible' : ''}`}
            >
              {day ? day.getDate() : ""}
            </button>
            
            {/* The note indicator is now absolutely centered under the button */}
            {day && hasNote(day) && (
               <div className="absolute bottom-[-2px] left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-red-500 rounded-full shadow-sm"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}