// Parser for iCalendar format from UHA
export interface CalendarEvent {
  summary: string;
  description?: string;
  start: Date;
  end: Date;
  location?: string;
}

export async function fetchAndParseCalendar(
  data: string
): Promise<CalendarEvent[]> {
  try {
    const response = await fetch(`/api/calendar?data=${encodeURIComponent(data)}`);

    if (!response.ok) {
      throw new Error(`Failed to fetch calendar: ${response.status}`);
    }

    const icalText = await response.text();
    return parseICalendar(icalText);
  } catch (error) {
    console.error("Error fetching calendar:", error);
    return [];
  }
}

function parseICalendar(icalText: string): CalendarEvent[] {
  const events: CalendarEvent[] = [];

  // Simple iCalendar parser
  const eventBlocks = icalText.split("BEGIN:VEVENT");

  for (let i = 1; i < eventBlocks.length; i++) {
    const block = eventBlocks[i];
    const endIndex = block.indexOf("END:VEVENT");

    if (endIndex === -1) continue;

    const eventData = block.substring(0, endIndex);
    const lines = eventData.split("\n");

    const event: CalendarEvent = {
      summary: "",
      start: new Date(),
      end: new Date(),
    };

    for (const line of lines) {
      const colonIndex = line.indexOf(":");
      if (colonIndex === -1) continue;

      const key = line.substring(0, colonIndex).trim();
      const value = line.substring(colonIndex + 1).trim();

      if (key === "SUMMARY") {
        event.summary = decodeURIComponent(value).replace(/\\(.)/g, "$1");
      } else if (key === "DESCRIPTION") {
        event.description = decodeURIComponent(value).replace(/\\(.)/g, "$1");
      } else if (key === "LOCATION") {
        event.location = decodeURIComponent(value).replace(/\\(.)/g, "$1");
      } else if (key === "DTSTART" || key.startsWith("DTSTART;")) {
        event.start = parseICalDate(value);
      } else if (key === "DTEND" || key.startsWith("DTEND;")) {
        event.end = parseICalDate(value);
      }
    }

    if (event.summary) {
      events.push(event);
    }
  }

  return events.sort((a, b) => a.start.getTime() - b.start.getTime());
}

function parseICalDate(dateStr: string): Date {
  // Format: 20250101T100000 or 20250101T100000Z
  const isUTC = dateStr.endsWith("Z");
  const cleaned = dateStr.replace("Z", "");

  const year = parseInt(cleaned.substring(0, 4));
  const month = parseInt(cleaned.substring(4, 6)) - 1;
  const day = parseInt(cleaned.substring(6, 8));
  const hours = parseInt(cleaned.substring(9, 11));
  const minutes = parseInt(cleaned.substring(11, 13));
  const seconds = parseInt(cleaned.substring(13, 15)) || 0;

  if (isUTC) {
    // Si c'est UTC, créer avec UTC et convertir à l'heure locale
    return new Date(Date.UTC(year, month, day, hours, minutes, seconds));
  } else {
    // Si ce n'est pas UTC, créer directement (heure locale)
    return new Date(year, month, day, hours, minutes, seconds);
  }
}

export function getEventsByDate(
  events: CalendarEvent[],
  date: Date
): CalendarEvent[] {
  return events.filter((event) => {
    const eventDate = new Date(event.start);
    return (
      eventDate.getFullYear() === date.getFullYear() &&
      eventDate.getMonth() === date.getMonth() &&
      eventDate.getDate() === date.getDate()
    );
  });
}

export function getWeekEvents(
  events: CalendarEvent[],
  startDate: Date
): Map<string, CalendarEvent[]> {
  const result = new Map<string, CalendarEvent[]>();
  const date = new Date(startDate);

  for (let i = 0; i < 7; i++) {
    const dateStr = date.toISOString().split("T")[0];
    const dayEvents = getEventsByDate(events, date);
    result.set(dateStr, dayEvents);
    date.setDate(date.getDate() + 1);
  }

  return result;
}
