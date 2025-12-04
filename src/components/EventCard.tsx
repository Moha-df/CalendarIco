import { CalendarEvent } from "@/lib/calendarParser";

interface EventCardProps {
  event: CalendarEvent;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function EventCard({ event }: EventCardProps) {
  const isCC = event.summary.toUpperCase().includes("CC");
  const isSoutenance = event.summary.toUpperCase().includes("SOUTENANCE");
  const isSpecial = isCC || isSoutenance;

  const color = isSpecial
    ? "border-l-violet-500 bg-violet-950 hover:bg-violet-900"
    : "border-l-gray-600 bg-gray-900 hover:bg-gray-800";

  const startTime = formatTime(event.start);
  const endTime = formatTime(event.end);

  return (
    <div
      className={`border-l-4 rounded px-2 py-2 md:px-3 md:py-3 text-xs md:text-sm transition-colors cursor-pointer ${color}`}
    >
      <div className={`font-semibold truncate text-xs md:text-sm ${
        isSpecial ? "text-white" : "text-gray-200"
      }`}>
        {event.summary}
      </div>
      <div className={`text-xs mt-1 ${
        isSpecial ? "text-gray-300" : "text-gray-500"
      }`}>
        {startTime} - {endTime}
      </div>
      {event.location && (
        <div className={`text-xs mt-1 truncate ${
          isSpecial ? "text-gray-400" : "text-gray-600"
        }`}>
          {event.location}
        </div>
      )}
    </div>
  );
}
