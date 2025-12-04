"use client";

import { CalendarEvent } from "@/lib/calendarParser";

interface TimeGridEventProps {
  event: CalendarEvent;
  dayStart: Date;
  gridStart: number;
  pixelPerHour: number;
  onClick: () => void;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getMinutesFromMidnight(date: Date): number {
  return date.getHours() * 60 + date.getMinutes();
}

export default function TimeGridEvent({ event, dayStart, gridStart, pixelPerHour, onClick }: TimeGridEventProps) {
  const isCC = event.summary.toUpperCase().includes("CC");
  const isSoutenance = event.summary.toUpperCase().includes("SOUTENANCE");
  const isTiersTemps = event.summary.toUpperCase().includes("TIERS TEMPS");
  const isSpecial = isCC || isSoutenance || isTiersTemps;

  const color = isSpecial
    ? "border-l-violet-500 bg-violet-950 hover:bg-violet-900"
    : "border-l-gray-600 bg-gray-900 hover:bg-gray-800";

  const textColor = isSpecial ? "text-white" : "text-gray-200";
  const timeColor = isSpecial ? "text-gray-300" : "text-gray-500";

  // Convertir les heures en décimales (ex: 8h30 = 8.5)
  const eventStartHour = event.start.getHours() + event.start.getMinutes() / 60;
  const eventEndHour = event.end.getHours() + event.end.getMinutes() / 60;
  
  // Calculer la position et hauteur en pixels
  const topPixels = (eventStartHour - gridStart) * pixelPerHour;
  const heightPixels = (eventEndHour - eventStartHour) * pixelPerHour;

  const startTime = formatTime(event.start);
  const endTime = formatTime(event.end);
  
  // Déterminer si c'est un événement court (moins de 45 minutes)
  const durationMinutes = (eventEndHour - eventStartHour) * 60;
  const isShortEvent = durationMinutes < 45;

  return (
    <div
      className={`absolute left-0 right-0 border-l-2 md:border-l-4 rounded px-0.5 md:px-2 py-0.5 md:py-2 text-xs transition-colors cursor-pointer overflow-hidden ${color}`}
      style={{
        top: `${topPixels}px`,
        height: `${heightPixels}px`,
        minHeight: "1.5rem",
      }}
      onClick={onClick}
    >
      <div className={`font-semibold truncate text-[8px] md:text-xs leading-tight ${textColor}`}>
        {event.summary}
      </div>
      {!isShortEvent && (
        <>
          <div className={`text-[7px] md:text-xs mt-0.5 md:mt-1 leading-tight truncate ${timeColor}`}>
            {startTime} - {endTime}
          </div>
          {event.location && (
            <div className={`text-[7px] md:text-xs mt-0.5 md:mt-1 truncate leading-tight ${isSpecial ? "text-gray-400" : "text-gray-600"}`}>
             {event.location}
            </div>
          )}
        </>
      )}
      {isShortEvent && (
        <div className={`text-[7px] md:text-[10px] leading-tight truncate ${timeColor}`}>
          {startTime}
        </div>
      )}
    </div>
  );
}
