"use client";

import { CalendarEvent } from "@/lib/calendarParser";
import TimeGridEvent from "./TimeGridEvent";

interface TimeGridDayProps {
  date: Date;
  events: CalendarEvent[];
  isWeekend: boolean;
  onEventClick: (event: CalendarEvent) => void;
}

const DAY_NAMES = [
  "Dimanche",
  "Lundi",
  "Mardi",
  "Mercredi",
  "Jeudi",
  "Vendredi",
  "Samedi",
];

export default function TimeGridDay({
  date,
  events,
  isWeekend,
  onEventClick,
}: TimeGridDayProps) {
  const dayName = DAY_NAMES[date.getDay()];
  const dayNum = date.getDate();
  const formattedDate = date.toLocaleDateString("fr-FR", {
    month: "short",
  });

  const GRID_START = 7.5; // 7h30
  const GRID_END = 20; // 20h
  const PIXEL_PER_HOUR = 60; // 60px par heure
  const TOTAL_HOURS = GRID_END - GRID_START; // 12.5 heures
  const TOTAL_HEIGHT = TOTAL_HOURS * PIXEL_PER_HOUR; // 750px
  
  const HOURS = [];

  // Générer les heures de 7h30 à 20h
  for (let h = Math.ceil(GRID_START); h <= GRID_END; h++) {
    HOURS.push(h);
  }

  return (
    <div
      className={`flex flex-col h-full rounded-none md:rounded-lg border-r md:border border-gray-700 overflow-hidden ${
        isWeekend ? "bg-gray-900" : "bg-gray-950"
      }`}
    >
      {/* Header */}
      <div
        className={`p-0.5 md:p-4 border-b border-gray-700 ${
          isWeekend ? "bg-gray-800" : "bg-black"
        } flex-shrink-0`}
      >
        <div className="text-[8px] md:text-sm font-semibold text-gray-300 truncate">
          {dayName}
        </div>
        <div className="text-xs md:text-2xl font-bold text-white">
          {dayNum}
        </div>
        <div className="text-[7px] md:text-xs text-gray-500 uppercase">{formattedDate}</div>
      </div>

      {/* Time Grid */}
      <div className="flex-1 overflow-hidden rounded-b-lg">
        <div className="relative w-full" style={{ height: `${TOTAL_HEIGHT}px` }}>
          {/* Grid lines */}
          <div className="absolute inset-0">
            {HOURS.map((hour) => {
              const offsetFromStart = hour - GRID_START;
              const topPosition = offsetFromStart * PIXEL_PER_HOUR;
              return (
                <div
                  key={hour}
                  className="absolute w-full border-t border-dotted border-gray-700"
                  style={{ top: `${topPosition}px` }}
                />
              );
            })}
          </div>

          {/* Events */}
          <div className="absolute inset-0">
            {events.map((event, index) => (
              <TimeGridEvent 
                key={index} 
                event={event} 
                dayStart={date}
                gridStart={GRID_START}
                pixelPerHour={PIXEL_PER_HOUR}
                onClick={() => onEventClick(event)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
