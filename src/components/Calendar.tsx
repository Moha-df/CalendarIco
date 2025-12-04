"use client";

import { useEffect, useState, useRef } from "react";
import { fetchAndParseCalendar, CalendarEvent, getWeekEvents } from "@/lib/calendarParser";
import TimeGridDay from "./TimeGridDay";
import TimeLabels from "./TimeLabels";
import Navigation from "./Navigation";
import EventModal from "./EventModal";

const DATA_PARAM =
  "4e0f07503410f0e17560e355081003835fdecb7be337406ab43692aeedb53f4e6f34b2eb8a886772196c2facefab7b2e56debb5269fb68e2cdd12f25e4ef0966653ef19b4dbacf0cc68ba0a64a38b540,1";

export default function Calendar() {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [weekStart, setWeekStart] = useState<Date>(() => {
    const now = new Date();
    const dayOfWeek = now.getDay();
    const diff = now.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
    return new Date(now.setDate(diff));
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  
  // Gestion du swipe
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  useEffect(() => {
    const loadCalendar = async () => {
      try {
        const data = await fetchAndParseCalendar(DATA_PARAM);
        setEvents(data);
        setError(null);
      } catch (err) {
        setError("Erreur lors du chargement du calendrier");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadCalendar();
  }, []);

  const weekEvents = getWeekEvents(events, weekStart);
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(weekStart);
    date.setDate(date.getDate() + i);
    return date;
  });

  const handlePreviousWeek = () => {
    const newDate = new Date(weekStart);
    newDate.setDate(newDate.getDate() - 7);
    setWeekStart(newDate);
  };

  const handleNextWeek = () => {
    const newDate = new Date(weekStart);
    newDate.setDate(newDate.getDate() + 7);
    setWeekStart(newDate);
  };

  const handleToday = () => {
    const now = new Date();
    const dayOfWeek = now.getDay();
    const diff = now.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
    setWeekStart(new Date(now.setDate(diff)));
  };

  // Gestion des événements tactiles pour le swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const swipeDistance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50; // Distance minimale pour un swipe

    if (Math.abs(swipeDistance) > minSwipeDistance) {
      if (swipeDistance > 0) {
        // Swipe vers la gauche - semaine suivante
        handleNextWeek();
      } else {
        // Swipe vers la droite - semaine précédente
        handlePreviousWeek();
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <div className="text-gray-400">Chargement du calendrier...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <div className="text-red-400">{error}</div>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen bg-black text-white md:p-8"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="flex flex-col h-screen">

        <Navigation
          weekStart={weekStart}
          onPreviousWeek={handlePreviousWeek}
          onNextWeek={handleNextWeek}
          onToday={handleToday}
        />

        <div className="flex-1 overflow-auto">
          {/* Vue Desktop : grille horizontale */}
          <div className="hidden md:flex gap-1 md:gap-2" style={{ height: "100%" }}>
            <TimeLabels />
            <div className="grid grid-cols-7 gap-1 md:gap-2 flex-1">
              {days.map((day, index) => {
                const dateStr = day.toISOString().split("T")[0];
                const dayEvents = weekEvents.get(dateStr) || [];
                return (
                  <TimeGridDay
                    key={dateStr}
                    date={day}
                    events={dayEvents}
                    isWeekend={index === 5 || index === 6}
                    onEventClick={setSelectedEvent}
                  />
                );
              })}
            </div>
          </div>

          {/* Vue Mobile : scroll horizontal avec jours compacts et plus longs */}
          <div className="md:hidden flex gap-0.5 h-full">
            <TimeLabels />
            <div className="flex-1 flex gap-0.5">
              {days.map((day, index) => {
                const dateStr = day.toISOString().split("T")[0];
                const dayEvents = weekEvents.get(dateStr) || [];
                return (
                  <div key={dateStr} className="flex-1 min-w-0">
                    <TimeGridDay
                      date={day}
                      events={dayEvents}
                      isWeekend={index === 5 || index === 6}
                      onEventClick={setSelectedEvent}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      
      {/* Modal */}
      <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
    </div>
  );
}
