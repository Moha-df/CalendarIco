"use client";

export default function TimeLabels() {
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
    <div className="flex flex-col flex-shrink-0 w-8 md:w-14">
      {/* Header spacer */}
      <div className="h-16 md:h-20 md:h-24 border-b border-gray-700 bg-black flex-shrink-0" />

      {/* Time labels */}
      <div className="flex-1 overflow-hidden">
        <div className="relative" style={{ height: `${TOTAL_HEIGHT}px` }}>
          {HOURS.map((hour) => {
            const offsetFromStart = hour - GRID_START;
            const topPosition = offsetFromStart * PIXEL_PER_HOUR;
            return (
              <div
                key={hour}
                className="absolute right-0 text-[8px] md:text-xs text-gray-600 font-mono whitespace-nowrap pr-0.5 md:pr-2"
                style={{ top: `${topPosition}px`, transform: 'translateY(-25%)' }}
              >
                {String(hour).padStart(2, "0")}h
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
