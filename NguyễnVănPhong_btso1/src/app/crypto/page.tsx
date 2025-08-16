
"use client";
import React, { useEffect, useState } from "react";
import { useAddress } from "@chopinframework/react";
import { ChopinLoginButton } from "../ChopinLoginButton";

const darkTheme = {
  main: "min-h-screen flex flex-col items-center justify-start p-8 bg-gradient-to-br from-[#232526] via-[#373b44] to-[#4286f4]",
  card: "w-full max-w-2xl bg-[#23272f]/95 rounded-3xl shadow-2xl p-8 mt-4 border border-blue-900/30",
  title: "text-4xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 drop-shadow-xl tracking-tight",
};
const lightTheme = {
  main: "min-h-screen flex flex-col items-center justify-start p-8 bg-gradient-to-br from-[#e0eafc] via-[#cfdef3] to-[#a1c4fd]",
  card: "w-full max-w-2xl bg-white/90 rounded-3xl shadow-2xl p-8 mt-4 border border-blue-200/40 backdrop-blur-sm",
  title: "text-4xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-cyan-500 to-purple-600 drop-shadow-xl tracking-tight",
};

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

export default function CalendarApp() {
  const { address } = useAddress();
  const [darkMode, setDarkMode] = useState(false);
  const theme = darkMode ? darkTheme : lightTheme;
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState<number>(today.getMonth());
  const [currentYear, setCurrentYear] = useState<number>(today.getFullYear());
  const [events, setEvents] = useState<Record<string, string[]>>({});
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [newEvent, setNewEvent] = useState<string>("");

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();

  // load events when address or month changes
  useEffect(() => {
    const key = `events-${address ?? "anon"}`;
    try {
      const raw = localStorage.getItem(key);
      setEvents(raw ? JSON.parse(raw) : {});
    } catch {
      setEvents({});
    }
  }, [address]);

  useEffect(() => {
    const key = `events-${address ?? "anon"}`;
    try {
      localStorage.setItem(key, JSON.stringify(events));
    } catch {}
  }, [events, address]);

  function handleAddEvent() {
    if (!selectedDate || !newEvent.trim()) return;
    setEvents((prev) => ({
      ...prev,
      [selectedDate]: [...(prev[selectedDate] || []), newEvent.trim()],
    }));
    setNewEvent("");
  }

  function handlePrevMonth() {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  }

  function handleNextMonth() {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  }

  function selectDate(day: number) {
    const d = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    setSelectedDate(d);
  }

  return (
    <main className={theme.main}>
      <div className="w-full max-w-4xl flex justify-between items-center">
        <h1 className={theme.title}>Chopin Calendar</h1>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDarkMode((s) => !s)}
            className="px-3 py-2 rounded bg-[#ffe066] text-[#1e3557] font-semibold"
          >
            {darkMode ? "Light" : "Dark"}
          </button>
          <ChopinLoginButton />
        </div>
      </div>

      <div className={theme.card}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button onClick={handlePrevMonth} className="px-3 py-1 rounded bg-[#1b2838] text-[#ffe066]">Prev</button>
            <div className="text-white font-bold text-lg">{new Date(currentYear, currentMonth).toLocaleString(undefined, { month: "long", year: "numeric" })}</div>
            <button onClick={handleNextMonth} className="px-3 py-1 rounded bg-[#1b2838] text-[#ffe066]">Next</button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 mt-6">
          {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((d) => (
            <div key={d} className="text-xs text-gray-300 text-center">{d}</div>
          ))}

          {Array.from({ length: firstDay }).map((_, i) => (
            <div key={`pad-${i}`} />
          ))}

          {Array.from({ length: daysInMonth }).map((_, idx) => {
            const day = idx + 1;
            const key = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            return (
              <div
                key={key}
                onClick={() => selectDate(day)}
                className={`p-2 rounded cursor-pointer ${selectedDate === key ? 'bg-[#ffe066] text-[#1e3557]' : 'bg-transparent text-white'}`}
              >
                <div className="font-bold">{day}</div>
                <div className="text-xs mt-1">
                  {(events[key] || []).slice(0,2).map((ev, i) => (
                    <div key={i} className="truncate">• {ev}</div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6">
          <div className="text-sm text-gray-200">Selected: {selectedDate ?? 'None'}</div>
          <div className="flex gap-2 mt-2">
            <input
              value={newEvent}
              onChange={(e) => setNewEvent(e.target.value)}
              placeholder="New event"
              className="flex-1 px-3 py-2 rounded"
            />
            <button onClick={handleAddEvent} className="px-3 py-2 rounded bg-[#ffe066] text-[#1e3557] font-semibold">Add</button>
          </div>
          {selectedDate && (
            <div className="mt-4">
              <h3 className="text-white font-bold">Events</h3>
              <ul className="list-inside list-disc mt-2 text-gray-200">
                {(events[selectedDate] || []).map((ev, i) => (
                  <li key={i}>{ev}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

