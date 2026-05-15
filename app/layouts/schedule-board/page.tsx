"use client";

import { useState } from "react";
import {
  Stack,
  Text,
  Pivot,
  PivotItem,
  CommandBar,
  ICommandBarItemProps,
  Dropdown,
  IDropdownOption,
  IconButton,
  PrimaryButton,
  DefaultButton,
  FontIcon,
  Persona,
  PersonaSize,
  PersonaPresence,
  SearchBox,
  AnimationClassNames,
  MotionDurations,
  MotionTimings,
  mergeStyles,
} from "@fluentui/react";
import { AppShell } from "../../_components/app-shell";

/* ------- constants ------- */

const HOUR_WIDTH = 88;
const START_HOUR = 7;
const END_HOUR = 19;
const ROW_HEIGHT = 64;
const LEFT_COL = 280;
const NOW_HOUR = 11 + 23 / 60;

const HOURS = Array.from({ length: END_HOUR - START_HOUR + 1 }, (_, i) => i + START_HOUR);
const TOTAL_WIDTH = (END_HOUR - START_HOUR) * HOUR_WIDTH;

type BookingStatus =
  | "scheduled"
  | "in-progress"
  | "on-hold"
  | "completed"
  | "travel"
  | "break";

interface BookingTheme {
  bg: string;
  border: string;
  text: string;
  label: string;
  pattern?: boolean;
}

const STATUS: Record<BookingStatus, BookingTheme> = {
  scheduled: {
    bg: "#eff6fc",
    border: "#0078d4",
    text: "#0a3a64",
    label: "Scheduled",
  },
  "in-progress": {
    bg: "#fff4e6",
    border: "#ca5010",
    text: "#5d2c00",
    label: "In progress",
  },
  "on-hold": {
    bg: "#fff8e0",
    border: "#b97e00",
    text: "#574100",
    label: "On hold",
  },
  completed: {
    bg: "#e9f4e4",
    border: "#107c10",
    text: "#0b500b",
    label: "Completed",
  },
  travel: {
    bg: "transparent",
    border: "#a19f9d",
    text: "#605e5c",
    label: "Travel",
    pattern: true,
  },
  break: {
    bg: "#f3f2f1",
    border: "#c8c6c4",
    text: "#605e5c",
    label: "Break",
  },
};

type Priority = "critical" | "high" | "normal" | "low";

interface Booking {
  id: string;
  start: number;
  end: number;
  status: BookingStatus;
  title: string;
  customer?: string;
  priority?: Priority;
  conflict?: boolean;
  workOrder?: string;
}

interface Resource {
  id: string;
  name: string;
  role: string;
  initials: string;
  presence: PersonaPresence;
  skills: string[];
  utilization: number;
  bookings: Booking[];
  color: string;
}

const RESOURCES: Resource[] = [
  {
    id: "annie",
    name: "Annie Lindqvist",
    role: "Senior technician",
    initials: "AL",
    presence: PersonaPresence.online,
    skills: ["HVAC", "Electrical"],
    utilization: 87,
    color: "#0078d4",
    bookings: [
      { id: "t1", start: 7.5, end: 8.5, status: "travel", title: "Travel · 45 min" },
      {
        id: "WO-1976",
        start: 8.5,
        end: 11,
        status: "in-progress",
        title: "Boiler pump replacement",
        customer: "Fabrikam Plant 2",
        priority: "critical",
        workOrder: "WO-1976",
      },
      { id: "t2", start: 11, end: 11.5, status: "travel", title: "Travel · 30 min" },
      {
        id: "WO-1988",
        start: 11.5,
        end: 13,
        status: "scheduled",
        title: "Sprinkler head replacement",
        customer: "Adventure Works",
        priority: "high",
        workOrder: "WO-1988",
      },
      {
        id: "WO-1942",
        start: 14,
        end: 15.5,
        status: "on-hold",
        title: "Generator service — parts hold",
        customer: "Northwind",
        priority: "high",
        workOrder: "WO-1942",
      },
      {
        id: "WO-2050",
        start: 16,
        end: 17.5,
        status: "scheduled",
        title: "Smoke detector inspection",
        customer: "Contoso HQ",
        priority: "normal",
        workOrder: "WO-2050",
      },
    ],
  },
  {
    id: "maor",
    name: "Maor Sharett",
    role: "Technician II",
    initials: "MS",
    presence: PersonaPresence.online,
    skills: ["Fire & safety", "Security"],
    utilization: 65,
    color: "#5c2d91",
    bookings: [
      { id: "t3", start: 8, end: 9, status: "travel", title: "Travel · 60 min" },
      {
        id: "WO-2011",
        start: 9,
        end: 12,
        status: "in-progress",
        title: "Camera firmware update · 12 sites",
        customer: "Tailspin Toys",
        priority: "normal",
        workOrder: "WO-2011",
      },
      {
        id: "WO-1984",
        start: 13,
        end: 15,
        status: "scheduled",
        title: "Emergency lighting test",
        customer: "Contoso Tower",
        priority: "high",
        workOrder: "WO-1984",
      },
      {
        id: "WO-2002",
        start: 15.5,
        end: 17,
        status: "scheduled",
        title: "Site survey — new tenant",
        customer: "Fourth Coffee",
        priority: "low",
        workOrder: "WO-2002",
      },
    ],
  },
  {
    id: "ted",
    name: "Ted Harris",
    role: "Senior technician",
    initials: "TH",
    presence: PersonaPresence.busy,
    skills: ["Plumbing", "HVAC"],
    utilization: 102,
    color: "#107c10",
    bookings: [
      {
        id: "WO-2003",
        start: 7,
        end: 10,
        status: "in-progress",
        title: "Fire panel reprogramming",
        customer: "Adventure Works",
        priority: "critical",
        workOrder: "WO-2003",
        conflict: true,
      },
      {
        id: "WO-1923",
        start: 9.5,
        end: 12,
        status: "scheduled",
        title: "IoT sensor upgrade — chiller plant",
        customer: "Fabrikam",
        priority: "normal",
        workOrder: "WO-1923",
        conflict: true,
      },
      { id: "lunch1", start: 12.25, end: 13, status: "break", title: "Lunch break" },
      {
        id: "WO-2071",
        start: 14,
        end: 18,
        status: "scheduled",
        title: "Door access controller install",
        customer: "Fourth Coffee",
        priority: "high",
        workOrder: "WO-2071",
      },
    ],
  },
  {
    id: "daisy",
    name: "Daisy Adams",
    role: "Technician I",
    initials: "DA",
    presence: PersonaPresence.away,
    skills: ["Security"],
    utilization: 45,
    color: "#ca5010",
    bookings: [
      { id: "t4", start: 9.5, end: 10, status: "travel", title: "Travel · 30 min" },
      {
        id: "WO-2071-b",
        start: 10,
        end: 12,
        status: "scheduled",
        title: "Door controller — prep visit",
        customer: "Fourth Coffee",
        priority: "high",
        workOrder: "WO-2071",
      },
      {
        id: "WO-1955",
        start: 14,
        end: 15.5,
        status: "on-hold",
        title: "Cooling tower — customer reschedule",
        customer: "Tailspin Toys",
        priority: "normal",
        workOrder: "WO-1955",
      },
    ],
  },
  {
    id: "brian",
    name: "Brian Cox",
    role: "Technician III",
    initials: "BC",
    presence: PersonaPresence.online,
    skills: ["Electrical", "IoT"],
    utilization: 78,
    color: "#5c2d91",
    bookings: [
      {
        id: "WO-1980",
        start: 8.5,
        end: 12,
        status: "in-progress",
        title: "Network rack rebuild",
        customer: "Northwind Branch",
        priority: "high",
        workOrder: "WO-1980",
      },
      { id: "t5", start: 12.5, end: 13, status: "travel", title: "Travel" },
      {
        id: "WO-1995",
        start: 13,
        end: 16.5,
        status: "scheduled",
        title: "IoT device pairing — 8 units",
        customer: "Contoso HQ",
        priority: "normal",
        workOrder: "WO-1995",
      },
    ],
  },
  {
    id: "liang",
    name: "Liang Wei",
    role: "Boiler specialist",
    initials: "LW",
    presence: PersonaPresence.dnd,
    skills: ["Boilers", "HVAC"],
    utilization: 100,
    color: "#038387",
    bookings: [
      {
        id: "WO-1976-assist",
        start: 7,
        end: 9,
        status: "completed",
        title: "Boiler pump — assist Annie",
        customer: "Fabrikam Plant 2",
        priority: "critical",
        workOrder: "WO-1976",
      },
      { id: "t6", start: 9, end: 9.5, status: "travel", title: "Travel · 30 min" },
      {
        id: "WO-2095",
        start: 9.5,
        end: 12.5,
        status: "in-progress",
        title: "Annual boiler service",
        customer: "Contoso Tower",
        priority: "high",
        workOrder: "WO-2095",
      },
      {
        id: "WO-2096",
        start: 13,
        end: 17.5,
        status: "scheduled",
        title: "Heat exchanger replacement",
        customer: "Fabrikam Plant 4",
        priority: "critical",
        workOrder: "WO-2096",
      },
    ],
  },
  {
    id: "sarah",
    name: "Sarah Khan",
    role: "Technician II",
    initials: "SK",
    presence: PersonaPresence.online,
    skills: ["Fire & safety"],
    utilization: 23,
    color: "#b146c2",
    bookings: [
      {
        id: "WO-1899-finish",
        start: 10,
        end: 12,
        status: "completed",
        title: "Sprinkler manifold — final QA",
        customer: "Contoso Tower",
        priority: "high",
        workOrder: "WO-1899",
      },
    ],
  },
];

const UNSCHEDULED: Booking[] = [
  {
    id: "WO-2034",
    start: 0,
    end: 1.5,
    status: "scheduled",
    title: "Replace fire alarm sensor — zone 3 lobby",
    customer: "Contoso HQ",
    priority: "critical",
    workOrder: "WO-2034",
  },
  {
    id: "WO-2098",
    start: 0,
    end: 3,
    status: "scheduled",
    title: "Quarterly HVAC maintenance — main plant",
    customer: "Fabrikam Plant 4",
    priority: "normal",
    workOrder: "WO-2098",
  },
  {
    id: "WO-2102",
    start: 0,
    end: 1,
    status: "scheduled",
    title: "Network rack inspection — wiring closet",
    customer: "Northwind Branch",
    priority: "low",
    workOrder: "WO-2102",
  },
  {
    id: "WO-2110",
    start: 0,
    end: 2,
    status: "scheduled",
    title: "Emergency exit signage audit",
    customer: "Fourth Coffee",
    priority: "high",
    workOrder: "WO-2110",
  },
];

const PRIORITY_COLOR: Record<Priority, string> = {
  critical: "#d13438",
  high: "#ca5010",
  normal: "#0078d4",
  low: "#605e5c",
};

const PRIORITY_LABEL: Record<Priority, string> = {
  critical: "Critical",
  high: "High",
  normal: "Normal",
  low: "Low",
};

/* ------- styles ------- */

const pageWrap = mergeStyles({
  flex: 1,
  minHeight: 0,
  display: "flex",
  flexDirection: "column",
  background: "#faf9f8",
  overflow: "hidden",
});

const pageHeader = mergeStyles({
  padding: "16px 24px 0",
  background: "#ffffff",
  borderBottom: "1px solid #edebe9",
});

const titleRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 16,
  marginBottom: 6,
  flexWrap: "wrap",
});

const titleLeft = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 10,
});

const datePill = mergeStyles({
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  padding: "4px 10px",
  background: "#deecf9",
  borderRadius: 999,
  fontSize: 12,
  color: "#003e72",
  fontWeight: 600,
});

const pivotWrap = mergeStyles({
  selectors: {
    ".ms-Pivot-link": { height: 36, fontSize: 14 },
  },
});

const commandBarWrap = mergeStyles({
  background: "#ffffff",
  borderBottom: "1px solid #edebe9",
  selectors: {
    ".ms-CommandBar": { background: "transparent" },
  },
});

const subBar = mergeStyles({
  display: "flex",
  gap: 10,
  alignItems: "center",
  padding: "10px 24px",
  background: "#ffffff",
  borderBottom: "1px solid #edebe9",
  flexWrap: "wrap",
});

const navGroup = mergeStyles({
  display: "inline-flex",
  alignItems: "center",
  gap: 4,
  background: "#f3f2f1",
  borderRadius: 4,
  padding: 2,
});

const navBtn = (active?: boolean) =>
  mergeStyles({
    height: 26,
    padding: "0 10px",
    fontSize: 12,
    fontWeight: 600,
    borderRadius: 3,
    background: active ? "#ffffff" : "transparent",
    color: active ? "#0078d4" : "#605e5c",
    border: "none",
    cursor: "pointer",
    boxShadow: active ? "0 1px 2px rgba(0,0,0,0.06)" : "none",
    selectors: {
      ":hover": { color: "#0078d4" },
    },
  });

const filterChip = (active?: boolean) =>
  mergeStyles({
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    padding: "4px 10px",
    border: `1px solid ${active ? "#0078d4" : "#d2d0ce"}`,
    background: active ? "#deecf9" : "#ffffff",
    color: active ? "#0078d4" : "#201f1e",
    borderRadius: 4,
    fontSize: 12,
    fontWeight: active ? 600 : 500,
    cursor: "pointer",
    transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}, border-color ${MotionDurations.duration1} ${MotionTimings.standard}`,
    selectors: {
      ":hover": { borderColor: "#0078d4" },
    },
  });

/* gantt */

const ganttScroll = mergeStyles({
  flex: 1,
  minHeight: 0,
  overflow: "auto",
  position: "relative",
  background: "#ffffff",
});

const ganttGrid = mergeStyles({
  display: "grid",
  gridTemplateColumns: `${LEFT_COL}px ${TOTAL_WIDTH}px`,
  width: LEFT_COL + TOTAL_WIDTH,
});

const headerCell = mergeStyles({
  position: "sticky",
  top: 0,
  zIndex: 3,
  background: "#fafafa",
  borderBottom: "1px solid #edebe9",
  height: 56,
});

const leftHeader = mergeStyles({
  position: "sticky",
  left: 0,
  zIndex: 4,
  background: "#fafafa",
  borderBottom: "1px solid #edebe9",
  borderRight: "1px solid #edebe9",
  height: 56,
  display: "flex",
  alignItems: "center",
  padding: "0 16px",
  fontSize: 12,
  fontWeight: 600,
  color: "#323130",
  letterSpacing: "0.4px",
  textTransform: "uppercase",
  gap: 6,
});

const timeScale = mergeStyles({
  position: "relative",
  height: 56,
  background: "#fafafa",
});

const timeTick = (i: number) =>
  mergeStyles({
    position: "absolute",
    top: 0,
    bottom: 0,
    left: i * HOUR_WIDTH,
    width: HOUR_WIDTH,
    borderLeft: "1px solid #edebe9",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    paddingLeft: 8,
    fontSize: 11,
    color: "#605e5c",
    fontWeight: 600,
  });

const halfTick = (i: number) =>
  mergeStyles({
    position: "absolute",
    top: 36,
    bottom: 0,
    left: i * HOUR_WIDTH + HOUR_WIDTH / 2,
    width: 1,
    background: "#f3f2f1",
  });

const leftCell = mergeStyles({
  position: "sticky",
  left: 0,
  zIndex: 2,
  background: "#ffffff",
  borderBottom: "1px solid #edebe9",
  borderRight: "1px solid #edebe9",
  height: ROW_HEIGHT,
  display: "flex",
  alignItems: "center",
  padding: "0 14px",
  gap: 12,
});

const utilizationBar = (pct: number, color: string) =>
  mergeStyles({
    width: "100%",
    height: 4,
    borderRadius: 2,
    background: "#edebe9",
    overflow: "hidden",
    marginTop: 4,
    position: "relative",
    selectors: {
      "&::after": {
        content: `""`,
        position: "absolute",
        left: 0,
        top: 0,
        bottom: 0,
        width: `${Math.min(pct, 100)}%`,
        background: pct > 100 ? "#d13438" : pct > 90 ? "#ca5010" : color,
        borderRadius: 2,
      },
    },
  });

const resourceMeta = mergeStyles({
  flex: 1,
  minWidth: 0,
  display: "flex",
  flexDirection: "column",
  gap: 2,
});

const skillsRow = mergeStyles({
  display: "flex",
  gap: 4,
  flexWrap: "wrap",
  marginTop: 2,
});

const skillChip = mergeStyles({
  fontSize: 9,
  fontWeight: 600,
  color: "#605e5c",
  background: "#f3f2f1",
  borderRadius: 2,
  padding: "1px 5px",
  letterSpacing: "0.3px",
  textTransform: "uppercase",
});

const utilLabel = (pct: number) =>
  mergeStyles({
    fontSize: 10,
    fontWeight: 700,
    color: pct > 100 ? "#a4262c" : pct > 90 ? "#a4500c" : "#605e5c",
    letterSpacing: "0.3px",
  });

const rowGrid = mergeStyles({
  position: "relative",
  height: ROW_HEIGHT,
  borderBottom: "1px solid #edebe9",
  backgroundImage:
    "linear-gradient(to right, #edebe9 1px, transparent 1px), linear-gradient(to right, #f3f2f1 1px, transparent 1px)",
  backgroundSize: `${HOUR_WIDTH}px 100%, ${HOUR_WIDTH / 2}px 100%`,
  backgroundPosition: "0 0, 0 0",
});

const bookingBlock = (
  theme: BookingTheme,
  start: number,
  end: number,
  conflict?: boolean,
  hovered?: boolean,
) => {
  const left = (start - START_HOUR) * HOUR_WIDTH + 2;
  const width = (end - start) * HOUR_WIDTH - 4;
  return mergeStyles({
    position: "absolute",
    left,
    width,
    top: 6,
    height: ROW_HEIGHT - 12,
    background: theme.pattern
      ? "repeating-linear-gradient(45deg, #f3f2f1 0 6px, #faf9f8 6px 12px)"
      : theme.bg,
    border: `1px solid ${theme.border}`,
    borderLeft: `4px solid ${theme.border}`,
    borderRadius: 4,
    boxShadow: hovered
      ? "0 4px 12px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.06)"
      : "0 1px 1px rgba(0,0,0,0.04)",
    padding: "4px 8px",
    fontSize: 11,
    color: theme.text,
    overflow: "hidden",
    cursor: "pointer",
    outline: conflict ? "2px solid rgba(209, 52, 56, 0.4)" : undefined,
    outlineOffset: conflict ? "-2px" : undefined,
    transition: `box-shadow ${MotionDurations.duration2} ${MotionTimings.standard}, transform ${MotionDurations.duration2} ${MotionTimings.standard}`,
    selectors: {
      ":hover": {
        transform: "translateY(-1px)",
        boxShadow: "0 4px 12px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.06)",
        zIndex: 1,
      },
    },
  });
};

const bookingTopLine = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 6,
  fontWeight: 600,
  fontSize: 11.5,
  lineHeight: "14px",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
});

const bookingBottomLine = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 4,
  fontSize: 10.5,
  opacity: 0.85,
  marginTop: 2,
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
});

const priorityDot = (priority: Priority) =>
  mergeStyles({
    width: 6,
    height: 6,
    borderRadius: "50%",
    background: PRIORITY_COLOR[priority],
    flexShrink: 0,
  });

const conflictBadge = mergeStyles({
  position: "absolute",
  top: 4,
  right: 4,
  width: 16,
  height: 16,
  borderRadius: "50%",
  background: "#d13438",
  color: "#ffffff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 9,
  fontWeight: 700,
});

const nowMarker = mergeStyles({
  position: "absolute",
  top: 56,
  bottom: 0,
  left: LEFT_COL + (NOW_HOUR - START_HOUR) * HOUR_WIDTH,
  width: 2,
  background: "#d13438",
  zIndex: 5,
  pointerEvents: "none",
  selectors: {
    "&::before": {
      content: `""`,
      position: "absolute",
      top: -4,
      left: -4,
      width: 10,
      height: 10,
      borderRadius: "50%",
      background: "#d13438",
      boxShadow: "0 0 0 2px #ffffff",
    },
  },
});

const nowLabel = mergeStyles({
  position: "absolute",
  top: 38,
  left: LEFT_COL + (NOW_HOUR - START_HOUR) * HOUR_WIDTH + 6,
  background: "#d13438",
  color: "#ffffff",
  fontSize: 10,
  fontWeight: 700,
  padding: "2px 6px",
  borderRadius: 3,
  letterSpacing: "0.4px",
  textTransform: "uppercase",
  zIndex: 6,
  pointerEvents: "none",
});

/* legend + footer */

const legend = mergeStyles({
  display: "flex",
  gap: 14,
  padding: "8px 24px",
  background: "#ffffff",
  borderTop: "1px solid #edebe9",
  borderBottom: "1px solid #edebe9",
  alignItems: "center",
  flexWrap: "wrap",
});

const legendItem = mergeStyles({
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  fontSize: 11,
  color: "#605e5c",
});

const legendSwatch = (theme: BookingTheme) =>
  mergeStyles({
    width: 18,
    height: 10,
    borderRadius: 2,
    background: theme.pattern
      ? "repeating-linear-gradient(45deg, #f3f2f1 0 4px, #faf9f8 4px 8px)"
      : theme.bg,
    border: `1px solid ${theme.border}`,
    borderLeft: `3px solid ${theme.border}`,
  });

const unscheduledStrip = mergeStyles({
  background: "#ffffff",
  borderTop: "1px solid #edebe9",
  padding: "12px 24px 16px",
  flexShrink: 0,
});

const unscheduledHeader = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 10,
  marginBottom: 10,
});

const unscheduledScroll = mergeStyles({
  display: "flex",
  gap: 10,
  overflowX: "auto",
  paddingBottom: 4,
});

const reqCard = (priority: Priority) =>
  mergeStyles({
    flex: "0 0 260px",
    width: 260,
    background: "#ffffff",
    border: "1px solid #edebe9",
    borderLeft: `4px solid ${PRIORITY_COLOR[priority]}`,
    borderRadius: 6,
    padding: "10px 12px",
    cursor: "grab",
    transition: `box-shadow ${MotionDurations.duration2} ${MotionTimings.standard}, transform ${MotionDurations.duration2} ${MotionTimings.standard}`,
    selectors: {
      ":hover": {
        boxShadow: "0 4px 12px rgba(0,0,0,0.10), 0 1px 2px rgba(0,0,0,0.06)",
        transform: "translateY(-1px)",
      },
      ":active": { cursor: "grabbing" },
    },
  });

const reqHeader = mergeStyles({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: 4,
  fontSize: 11,
  fontWeight: 600,
  color: "#605e5c",
});

const reqTitle = mergeStyles({
  fontSize: 13,
  fontWeight: 600,
  color: "#201f1e",
  marginBottom: 4,
  lineHeight: "17px",
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
  overflow: "hidden",
});

const reqMeta = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 6,
  fontSize: 11,
  color: "#605e5c",
});

const reqPriorityChip = (priority: Priority) =>
  mergeStyles({
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    fontSize: 10,
    fontWeight: 700,
    color: PRIORITY_COLOR[priority],
    background: `${PRIORITY_COLOR[priority]}1A`,
    borderRadius: 999,
    padding: "1px 7px",
    textTransform: "uppercase",
    letterSpacing: "0.4px",
  });

function formatHour(h: number) {
  const hr = Math.floor(h);
  const meridian = hr >= 12 ? "PM" : "AM";
  const display = hr === 0 ? 12 : hr > 12 ? hr - 12 : hr;
  return { num: display, meridian };
}

function timeStr(h: number) {
  const hr = Math.floor(h);
  const min = Math.round((h - hr) * 60);
  const meridian = hr >= 12 ? "PM" : "AM";
  const display = hr === 0 ? 12 : hr > 12 ? hr - 12 : hr;
  return `${display}:${String(min).padStart(2, "0")} ${meridian}`;
}

export default function ScheduleBoardLayoutPage() {
  const [view, setView] = useState<"day" | "week" | "month">("day");
  const [activeFilters, setActiveFilters] = useState({
    me: false,
    conflicts: true,
    travel: true,
    breaks: false,
  });
  const [resourceFilter, setResourceFilter] = useState<string>("all");
  const [selected, setSelected] = useState<string | null>("WO-1976");

  const cmdItems: ICommandBarItemProps[] = [
    {
      key: "new",
      text: "New booking",
      iconProps: { iconName: "Add" },
      buttonStyles: {
        root: { background: "transparent", color: "#0078d4" },
        icon: { color: "#0078d4" },
        label: { color: "#0078d4", fontWeight: 600 },
      },
    },
    { key: "find", text: "Find availability", iconProps: { iconName: "SearchCalendar" } },
    { key: "optimize", text: "Optimize", iconProps: { iconName: "Sparkle" } },
    { key: "refresh", text: "Refresh", iconProps: { iconName: "Refresh" } },
    { key: "map", text: "Map view", iconProps: { iconName: "MapPin" } },
    { key: "print", text: "Print", iconProps: { iconName: "Print" } },
  ];

  const farItems: ICommandBarItemProps[] = [
    {
      key: "search",
      onRender: () => (
        <SearchBox
          placeholder="Search bookings"
          underlined
          styles={{ root: { width: 220, marginRight: 8, alignSelf: "center" } }}
        />
      ),
    },
  ];

  const resourceOptions: IDropdownOption[] = [
    { key: "all", text: "All resources (7)" },
    { key: "hvac", text: "HVAC team (3)" },
    { key: "fire", text: "Fire & safety (2)" },
    { key: "security", text: "Security (2)" },
  ];

  const conflictCount = RESOURCES.reduce(
    (sum, r) => sum + r.bookings.filter((b) => b.conflict).length,
    0,
  );
  const overbookedCount = RESOURCES.filter((r) => r.utilization > 100).length;

  return (
    <AppShell appName="Dynamics 365" section="Field Service" activeNavKey="schedule">
      <div className={pageWrap}>
        <div className={pageHeader}>
          <div className={titleRow}>
            <div className={titleLeft}>
              <FontIcon iconName="Calendar" style={{ fontSize: 18, color: "#0078d4" }} />
              <Text variant="xxLarge" styles={{ root: { fontWeight: 600, color: "#201f1e" } }}>
                Schedule board
              </Text>
              <span className={datePill}>
                <FontIcon iconName="CalendarDay" style={{ fontSize: 11 }} />
                Thursday · May 14, 2026
              </span>
            </div>
            <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 8 }}>
              <DefaultButton
                iconProps={{ iconName: "Warning" }}
                text={`${conflictCount} conflict${conflictCount === 1 ? "" : "s"}`}
                styles={{
                  root: {
                    height: 32,
                    background: "#fde7e9",
                    borderColor: "#f1bbbe",
                    color: "#a4262c",
                  },
                  icon: { color: "#a4262c" },
                  label: { color: "#a4262c", fontWeight: 600 },
                }}
              />
              <DefaultButton
                iconProps={{ iconName: "AlertSolid" }}
                text={`${overbookedCount} overbooked`}
                styles={{
                  root: {
                    height: 32,
                    background: "#fff4ce",
                    borderColor: "#ffe5a1",
                    color: "#7a5500",
                  },
                  icon: { color: "#7a5500" },
                  label: { color: "#7a5500", fontWeight: 600 },
                }}
              />
              <span style={{ width: 1, height: 22, background: "#edebe9" }} />
              <PrimaryButton
                iconProps={{ iconName: "Sparkle" }}
                text="Optimize schedule"
                styles={{ root: { height: 32 } }}
              />
            </Stack>
          </div>
          <div className={pivotWrap}>
            <Pivot defaultSelectedKey="board" styles={{ root: { marginLeft: -8 } }}>
              <PivotItem headerText="Initial public view" itemKey="board" itemIcon="Calendar" />
              <PivotItem headerText="Daily" itemKey="daily" itemIcon="CalendarDay" />
              <PivotItem headerText="Weekly" itemKey="weekly" itemIcon="CalendarWeek" />
              <PivotItem headerText="Hours" itemKey="hours" itemIcon="Clock" />
            </Pivot>
          </div>
        </div>

        <div className={commandBarWrap}>
          <CommandBar
            items={cmdItems}
            farItems={farItems}
            styles={{ root: { padding: "0 16px" } }}
          />
        </div>

        <div className={subBar}>
          <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 4 }}>
            <IconButton
              iconProps={{ iconName: "ChevronLeft" }}
              styles={{ root: { height: 28 } }}
              title="Previous day"
            />
            <DefaultButton
              text="Today"
              styles={{ root: { height: 28, minWidth: 72 } }}
            />
            <IconButton
              iconProps={{ iconName: "ChevronRight" }}
              styles={{ root: { height: 28 } }}
              title="Next day"
            />
          </Stack>

          <div className={navGroup}>
            <button
              className={navBtn(view === "day")}
              onClick={() => setView("day")}
              type="button"
            >
              Day
            </button>
            <button
              className={navBtn(view === "week")}
              onClick={() => setView("week")}
              type="button"
            >
              Week
            </button>
            <button
              className={navBtn(view === "month")}
              onClick={() => setView("month")}
              type="button"
            >
              Month
            </button>
          </div>

          <span style={{ width: 1, height: 20, background: "#edebe9" }} />

          <Dropdown
            options={resourceOptions}
            selectedKey={resourceFilter}
            onChange={(_, opt) => opt && setResourceFilter(opt.key as string)}
            styles={{
              root: { minWidth: 180 },
              title: { borderColor: "transparent", fontWeight: 600, fontSize: 13 },
              caretDown: { color: "#0078d4" },
            }}
          />

          <span
            className={filterChip(activeFilters.me)}
            onClick={() => setActiveFilters((f) => ({ ...f, me: !f.me }))}
          >
            <FontIcon iconName="ContactCard" style={{ fontSize: 10 }} />
            Mine only
          </span>
          <span
            className={filterChip(activeFilters.conflicts)}
            onClick={() => setActiveFilters((f) => ({ ...f, conflicts: !f.conflicts }))}
          >
            <FontIcon iconName="Warning" style={{ fontSize: 10 }} />
            Show conflicts
          </span>
          <span
            className={filterChip(activeFilters.travel)}
            onClick={() => setActiveFilters((f) => ({ ...f, travel: !f.travel }))}
          >
            <FontIcon iconName="Car" style={{ fontSize: 10 }} />
            Travel time
          </span>
          <span
            className={filterChip(activeFilters.breaks)}
            onClick={() => setActiveFilters((f) => ({ ...f, breaks: !f.breaks }))}
          >
            <FontIcon iconName="Coffee" style={{ fontSize: 10 }} />
            Breaks
          </span>

          <span style={{ flex: 1 }} />

          <IconButton
            iconProps={{ iconName: "ZoomOut" }}
            styles={{ root: { height: 28 } }}
            title="Zoom out"
          />
          <IconButton
            iconProps={{ iconName: "ZoomIn" }}
            styles={{ root: { height: 28 } }}
            title="Zoom in"
          />
          <IconButton
            iconProps={{ iconName: "Settings" }}
            styles={{ root: { height: 28 } }}
            title="Board settings"
          />
        </div>

        <div className={ganttScroll}>
          <div className={ganttGrid}>
            <div className={leftHeader}>
              <FontIcon iconName="People" style={{ fontSize: 12 }} />
              Resources · {RESOURCES.length}
            </div>
            <div className={`${headerCell} ${timeScale}`}>
              {HOURS.slice(0, -1).map((h, i) => {
                const f = formatHour(h);
                return (
                  <div key={h} className={timeTick(i)}>
                    <span>
                      {f.num}
                      <span style={{ fontSize: 9, marginLeft: 2, color: "#a19f9d" }}>
                        {f.meridian}
                      </span>
                    </span>
                  </div>
                );
              })}
              {HOURS.slice(0, -1).map((h, i) => (
                <div key={`half-${h}`} className={halfTick(i)} />
              ))}
            </div>

            {RESOURCES.map((r) => {
              const visibleBookings = r.bookings.filter((b) => {
                if (b.status === "travel" && !activeFilters.travel) return false;
                if (b.status === "break" && !activeFilters.breaks) return false;
                return true;
              });
              return (
                <RowFragment
                  key={r.id}
                  resource={r}
                  bookings={visibleBookings}
                  selectedId={selected}
                  onSelect={setSelected}
                  showConflicts={activeFilters.conflicts}
                />
              );
            })}
          </div>

          <div className={nowLabel}>{timeStr(NOW_HOUR)}</div>
          <div className={nowMarker} />
        </div>

        <div className={legend}>
          <span style={{ fontSize: 11, color: "#a19f9d", fontWeight: 600, letterSpacing: "0.4px", textTransform: "uppercase" }}>
            Legend
          </span>
          {(Object.keys(STATUS) as BookingStatus[]).map((key) => (
            <span key={key} className={legendItem}>
              <span className={legendSwatch(STATUS[key])} />
              {STATUS[key].label}
            </span>
          ))}
          <span style={{ flex: 1 }} />
          <span className={legendItem}>
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#d13438",
                boxShadow: "0 0 0 2px #ffffff, 0 0 0 3px #d13438",
              }}
            />
            Now ({timeStr(NOW_HOUR)})
          </span>
        </div>

        <div className={unscheduledStrip}>
          <div className={unscheduledHeader}>
            <FontIcon iconName="BoxAdditionSolid" style={{ color: "#0078d4", fontSize: 16 }} />
            <Text styles={{ root: { fontSize: 14, fontWeight: 600, color: "#201f1e" } }}>
              Unscheduled requirements
            </Text>
            <Text styles={{ root: { fontSize: 12, color: "#605e5c" } }}>
              · {UNSCHEDULED.length} pending · drag onto a resource row to schedule
            </Text>
            <span style={{ flex: 1 }} />
            <DefaultButton
              iconProps={{ iconName: "Filter" }}
              text="Filter"
              styles={{ root: { height: 28 } }}
            />
            <DefaultButton
              iconProps={{ iconName: "Sort" }}
              text="Sort by priority"
              styles={{ root: { height: 28 } }}
            />
          </div>
          <div className={unscheduledScroll}>
            {UNSCHEDULED.map((u) => (
              <div
                key={u.id}
                className={`${reqCard(u.priority || "normal")} ${AnimationClassNames.fadeIn100}`}
              >
                <div className={reqHeader}>
                  <span>{u.workOrder}</span>
                  <span className={reqPriorityChip(u.priority || "normal")}>
                    <span
                      style={{
                        width: 5,
                        height: 5,
                        borderRadius: "50%",
                        background: PRIORITY_COLOR[u.priority || "normal"],
                      }}
                    />
                    {PRIORITY_LABEL[u.priority || "normal"]}
                  </span>
                </div>
                <div className={reqTitle}>{u.title}</div>
                <div className={reqMeta}>
                  <FontIcon iconName="CityNext" style={{ fontSize: 11 }} />
                  <span style={{ fontWeight: 600, color: "#323130" }}>{u.customer}</span>
                </div>
                <div className={reqMeta} style={{ marginTop: 6 }}>
                  <FontIcon iconName="Clock" style={{ fontSize: 11 }} />
                  <span>Est. {u.end} hr</span>
                  <span style={{ color: "#a19f9d", margin: "0 4px" }}>·</span>
                  <FontIcon iconName="Hand" style={{ fontSize: 11 }} />
                  <span>Drag to schedule</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function RowFragment({
  resource,
  bookings,
  selectedId,
  onSelect,
  showConflicts,
}: {
  resource: Resource;
  bookings: Booking[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  showConflicts: boolean;
}) {
  return (
    <>
      <div className={leftCell}>
        <Persona
          imageInitials={resource.initials}
          presence={resource.presence}
          size={PersonaSize.size32}
          hidePersonaDetails
          initialsColor={resource.color}
        />
        <div className={resourceMeta}>
          <div
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: "#201f1e",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {resource.name}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontSize: 11,
              color: "#605e5c",
            }}
          >
            <span>{resource.role}</span>
            <span style={{ color: "#a19f9d" }}>·</span>
            <span className={utilLabel(resource.utilization)}>
              {resource.utilization}%
            </span>
          </div>
          <div className={skillsRow}>
            {resource.skills.map((s) => (
              <span key={s} className={skillChip}>
                {s}
              </span>
            ))}
          </div>
          <div className={utilizationBar(resource.utilization, resource.color)} />
        </div>
      </div>

      <div className={rowGrid}>
        {bookings.map((b) => {
          const theme = STATUS[b.status];
          const selected = selectedId === b.id;
          return (
            <div
              key={b.id}
              className={bookingBlock(theme, b.start, b.end, b.conflict && showConflicts, selected)}
              style={{
                outline: selected
                  ? "2px solid #0078d4"
                  : b.conflict && showConflicts
                  ? "2px solid rgba(209, 52, 56, 0.55)"
                  : undefined,
                outlineOffset: selected || (b.conflict && showConflicts) ? "-2px" : undefined,
                background: selected ? "#deecf9" : undefined,
              }}
              onClick={() => onSelect(b.id)}
              title={`${b.title}${b.customer ? " · " + b.customer : ""}\n${timeStr(b.start)} – ${timeStr(b.end)}`}
              role="button"
              tabIndex={0}
            >
              {b.conflict && showConflicts && (
                <span className={conflictBadge}>
                  <FontIcon iconName="Warning" style={{ fontSize: 9 }} />
                </span>
              )}
              <div className={bookingTopLine}>
                {b.priority && <span className={priorityDot(b.priority)} />}
                {b.workOrder && (
                  <span style={{ fontSize: 10, fontWeight: 700, opacity: 0.7 }}>
                    {b.workOrder}
                  </span>
                )}
                <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>
                  {b.title}
                </span>
              </div>
              <div className={bookingBottomLine}>
                <FontIcon
                  iconName={
                    b.status === "travel"
                      ? "Car"
                      : b.status === "break"
                      ? "Coffee"
                      : "Clock"
                  }
                  style={{ fontSize: 10 }}
                />
                <span>
                  {timeStr(b.start)} – {timeStr(b.end)}
                </span>
                {b.customer && (
                  <>
                    <span style={{ color: theme.text, opacity: 0.5, margin: "0 2px" }}>·</span>
                    <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>
                      {b.customer}
                    </span>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
