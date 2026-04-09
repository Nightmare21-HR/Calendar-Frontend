"use client";
import { useState } from "react";
import HeroHeader from "./HeroHeader";
import DateGrid from "./DateGrid";
import NotePad from "./NotePad";
import { themes } from "../data/themes";
import SpecialBackground from "./SpecialBackground";


export default function CalendarContainer() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  
  // Dual Note System
  const [monthNotesDict, setMonthNotesDict] = useState<Record<number, string>>({});
  const [dateNotesDict, setDateNotesDict] = useState<Record<string, string>>({});
  
  // Track what the user is currently editing
  const [activeNoteDate, setActiveNoteDate] = useState<Date>(new Date());
  const [viewMode, setViewMode] = useState<'month' | 'date'>('month');

  const currentTheme = themes[currentDate.getMonth()] || themes[0];

  const navigateMonth = (direction: number) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1));
    setViewMode('month'); // Reset to month view when navigating
  };
return (
    <div className="min-h-screen flex items-center justify-center p-4 transition-all duration-700 relative bg-black">
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md z-0"></div>

      {/* Background Engine */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <SpecialBackground superhero={currentTheme.superhero} />
      </div>

      {/* RESPONSIVE CONTAINER:
        flex-col (Mobile: Stacked vertically)
        lg:flex-row (Desktop: Side-by-side panels)
      */}
      <div className="max-w-5xl w-full bg-white rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col lg:flex-row relative z-10 lg:min-h-[600px]">
        
        {/* LEFT PANEL (Hero Image): 
          h-[350px] (Mobile: Fixed height so user can scroll down to calendar)
          lg:h-auto lg:w-1/3 (Desktop: Fills left column)
        */}
        <div className="w-full lg:w-1/3 h-[350px] lg:h-auto relative flex-shrink-0">
          <HeroHeader theme={currentTheme} year={currentDate.getFullYear()} onNavigate={navigateMonth} />
        </div>

        {/* RIGHT PANEL (Calendar + Notes):
          flex-col (Mobile: Calendar sits on top of Notes)
          md:flex-row (Tablet/Desktop: Side-by-side inner split)
        */}
        <div className="w-full lg:w-2/3 flex flex-col md:flex-row">
          
          {/* Calendar Grid */}
          <div className="w-full md:w-[55%] flex flex-col justify-center">
            <DateGrid 
              currentDate={currentDate} 
              startDate={startDate} 
              endDate={endDate} 
              setStartDate={setStartDate} 
              setEndDate={setEndDate}
              activeNoteDate={activeNoteDate}
              setActiveNoteDate={setActiveNoteDate}
              dateNotesDict={dateNotesDict}
              setViewMode={setViewMode}
            />
          </div>

          {/* Notes Section */}
          <div className="w-full md:w-[45%] border-t md:border-t-0 md:border-l border-gray-200">
            <NotePad 
              monthNotesDict={monthNotesDict}
              setMonthNotesDict={setMonthNotesDict}
              dateNotesDict={dateNotesDict} 
              setDateNotesDict={setDateNotesDict} 
              activeNoteDate={activeNoteDate}
              currentMonthIndex={currentDate.getMonth()}
              theme={currentTheme} 
              viewMode={viewMode}
              setViewMode={setViewMode}
              startDate={startDate}
              endDate={endDate}
            />
          </div>

        </div>
      </div>
    </div>
  );
};