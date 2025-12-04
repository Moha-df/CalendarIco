"use client";

import { CalendarEvent } from "@/lib/calendarParser";

interface EventModalProps {
  event: CalendarEvent | null;
  onClose: () => void;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDate(date: Date): string {
  return date.toLocaleDateString("fr-FR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function getDuration(start: Date, end: Date): string {
  const diffMs = end.getTime() - start.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const hours = Math.floor(diffMins / 60);
  const minutes = diffMins % 60;
  
  if (hours > 0 && minutes > 0) {
    return `${hours}h${minutes}min`;
  } else if (hours > 0) {
    return `${hours}h`;
  } else {
    return `${minutes}min`;
  }
}

export default function EventModal({ event, onClose }: EventModalProps) {
  if (!event) return null;

  const isCC = event.summary.toUpperCase().includes("CC");
  const isSoutenance = event.summary.toUpperCase().includes("SOUTENANCE");
  const isTiersTemps = event.summary.toUpperCase().includes("TIERS TEMPS");
  const isSpecial = isCC || isSoutenance || isTiersTemps;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-gray-900 rounded-lg max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div
          className={`p-6 border-b border-gray-700 ${
            isSpecial ? "bg-violet-950" : "bg-gray-800"
          }`}
        >
          <div className="flex items-start justify-between">
            <h2 className="text-2xl font-bold text-white pr-4">
              {event.summary}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors flex-shrink-0"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
          {isSpecial && (
            <div className="mt-2 inline-block px-3 py-1 bg-violet-500 text-white text-sm font-semibold rounded-full">
              {isCC ? "Contrôle Continu" : isSoutenance ? "Soutenance" : "Tiers Temps"}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Date */}
          <div className="flex items-start space-x-3">
            <svg
              className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <div>
              <div className="text-sm text-gray-400">Date</div>
              <div className="text-white font-medium capitalize">
                {formatDate(event.start)}
              </div>
            </div>
          </div>

          {/* Time */}
          <div className="flex items-start space-x-3">
            <svg
              className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <div>
              <div className="text-sm text-gray-400">Horaire</div>
              <div className="text-white font-medium">
                {formatTime(event.start)} - {formatTime(event.end)}
              </div>
              <div className="text-sm text-gray-500 mt-1">
                Durée : {getDuration(event.start, event.end)}
              </div>
            </div>
          </div>

          {/* Location */}
          {event.location && (
            <div className="flex items-start space-x-3">
              <svg
                className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <div>
                <div className="text-sm text-gray-400">Lieu</div>
                <div className="text-white font-medium">{event.location}</div>
              </div>
            </div>
          )}

          {/* Description */}
          {event.description && (
            <div className="flex items-start space-x-3">
              <svg
                className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h7"
                />
              </svg>
              <div>
                <div className="text-sm text-gray-400">Description</div>
                <div className="text-white space-y-1">
                  {event.description
                    .replace(/^n+|n+$/g, '')
                    .split(/n(?=[A-Z]|[a-z]|\()/g)
                    .filter(line => {
                      const cleaned = line.trim();
                      return cleaned && 
                             !cleaned.includes('Exporté le:') && 
                             !cleaned.includes('Expor') &&
                             cleaned.length > 1;
                    })
                    .map((line, idx) => (
                      <div key={idx}>{line.trim()}</div>
                    ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-700 bg-gray-800">
          <button
            onClick={onClose}
            className="w-full py-3 px-4 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-lg transition-colors"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
