import { CalendarEvent } from "@/lib/calendarParser";
import EventCard from "./EventCard";

const DAY_NAMES = [
  "Dimanche",
  "Lundi",
  "Mardi",
  "Mercredi",
  "Jeudi",
  "Vendredi",
  "Samedi",
];

interface DayColumnProps {
  date: Date;
  events: CalendarEvent[];
  isWeekend: boolean;
}

export default function DayColumn({
  date,
  events,
  isWeekend,
}: DayColumnProps) {
  const dayName = DAY_NAMES[date.getDay()];
  const dayNum = date.getDate();
  const formattedDate = date.toLocaleDateString("fr-FR", {
    month: "short",
  });

  return (
    <div
      className={`flex flex-col rounded-lg border border-gray-700 overflow-hidden ${
        isWeekend ? "bg-gray-900" : "bg-gray-950"
      }`}
    >
      {/* Header */}
      <div className={`p-3 md:p-4 border-b border-gray-700 ${
        isWeekend ? "bg-gray-800" : "bg-black"
      }`}>
        <div className="text-xs md:text-sm font-semibold text-gray-300 truncate">
          {dayName}
        </div>
        <div className="text-lg md:text-2xl font-bold text-white">
          {dayNum}
        </div>
        <div className="text-xs text-gray-500 uppercase">{formattedDate}</div>
      </div>

      {/* Events */}
      <div className="flex-1 overflow-y-auto p-2 md:p-3 space-y-2">
        {events.length === 0 ? (
          <div className="text-xs text-gray-600 text-center py-8">
            Pas de cours
          </div>
        ) : (
          events.map((event, index) => (
            <EventCard key={index} event={event} />
          ))
        )}
      </div>
    </div>
  );
}
