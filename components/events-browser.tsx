"use client";
import { useState } from "react";
import Link from "@/components/site-link";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { eventCategories, type ContentData } from "@/lib/cms-shared";
export function EventsBrowser({
  entries,
  today,
}: {
  entries: { id: string; data: ContentData }[];
  today: string;
}) {
  const [month, setMonth] = useState(today.slice(0, 7));
  const [category, setCategory] = useState("All");
  const [date, setDate] = useState("");
  const [year, m] = month.split("-").map(Number);
  const days = new Date(year, m, 0).getDate();
  const offset = new Date(year, m - 1, 1).getDay();
  const filtered = entries
    .filter(
      (x) =>
        String(x.data.date).startsWith(month) &&
        (category === "All" || x.data.category === category) &&
        (!date || x.data.date === date),
    )
    .sort((a, b) => String(a.data.date).localeCompare(String(b.data.date)));
  function move(delta: number) {
    const next = new Date(year, m - 1 + delta, 1);
    setMonth(
      `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, "0")}`,
    );
    setDate("");
  }
  return (
    <div className="events-browser">
      <div className="calendar">
        <header>
          <button aria-label="Previous month" onClick={() => move(-1)}>
            <ChevronLeft size={18} />
          </button>
          <h2>
            {new Date(year, m - 1, 1).toLocaleDateString("en-US", {
              month: "long",
              year: "numeric",
            })}
          </h2>
          <button aria-label="Next month" onClick={() => move(1)}>
            <ChevronRight size={18} />
          </button>
        </header>
        <div className="calendar-week">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
        <div className="calendar-days">
          {Array.from({ length: offset }, (_, i) => (
            <span key={`empty-${i}`} />
          ))}
          {Array.from({ length: days }, (_, i) => {
            const d = `${month}-${String(i + 1).padStart(2, "0")}`;
            const has = entries.some((x) => x.data.date === d);
            return (
              <button
                key={d}
                className={`${has ? "has-event" : ""} ${d === date ? "selected" : ""} ${d === today ? "today" : ""}`}
                onClick={() => setDate(date === d ? "" : d)}
                aria-label={`${d}${has ? ", event scheduled" : ""}`}
                aria-pressed={date === d}
              >
                {i + 1}
                {has && <span />}
              </button>
            );
          })}
        </div>
        <p className="fineprint">
          A dot marks a published event. Select a date to filter.
        </p>
      </div>
      <div>
        <div className="events-filter">
          <h2>On the horizon.</h2>
          <select
            aria-label="Filter event category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>All</option>
            {eventCategories.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </div>
        {date && (
          <button className="underlined-link" onClick={() => setDate("")}>
            Show the whole month ×
          </button>
        )}
        {filtered.length ? (
          <div className="event-list">
            {filtered.map(({ id, data }) => (
              <Link
                className="event-row"
                key={id}
                href={`/events/${data.slug}`}
              >
                <time dateTime={String(data.date)}>
                  <strong>{String(data.date).slice(8)}</strong>
                  <span>{String(data.category)}</span>
                </time>
                <div>
                  <span className="eyebrow">
                    {data.completed ? "COMPLETED" : "GATHER AT PARMA by Nibha"}
                  </span>
                  <h3>{String(data.title)}</h3>
                  <p>{String(data.description).slice(0, 130)}</p>
                </div>
                <ArrowUpRight size={18} />
              </Link>
            ))}
          </div>
        ) : (
          <div className="public-empty">
            <h3>Room for what’s next.</h3>
            <p>
              No published events {date ? "on this date" : "this month"}.
              Explore another month, or start a conversation about a gathering
              of your own.
            </p>
            <Link
              className="underlined-link"
              href="/contact?interest=Private%20Event"
            >
              Plan a gathering ↗
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
