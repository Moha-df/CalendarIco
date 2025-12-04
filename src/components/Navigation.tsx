"use client";

interface NavigationProps {
  weekStart: Date;
  onPreviousWeek: () => void;
  onNextWeek: () => void;
  onToday: () => void;
}

export default function Navigation({
  weekStart,
  onPreviousWeek,
  onNextWeek,
  onToday,
}: NavigationProps) {
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 6);

  const formatDate = (date: Date) =>
    date.toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  return (
    <div className="mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="text-sm text-gray-400">
        {formatDate(weekStart)} - {formatDate(weekEnd)}
      </div>

      <div className="flex gap-2">
        <button
          onClick={onPreviousWeek}
          className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded text-sm font-medium transition-colors"
        >
          ← Précédent
        </button>

        <button
          onClick={onToday}
          className="px-4 py-2 bg-violet-700 hover:bg-violet-600 text-white rounded text-sm font-medium transition-colors"
        >
          Aujourd'hui
        </button>

        <button
          onClick={onNextWeek}
          className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded text-sm font-medium transition-colors"
        >
          Suivant →
        </button>
      </div>
    </div>
  );
}
