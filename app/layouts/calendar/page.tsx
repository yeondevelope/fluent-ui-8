"use client";

import { useMemo, useState } from "react";
import {
  Stack,
  Text,
  DefaultButton,
  PrimaryButton,
  IconButton,
  FontIcon,
  mergeStyles,
  AnimationClassNames,
  MotionDurations,
  MotionTimings,
} from "@fluentui/react";
import { AppShell } from "../../_components/app-shell";

/* ─────────────────────────────────────────────────────────────────────────
 * Date helpers (Monday-first week)
 * ──────────────────────────────────────────────────────────────────────── */
const DAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTH_NAMES_LONG = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function addDays(d: Date, n: number) {
  const c = new Date(d);
  c.setDate(c.getDate() + n);
  return c;
}
function startOfWeek(d: Date) {
  // Monday-first
  const c = new Date(d);
  c.setHours(0, 0, 0, 0);
  const day = c.getDay(); // 0 = Sunday … 6 = Saturday
  const diff = day === 0 ? -6 : 1 - day;
  c.setDate(c.getDate() + diff);
  return c;
}
function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}
function fmtRange(start: Date, end: Date) {
  if (start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear()) {
    return `${MONTH_NAMES_LONG[start.getMonth()]} ${start.getDate()} – ${end.getDate()}, ${end.getFullYear()}`;
  }
  return `${MONTH_NAMES_LONG[start.getMonth()]} ${start.getDate()} – ${MONTH_NAMES_LONG[end.getMonth()]} ${end.getDate()}, ${end.getFullYear()}`;
}

/* ─────────────────────────────────────────────────────────────────────────
 * Events (keyed by Monday-first day-of-week, so navigation always shows content)
 * ──────────────────────────────────────────────────────────────────────── */
type EventColor = "blue" | "green" | "purple" | "orange" | "red" | "gray";

const EVENT_COLORS: Record<
  EventColor,
  { bg: string; border: string; text: string }
> = {
  blue:   { bg: "#deecf9", border: "#0078d4", text: "#003a64" },
  green:  { bg: "#dff6dd", border: "#107c10", text: "#0b6a0b" },
  purple: { bg: "#e7e1f3", border: "#5c2d91", text: "#3b1d63" },
  orange: { bg: "#fde8c8", border: "#ea8c0c", text: "#7d4a02" },
  red:    { bg: "#fde7e9", border: "#a4373a", text: "#73272a" },
  gray:   { bg: "#f3f2f1", border: "#605e5c", text: "#3b3a39" },
};

type CalendarKey = "personal" | "team" | "customer" | "off";

type Event = {
  id: string;
  dow: number; // 0 = Monday … 6 = Sunday
  start: number; // hours, decimal allowed (9.5 = 9:30)
  end: number;
  title: string;
  subtitle?: string;
  color: EventColor;
  calendar: CalendarKey;
};

const events: Event[] = [
  // Monday
  { id: "e1", dow: 0, start: 8, end: 8.5, title: "Daily huddle", subtitle: "MS Teams · 6 people", color: "purple", calendar: "team" },
  { id: "e2", dow: 0, start: 9, end: 12, title: "WO-1042 · HVAC maintenance", subtitle: "Contoso HQ · 1 Microsoft Way", color: "blue", calendar: "personal" },
  { id: "e3", dow: 0, start: 13, end: 15, title: "WO-1047 · Quarterly preventative", subtitle: "Contoso warehouse · Renton", color: "blue", calendar: "personal" },
  { id: "e4", dow: 0, start: 16, end: 17, title: "Team retro", subtitle: "Conf room · North hub", color: "purple", calendar: "team" },

  // Tuesday
  { id: "e5", dow: 1, start: 8, end: 8.5, title: "Daily huddle", color: "purple", calendar: "team" },
  { id: "e6", dow: 1, start: 9, end: 11, title: "Drive · Tacoma", color: "gray", calendar: "personal" },
  { id: "e7", dow: 1, start: 11, end: 15, title: "WO-1045 · Compressor install", subtitle: "Fabrikam · 1500 4th Ave, Tacoma", color: "blue", calendar: "personal" },

  // Wednesday
  { id: "e8", dow: 2, start: 8, end: 8.5, title: "Daily huddle", color: "purple", calendar: "team" },
  { id: "e9", dow: 2, start: 9, end: 13, title: "WO-1042 follow-up", subtitle: "Contoso HQ — floor 4 thermostats", color: "blue", calendar: "personal" },
  { id: "e10", dow: 2, start: 13, end: 14, title: "Lunch · Brian Cox", subtitle: "Customer success check-in", color: "green", calendar: "customer" },
  { id: "e11", dow: 2, start: 14, end: 16, title: "Training · Refrigerant Module 4", subtitle: "Online · Microsoft Learn", color: "orange", calendar: "personal" },

  // Thursday (today — May 14)
  { id: "e12", dow: 3, start: 8, end: 8.5, title: "Daily huddle", color: "purple", calendar: "team" },
  { id: "e13", dow: 3, start: 10, end: 12, title: "WO-1044 · Fire panel escalation", subtitle: "Litware · 500 Westlake Ave", color: "red", calendar: "personal" },
  { id: "e14", dow: 3, start: 13, end: 14, title: "1:1 with Maor", color: "purple", calendar: "team" },
  { id: "e15", dow: 3, start: 14.5, end: 17, title: "WO-1051 · Filter swap", subtitle: "Litware · suite 200", color: "blue", calendar: "personal" },

  // Friday
  { id: "e16", dow: 4, start: 9, end: 12, title: "WO-1047 · Preventative pass", subtitle: "Contoso warehouse", color: "blue", calendar: "personal" },
  { id: "e17", dow: 4, start: 13, end: 16, title: "WO-1046 · IoT calibration", subtitle: "Bellevue site", color: "blue", calendar: "personal" },

  // Saturday
  { id: "e18", dow: 5, start: 9, end: 17, title: "Off — Personal day", color: "gray", calendar: "off" },

  // Sunday — empty
];

const calendarItems: { key: CalendarKey; label: string; color: EventColor }[] = [
  { key: "personal", label: "My work orders", color: "blue" },
  { key: "team", label: "Field Service team", color: "purple" },
  { key: "customer", label: "Customer meetings", color: "green" },
  { key: "off", label: "Time off & personal", color: "gray" },
];

/* ─────────────────────────────────────────────────────────────────────────
 * Styles
 * ──────────────────────────────────────────────────────────────────────── */
const HOUR_HEIGHT = 48;
const HOUR_START = 7;
const HOUR_END = 19; // 7 AM – 7 PM display
const TIME_COL_W = 64;

const pageHeader = mergeStyles({
  background: "#ffffff",
  borderBottom: "1px solid #edebe9",
  padding: "10px 24px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 16,
  flexShrink: 0,
});

const navGroup = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 12,
});

const weekLabel = mergeStyles({
  fontSize: 18,
  fontWeight: 600,
  color: "#201f1e",
});

const viewToggle = mergeStyles({
  display: "inline-flex",
  border: "1px solid #d2d0ce",
  borderRadius: 4,
  overflow: "hidden",
  background: "#ffffff",
});

const viewBtn = (active: boolean) =>
  mergeStyles({
    padding: "6px 14px",
    border: "none",
    borderRight: "1px solid #d2d0ce",
    background: active ? "#deecf9" : "transparent",
    color: active ? "#005a9e" : "#605e5c",
    fontWeight: active ? 600 : 500,
    fontSize: 13,
    cursor: "pointer",
    fontFamily: "inherit",
    transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}`,
    selectors: {
      "&:last-child": { borderRight: "none" },
      ":hover": { background: active ? "#deecf9" : "#f3f2f1" },
      ":focus-visible": { outline: "2px solid #0078d4", outlineOffset: "-2px" },
    },
  });

const twoPane = mergeStyles({
  display: "flex",
  flex: 1,
  minHeight: 0,
});

const sidebar = mergeStyles({
  width: 280,
  flexShrink: 0,
  borderRight: "1px solid #edebe9",
  background: "#ffffff",
  overflowY: "auto",
  padding: "12px 16px 24px",
  display: "flex",
  flexDirection: "column",
  gap: 20,
});

const sidebarSectionTitle = mergeStyles({
  fontSize: 11,
  fontWeight: 600,
  color: "#605e5c",
  textTransform: "uppercase",
  letterSpacing: "0.4px",
  marginBottom: 6,
});

const miniNav = mergeStyles({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: 6,
});

const miniMonthLabel = mergeStyles({
  fontSize: 14,
  fontWeight: 600,
  color: "#201f1e",
});

const miniGrid = mergeStyles({
  display: "grid",
  gridTemplateColumns: "repeat(7, 1fr)",
  gap: 1,
});

const miniDow = mergeStyles({
  fontSize: 11,
  fontWeight: 600,
  color: "#a19f9d",
  textAlign: "center",
  padding: "4px 0",
});

const miniDay = (state: "in" | "out" | "today" | "selected" | "today-selected") =>
  mergeStyles({
    fontSize: 12,
    textAlign: "center",
    padding: "4px 0",
    border: "none",
    cursor: "pointer",
    fontFamily: "inherit",
    background:
      state === "today-selected" ? "#0078d4" :
      state === "selected" ? "#deecf9" :
      "transparent",
    color:
      state === "today-selected" ? "#ffffff" :
      state === "today" ? "#0078d4" :
      state === "out" ? "#c8c6c4" :
      "#323130",
    fontWeight: state === "today" || state === "today-selected" || state === "selected" ? 600 : 400,
    borderRadius: 2,
    transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}, color ${MotionDurations.duration1} ${MotionTimings.standard}`,
    selectors: {
      ":hover": { background: state === "today-selected" ? "#106ebe" : "#f3f2f1" },
      ":focus-visible": { outline: "2px solid #0078d4", outlineOffset: "-1px" },
    },
  });

const calendarItemRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 10,
  padding: "6px 4px",
  cursor: "pointer",
  borderRadius: 2,
  transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}`,
  selectors: {
    ":hover": { background: "#f3f2f1" },
  },
});

const calendarSwatch = (color: EventColor, on: boolean) =>
  mergeStyles({
    width: 14,
    height: 14,
    borderRadius: 2,
    border: `1.5px solid ${EVENT_COLORS[color].border}`,
    background: on ? EVENT_COLORS[color].border : "transparent",
    transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}`,
    flexShrink: 0,
  });

const main = mergeStyles({
  flex: 1,
  minWidth: 0,
  display: "flex",
  flexDirection: "column",
  background: "#faf9f8",
  overflow: "hidden",
});

const weekHeader = mergeStyles({
  display: "grid",
  gridTemplateColumns: `${TIME_COL_W}px repeat(7, 1fr)`,
  borderBottom: "1px solid #edebe9",
  background: "#ffffff",
  flexShrink: 0,
});

const weekHeaderTime = mergeStyles({
  borderRight: "1px solid #edebe9",
});

const weekHeaderDay = (isToday: boolean, isWeekend: boolean) =>
  mergeStyles({
    padding: "8px 12px",
    borderRight: "1px solid #edebe9",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 2,
    background: isWeekend ? "#faf9f8" : "#ffffff",
    selectors: {
      "&:last-child": { borderRight: "none" },
    },
  });

const dayName = (isToday: boolean) =>
  mergeStyles({
    fontSize: 11,
    fontWeight: 600,
    color: isToday ? "#0078d4" : "#605e5c",
    textTransform: "uppercase",
    letterSpacing: "0.4px",
  });

const dayDate = (isToday: boolean) =>
  mergeStyles({
    fontSize: 20,
    fontWeight: 600,
    color: isToday ? "#ffffff" : "#201f1e",
    width: 30,
    height: 30,
    borderRadius: "50%",
    background: isToday ? "#0078d4" : "transparent",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
  });

const weekScroll = mergeStyles({
  flex: 1,
  minHeight: 0,
  overflow: "auto",
  background: "#ffffff",
});

const weekGrid = mergeStyles({
  display: "grid",
  gridTemplateColumns: `${TIME_COL_W}px repeat(7, 1fr)`,
  minHeight: (HOUR_END - HOUR_START) * HOUR_HEIGHT,
});

const timeCol = mergeStyles({
  borderRight: "1px solid #edebe9",
  display: "flex",
  flexDirection: "column",
});

const timeSlot = mergeStyles({
  height: HOUR_HEIGHT,
  fontSize: 11,
  color: "#605e5c",
  padding: "2px 8px 0 0",
  textAlign: "right",
  borderBottom: "1px solid #f3f2f1",
  selectors: {
    "&:last-child": { borderBottom: "none" },
  },
});

const dayCol = (isWeekend: boolean) =>
  mergeStyles({
    position: "relative",
    borderRight: "1px solid #edebe9",
    background: isWeekend ? "#faf9f8" : "#ffffff",
    selectors: {
      "&:last-child": { borderRight: "none" },
    },
  });

const hourLine = (top: number) =>
  mergeStyles({
    position: "absolute",
    left: 0,
    right: 0,
    top,
    height: 0,
    borderTop: "1px solid #f3f2f1",
  });

const nowMarker = (top: number) =>
  mergeStyles({
    position: "absolute",
    left: 0,
    right: 0,
    top,
    height: 0,
    borderTop: "2px solid #d13438",
    zIndex: 4,
    selectors: {
      ":before": {
        content: '""',
        position: "absolute",
        left: -5,
        top: -5,
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: "#d13438",
      },
    },
  });

const eventBlock = (color: EventColor, top: number, height: number) => {
  const c = EVENT_COLORS[color];
  return mergeStyles({
    position: "absolute",
    left: 4,
    right: 4,
    top,
    height: Math.max(height, 28),
    background: c.bg,
    borderLeft: `3px solid ${c.border}`,
    borderRadius: 2,
    padding: "4px 8px",
    overflow: "hidden",
    cursor: "pointer",
    boxShadow: "0 1.6px 3.6px rgba(0,0,0,0.06)",
    transition: `box-shadow ${MotionDurations.duration2} ${MotionTimings.standard}, transform ${MotionDurations.duration2} ${MotionTimings.standard}`,
    color: c.text,
    selectors: {
      ":hover": {
        boxShadow: "0 3.2px 7.2px rgba(0,0,0,0.10), 0 0.6px 1.8px rgba(0,0,0,0.10)",
        transform: "translateY(-1px)",
      },
    },
  });
};

const eventTitle = mergeStyles({
  fontSize: 12,
  fontWeight: 600,
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
});

const eventSub = mergeStyles({
  fontSize: 11,
  opacity: 0.8,
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
});

const eventTime = mergeStyles({
  fontSize: 11,
  opacity: 0.7,
});

/* ─────────────────────────────────────────────────────────────────────────
 * Mini calendar
 * ──────────────────────────────────────────────────────────────────────── */
function MiniCalendar({
  month,
  today,
  selected,
  onPrev,
  onNext,
  onSelect,
}: {
  month: Date;
  today: Date;
  selected: Date;
  onPrev: () => void;
  onNext: () => void;
  onSelect: (d: Date) => void;
}) {
  const firstOfMonth = new Date(month.getFullYear(), month.getMonth(), 1);
  const gridStart = startOfWeek(firstOfMonth);

  const cells = useMemo(() => {
    const arr: { d: Date; inMonth: boolean }[] = [];
    for (let i = 0; i < 42; i++) {
      const d = addDays(gridStart, i);
      arr.push({ d, inMonth: d.getMonth() === month.getMonth() });
    }
    return arr;
  }, [gridStart, month]);

  return (
    <div>
      <div className={miniNav}>
        <Text className={miniMonthLabel}>
          {MONTH_NAMES_LONG[month.getMonth()]} {month.getFullYear()}
        </Text>
        <Stack horizontal tokens={{ childrenGap: 0 }}>
          <IconButton
            iconProps={{ iconName: "ChevronLeft" }}
            ariaLabel="Previous month"
            onClick={onPrev}
            styles={{ root: { width: 24, height: 24, padding: 0 }, icon: { fontSize: 10 } }}
          />
          <IconButton
            iconProps={{ iconName: "ChevronRight" }}
            ariaLabel="Next month"
            onClick={onNext}
            styles={{ root: { width: 24, height: 24, padding: 0 }, icon: { fontSize: 10 } }}
          />
        </Stack>
      </div>
      <div className={miniGrid}>
        {DAY_NAMES.map((d) => (
          <div key={d} className={miniDow}>{d[0]}</div>
        ))}
        {cells.map(({ d, inMonth }) => {
          const isToday = sameDay(d, today);
          const isSel = sameDay(d, selected);
          const state =
            isToday && isSel ? "today-selected" :
            isToday ? "today" :
            isSel ? "selected" :
            !inMonth ? "out" : "in";
          return (
            <button
              key={d.toISOString()}
              type="button"
              className={miniDay(state)}
              onClick={() => onSelect(d)}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
 * Page
 * ──────────────────────────────────────────────────────────────────────── */
export default function CalendarPage() {
  const today = new Date(2026, 4, 14); // May 14, 2026 (matches current session date)
  const [selected, setSelected] = useState<Date>(today);
  const [miniMonth, setMiniMonth] = useState<Date>(new Date(today.getFullYear(), today.getMonth(), 1));
  const [view, setView] = useState<"day" | "week" | "month">("week");
  const [enabledCals, setEnabledCals] = useState<Record<CalendarKey, boolean>>({
    personal: true,
    team: true,
    customer: true,
    off: true,
  });

  const weekStart = useMemo(() => startOfWeek(selected), [selected]);
  const weekDays = useMemo(
    () => Array.from({ length: 7 }, (_, i) => addDays(weekStart, i)),
    [weekStart],
  );
  const weekEnd = weekDays[6];

  const visibleEvents = events.filter((e) => enabledCals[e.calendar]);

  // Now marker at e.g. 11:23 — only show on today's column if today is in the visible week
  const now = today; // pretend "now" = today for the demo
  const nowHour = 11 + 23 / 60;
  const todayInWeek = weekDays.findIndex((d) => sameDay(d, now));
  const showNow = todayInWeek >= 0 && nowHour >= HOUR_START && nowHour <= HOUR_END;
  const nowTop = (nowHour - HOUR_START) * HOUR_HEIGHT;

  return (
    <AppShell appName="Dynamics 365" section="Field Service" activeNavKey="schedule">
      <header className={pageHeader}>
        <div className={navGroup}>
          <DefaultButton text="Today" onClick={() => setSelected(today)} />
          <Stack horizontal tokens={{ childrenGap: 0 }}>
            <IconButton
              iconProps={{ iconName: "ChevronLeft" }}
              ariaLabel="Previous week"
              onClick={() => setSelected((d) => addDays(d, -7))}
            />
            <IconButton
              iconProps={{ iconName: "ChevronRight" }}
              ariaLabel="Next week"
              onClick={() => setSelected((d) => addDays(d, 7))}
            />
          </Stack>
          <Text className={weekLabel}>{fmtRange(weekStart, weekEnd)}</Text>
        </div>
        <div className={navGroup}>
          <div className={viewToggle}>
            {(["day", "week", "month"] as const).map((v) => (
              <button
                key={v}
                type="button"
                className={viewBtn(v === view)}
                onClick={() => setView(v)}
              >
                {v[0].toUpperCase() + v.slice(1)}
              </button>
            ))}
          </div>
          <PrimaryButton iconProps={{ iconName: "Add" }} text="New event" />
        </div>
      </header>

      <div className={twoPane}>
        <aside className={sidebar} aria-label="Calendar sidebar">
          <div>
            <MiniCalendar
              month={miniMonth}
              today={today}
              selected={selected}
              onPrev={() => setMiniMonth((m) => new Date(m.getFullYear(), m.getMonth() - 1, 1))}
              onNext={() => setMiniMonth((m) => new Date(m.getFullYear(), m.getMonth() + 1, 1))}
              onSelect={(d) => {
                setSelected(d);
                setMiniMonth(new Date(d.getFullYear(), d.getMonth(), 1));
              }}
            />
          </div>

          <div>
            <Text className={sidebarSectionTitle}>My calendars</Text>
            <Stack tokens={{ childrenGap: 0 }}>
              {calendarItems.map((c) => (
                <div
                  key={c.key}
                  className={calendarItemRow}
                  role="button"
                  tabIndex={0}
                  onClick={() => setEnabledCals((p) => ({ ...p, [c.key]: !p[c.key] }))}
                >
                  <span className={calendarSwatch(c.color, enabledCals[c.key])} />
                  <Text
                    styles={{
                      root: {
                        fontSize: 13,
                        color: enabledCals[c.key] ? "#201f1e" : "#a19f9d",
                        textDecoration: enabledCals[c.key] ? "none" : "line-through",
                      },
                    }}
                  >
                    {c.label}
                  </Text>
                </div>
              ))}
            </Stack>
          </div>

          <div>
            <Text className={sidebarSectionTitle}>Quick filters</Text>
            <Stack tokens={{ childrenGap: 6 }}>
              <DefaultButton
                iconProps={{ iconName: "Filter" }}
                text="My work orders only"
                styles={{ root: { justifyContent: "flex-start", textAlign: "left" } }}
              />
              <DefaultButton
                iconProps={{ iconName: "AlertSolid" }}
                text="High-priority SLAs"
                styles={{ root: { justifyContent: "flex-start", textAlign: "left" } }}
              />
            </Stack>
          </div>
        </aside>

        <main className={main}>
          {/* Day header row */}
          <div className={weekHeader}>
            <div className={weekHeaderTime} />
            {weekDays.map((d, i) => {
              const isToday = sameDay(d, today);
              const isWeekend = i >= 5;
              return (
                <div key={i} className={weekHeaderDay(isToday, isWeekend)}>
                  <Text className={dayName(isToday)}>{DAY_NAMES[i]}</Text>
                  <Text className={dayDate(isToday)}>{d.getDate()}</Text>
                </div>
              );
            })}
          </div>

          {/* Hour grid + events */}
          <div className={weekScroll}>
            {/* Keyed on weekStart so a week change fades the inner grid in
                place (Fluent rule: in-place content swap = fade, not slide). */}
            <div
              key={weekStart.toISOString()}
              className={`${weekGrid} ${AnimationClassNames.fadeIn100}`}
            >
              <div className={timeCol}>
                {Array.from({ length: HOUR_END - HOUR_START }, (_, i) => {
                  const hr = HOUR_START + i;
                  const label =
                    hr === 12 ? "12 PM" :
                    hr > 12 ? `${hr - 12} PM` :
                    `${hr} AM`;
                  return (
                    <div key={hr} className={timeSlot}>
                      {label}
                    </div>
                  );
                })}
              </div>

              {weekDays.map((d, dayIdx) => {
                const isToday = sameDay(d, today);
                const isWeekend = dayIdx >= 5;
                const dayEvents = visibleEvents.filter((e) => e.dow === dayIdx);
                return (
                  <div key={dayIdx} className={dayCol(isWeekend)}>
                    {/* Hour grid lines */}
                    {Array.from({ length: HOUR_END - HOUR_START }, (_, i) => (
                      <div key={i} className={hourLine((i + 1) * HOUR_HEIGHT)} />
                    ))}

                    {/* Now marker only on today */}
                    {isToday && showNow ? <div className={nowMarker(nowTop)} /> : null}

                    {/* Events */}
                    {dayEvents.map((e) => {
                      const top = (e.start - HOUR_START) * HOUR_HEIGHT;
                      const height = (e.end - e.start) * HOUR_HEIGHT - 2;
                      return (
                        <div
                          key={e.id}
                          className={eventBlock(e.color, top, height)}
                          title={e.title}
                        >
                          <Text block className={eventTitle}>{e.title}</Text>
                          {e.subtitle && height >= 50 ? (
                            <Text block className={eventSub}>{e.subtitle}</Text>
                          ) : null}
                          <Text block className={eventTime}>
                            {formatHour(e.start)} – {formatHour(e.end)}
                          </Text>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </main>
      </div>
    </AppShell>
  );
}

function formatHour(h: number) {
  const hr = Math.floor(h);
  const min = Math.round((h - hr) * 60);
  const period = hr >= 12 ? "PM" : "AM";
  const display = hr === 0 ? 12 : hr > 12 ? hr - 12 : hr;
  return min === 0 ? `${display} ${period}` : `${display}:${min.toString().padStart(2, "0")} ${period}`;
}
