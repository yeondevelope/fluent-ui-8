"use client";

import { useMemo, useState } from "react";
import {
  Stack,
  Text,
  SearchBox,
  Persona,
  PersonaSize,
  PersonaPresence,
  ChoiceGroup,
  IChoiceGroupOption,
  Checkbox,
  Dropdown,
  IDropdownOption,
  DefaultButton,
  IconButton,
  FontIcon,
  mergeStyles,
  AnimationClassNames,
  MotionDurations,
  MotionTimings,
} from "@fluentui/react";
import { AppShell } from "../../_components/app-shell";

/* ─────────────────────────────────────────────────────────────────────────
 * Data
 * ──────────────────────────────────────────────────────────────────────── */
type ResultKind = "workorder" | "file" | "person" | "message" | "site";

type Common = { id: string; kind: ResultKind; modifiedISO: string; modifiedLabel: string; modifiedBy: { name: string; initials: string }; source: string };

type WorkOrderResult = Common & {
  kind: "workorder";
  woId: string;
  title: string;
  customer: string;
  status: "Open - Unscheduled" | "Open - Scheduled" | "Open - In progress" | "Closed - Posted";
  priority: "Low" | "Normal" | "High" | "Critical";
  snippet: string;
};

type FileKind = "word" | "excel" | "powerpoint" | "pdf" | "image" | "text";
type FileResult = Common & {
  kind: "file";
  fileKind: FileKind;
  name: string;
  path: string;
  size: string;
  snippet: string;
};

type PersonResult = Common & {
  kind: "person";
  name: string;
  initials: string;
  title: string;
  team: string;
  email: string;
  phone: string;
  presence: PersonaPresence;
};

type MessageResult = Common & {
  kind: "message";
  conversation: string;
  authorName: string;
  authorInitials: string;
  snippet: string;
  time: string;
};

type SiteResult = Common & {
  kind: "site";
  title: string;
  url: string;
  snippet: string;
  icon: string;
};

type Result = WorkOrderResult | FileResult | PersonResult | MessageResult | SiteResult;

const QUERY = "fire panel";

const results: Result[] = [
  {
    id: "r1", kind: "workorder", woId: "WO-1044", title: "Fire safety system check — Litware", customer: "Litware, Inc.",
    status: "Open - In progress", priority: "Critical",
    snippet: "Fire alarm fault reported. Panel showing trouble on zone 4. Investigate cabling and replace bad sensor if needed.",
    modifiedISO: "2026-05-14", modifiedLabel: "9:42 AM today",
    modifiedBy: { name: "Annie Lindqvist", initials: "AL" }, source: "Work orders",
  },
  {
    id: "r2", kind: "workorder", woId: "WO-0998", title: "Fire panel install Q4 — Adventure Works", customer: "Adventure Works",
    status: "Closed - Posted", priority: "High",
    snippet: "Installed new addressable fire panel with 8 zones; tested all sensors and confirmed connection to monitoring service.",
    modifiedISO: "2025-12-14", modifiedLabel: "Dec 14, 2025",
    modifiedBy: { name: "Ted Randall", initials: "TR" }, source: "Work orders",
  },
  {
    id: "r3", kind: "file", fileKind: "word", name: "WO-1044 Fire Panel Report.docx",
    path: "Field Service / Documents / Work orders / WO-1044",
    size: "284 KB",
    snippet: "Zone 4 fault summary: panel reports trouble at terminal 412 intermittently. Replaced sensor and confirmed steady state for 30 minutes.",
    modifiedISO: "2026-05-14", modifiedLabel: "9:42 AM today",
    modifiedBy: { name: "Annie Lindqvist", initials: "AL" }, source: "Files",
  },
  {
    id: "r4", kind: "file", fileKind: "image", name: "fire-panel-zone4.jpg",
    path: "Field Service / Documents / Work orders / WO-1044",
    size: "2.1 MB",
    snippet: "Photo of the fire panel display showing the zone-4 trouble indicator.",
    modifiedISO: "2026-05-14", modifiedLabel: "8:36 AM today",
    modifiedBy: { name: "Annie Lindqvist", initials: "AL" }, source: "Files",
  },
  {
    id: "r5", kind: "file", fileKind: "pdf", name: "Fire safety inspection checklist.pdf",
    path: "Field Service / Documents / Site manuals",
    size: "612 KB",
    snippet: "Inspect each fire panel zone, verify alarm test, check battery backup voltage, and document any indicator faults.",
    modifiedISO: "2026-04-08", modifiedLabel: "Apr 8, 2026",
    modifiedBy: { name: "Maor Sharett", initials: "MS" }, source: "Files",
  },
  {
    id: "r6", kind: "person", name: "Annie Lindqvist", initials: "AL",
    title: "Senior Field Technician",
    team: "North territory · HVAC + fire safety specialty",
    email: "annie.lindqvist@contoso.com", phone: "(425) 555-0142",
    presence: PersonaPresence.online,
    modifiedISO: "2026-05-14", modifiedLabel: "Online now",
    modifiedBy: { name: "Annie Lindqvist", initials: "AL" }, source: "People",
  },
  {
    id: "r7", kind: "person", name: "Brian Cox", initials: "BC",
    title: "Facility manager · Contoso",
    team: "Customer contact for fire panel and HVAC service",
    email: "brian.cox@contoso.com", phone: "(425) 555-0188",
    presence: PersonaPresence.away,
    modifiedISO: "2026-05-13", modifiedLabel: "Last active yesterday",
    modifiedBy: { name: "Brian Cox", initials: "BC" }, source: "People",
  },
  {
    id: "r8", kind: "message", conversation: "Maor Sharett · 1:1",
    authorName: "Maor Sharett", authorInitials: "MS",
    snippet: "Heads up — WO-1044 escalation. Customer called in panic, fire panel still showing trouble.",
    time: "8:31 AM today",
    modifiedISO: "2026-05-14", modifiedLabel: "8:31 AM today",
    modifiedBy: { name: "Maor Sharett", initials: "MS" }, source: "Messages",
  },
  {
    id: "r9", kind: "message", conversation: "North Service Team",
    authorName: "Ted Randall", authorInitials: "TR",
    snippet: "@Annie panel showing trouble on zone 4 again — same as last week?",
    time: "Yesterday 3:14 PM",
    modifiedISO: "2026-05-13", modifiedLabel: "Yesterday",
    modifiedBy: { name: "Ted Randall", initials: "TR" }, source: "Messages",
  },
  {
    id: "r10", kind: "site", title: "Field Service · Fire safety procedures wiki",
    url: "contoso.sharepoint.com/sites/fs/fire-safety",
    snippet: "Standard operating procedures for fire panel inspection, common trouble codes, and customer-facing communication templates.",
    icon: "SharePointLogo",
    modifiedISO: "2026-03-20", modifiedLabel: "Mar 20, 2026",
    modifiedBy: { name: "Maor Sharett", initials: "MS" }, source: "Sites",
  },
];

/* ─────────────────────────────────────────────────────────────────────────
 * Tabs / Filters
 * ──────────────────────────────────────────────────────────────────────── */
type TabKey = "all" | "workorder" | "file" | "person" | "message" | "site";

const tabsDef: { key: TabKey; label: string; icon: string; matches: (r: Result) => boolean }[] = [
  { key: "all",       label: "All",         icon: "Search",       matches: () => true },
  { key: "workorder", label: "Work orders", icon: "WorkforceManagement", matches: (r) => r.kind === "workorder" },
  { key: "file",      label: "Files",       icon: "FabricFolder", matches: (r) => r.kind === "file" },
  { key: "person",    label: "People",      icon: "Contact",      matches: (r) => r.kind === "person" },
  { key: "message",   label: "Messages",    icon: "Chat",         matches: (r) => r.kind === "message" },
  { key: "site",      label: "Sites",       icon: "SharePointLogo", matches: (r) => r.kind === "site" },
];

type DateKey = "any" | "day" | "week" | "month" | "year";
const dateOptions: IChoiceGroupOption[] = [
  { key: "any", text: "Any time" },
  { key: "day", text: "Past 24 hours" },
  { key: "week", text: "Past week" },
  { key: "month", text: "Past month" },
  { key: "year", text: "Past year" },
];

const sourceOptions = ["Work orders", "Files", "People", "Messages", "Sites"];
const peopleOptions = [
  { name: "Annie Lindqvist", initials: "AL" },
  { name: "Maor Sharett", initials: "MS" },
  { name: "Ted Randall", initials: "TR" },
  { name: "Daisy Phillips", initials: "DP" },
];

const sortOptions: IDropdownOption[] = [
  { key: "relevance", text: "Most relevant" },
  { key: "newest", text: "Newest first" },
  { key: "oldest", text: "Oldest first" },
];

/* ─────────────────────────────────────────────────────────────────────────
 * Date filter helpers
 * ──────────────────────────────────────────────────────────────────────── */
const todayISO = "2026-05-14";
function daysBack(n: number): string {
  const d = new Date(2026, 4, 14);
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}
function matchesDate(r: Result, k: DateKey): boolean {
  if (k === "any") return true;
  const cutoff =
    k === "day" ? daysBack(1) :
    k === "week" ? daysBack(7) :
    k === "month" ? daysBack(30) :
    daysBack(365);
  return r.modifiedISO >= cutoff;
}

/* ─────────────────────────────────────────────────────────────────────────
 * Highlight helper
 * ──────────────────────────────────────────────────────────────────────── */
function highlight(text: string, query: string): React.ReactNode[] {
  if (!query.trim()) return [text];
  const parts = text.split(new RegExp(`(${escapeRegExp(query)})`, "gi"));
  return parts.map((part, i) =>
    part.toLowerCase() === query.toLowerCase() ? (
      <mark key={i} style={{ background: "#fff4ce", color: "#201f1e", padding: "0 1px", borderRadius: 2 }}>
        {part}
      </mark>
    ) : (
      part
    ),
  );
}
function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/* ─────────────────────────────────────────────────────────────────────────
 * Styles
 * ──────────────────────────────────────────────────────────────────────── */
const pageHeader = mergeStyles({
  background: "#ffffff",
  borderBottom: "1px solid #edebe9",
  padding: "16px 24px 0",
  display: "flex",
  flexDirection: "column",
  gap: 8,
  flexShrink: 0,
});

const pageTitleRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 16,
});

const titleCls = mergeStyles({
  fontSize: 20,
  fontWeight: 600,
  color: "#201f1e",
});

const searchInputRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 12,
  maxWidth: 720,
});

const tabRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 4,
  marginTop: 4,
});

const tabBtn = (active: boolean) =>
  mergeStyles({
    padding: "10px 14px",
    background: "transparent",
    border: "none",
    borderBottom: `2px solid ${active ? "#0078d4" : "transparent"}`,
    color: active ? "#005a9e" : "#605e5c",
    fontWeight: active ? 600 : 500,
    fontSize: 13,
    cursor: "pointer",
    fontFamily: "inherit",
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    transition: `color ${MotionDurations.duration1} ${MotionTimings.standard}, border-color ${MotionDurations.duration1} ${MotionTimings.standard}`,
    selectors: {
      ":hover": { color: "#005a9e" },
      ":focus-visible": { outline: "2px solid #0078d4", outlineOffset: "-2px" },
    },
  });

const tabCount = (active: boolean) =>
  mergeStyles({
    fontSize: 11,
    fontWeight: 600,
    padding: "0 6px",
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    background: active ? "#deecf9" : "#f3f2f1",
    color: active ? "#005a9e" : "#605e5c",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
  });

const twoPane = mergeStyles({
  display: "flex",
  flex: 1,
  minHeight: 0,
  background: "#faf9f8",
});

const refiners = mergeStyles({
  width: 280,
  flexShrink: 0,
  borderRight: "1px solid #edebe9",
  background: "#ffffff",
  overflowY: "auto",
  padding: "16px 16px 24px",
  display: "flex",
  flexDirection: "column",
  gap: 20,
});

const refinerSectionTitle = mergeStyles({
  fontSize: 11,
  fontWeight: 600,
  color: "#605e5c",
  textTransform: "uppercase",
  letterSpacing: "0.4px",
  marginBottom: 8,
});

const peopleRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 10,
  padding: "4px 0",
  cursor: "pointer",
  selectors: {
    ":hover": { background: "#f3f2f1" },
  },
});

const resultsCol = mergeStyles({
  flex: 1,
  minWidth: 0,
  overflowY: "auto",
});

const resultsInner = mergeStyles({
  maxWidth: 880,
  padding: "16px 24px 32px",
  display: "flex",
  flexDirection: "column",
  gap: 12,
});

const resultsToolbar = mergeStyles({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 12,
  flexWrap: "wrap",
  marginBottom: 4,
});

const resultsCount = mergeStyles({
  fontSize: 13,
  color: "#605e5c",
});

const cardSurface = mergeStyles({
  background: "#ffffff",
  border: "1px solid #edebe9",
  borderRadius: 4,
  boxShadow: "0 1.6px 3.6px rgba(0,0,0,0.05), 0 0.3px 0.9px rgba(0,0,0,0.04)",
  padding: "14px 16px",
  cursor: "pointer",
  transition: `box-shadow ${MotionDurations.duration2} ${MotionTimings.standard}, transform ${MotionDurations.duration2} ${MotionTimings.standard}, border-color ${MotionDurations.duration1} ${MotionTimings.standard}`,
  selectors: {
    ":hover": {
      boxShadow: "0 3.2px 7.2px rgba(0,0,0,0.10), 0 0.6px 1.8px rgba(0,0,0,0.10)",
      transform: "translateY(-1px)",
      borderColor: "#c7e0f4",
    },
  },
});

const cardHeader = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 12,
  marginBottom: 6,
});

const cardKindChip = (bg: string, color: string) =>
  mergeStyles({
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    background: bg,
    color,
    fontSize: 11,
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "0.3px",
    padding: "1px 6px",
    borderRadius: 2,
  });

const cardTitle = mergeStyles({
  fontSize: 15,
  fontWeight: 600,
  color: "#0078d4",
  textDecoration: "none",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

const cardSubtitle = mergeStyles({
  fontSize: 12,
  color: "#605e5c",
});

const snippetText = mergeStyles({
  fontSize: 13,
  color: "#323130",
  lineHeight: 1.5,
});

const metaRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 12,
  marginTop: 8,
  flexWrap: "wrap",
  fontSize: 12,
  color: "#605e5c",
});

const fileIconColors: Record<FileKind, { bg: string; color: string; icon: string; label: string }> = {
  word:       { bg: "#dbe6f4", color: "#185abd", icon: "WordDocument",     label: "Word" },
  excel:      { bg: "#d2efd9", color: "#107c41", icon: "ExcelDocument",    label: "Excel" },
  powerpoint: { bg: "#fce0d6", color: "#c43e1c", icon: "PowerPointDocument", label: "PowerPoint" },
  pdf:        { bg: "#fad5d5", color: "#b1242b", icon: "PDF",              label: "PDF" },
  image:      { bg: "#e6e0f1", color: "#5c2d91", icon: "FileImage",        label: "Image" },
  text:       { bg: "#f3f2f1", color: "#605e5c", icon: "TextDocument",     label: "Text" },
};

const fileIconBox = (kind: FileKind) => {
  const k = fileIconColors[kind];
  return mergeStyles({
    width: 32,
    height: 32,
    borderRadius: 4,
    background: k.bg,
    color: k.color,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 18,
    flexShrink: 0,
  });
};

const woIconBox = (priority: WorkOrderResult["priority"]) => {
  const bg = priority === "Critical" ? "#a4373a" : priority === "High" ? "#ea8c0c" : "#0078d4";
  return mergeStyles({
    width: 32,
    height: 32,
    borderRadius: 4,
    background: bg,
    color: "#ffffff",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 16,
    flexShrink: 0,
  });
};

const statusPill = (status: WorkOrderResult["status"]) => {
  const m: Record<WorkOrderResult["status"], { bg: string; color: string; dot: string }> = {
    "Open - Unscheduled": { bg: "#fff4ce", color: "#8a6116", dot: "#ffb900" },
    "Open - Scheduled":   { bg: "#deecf9", color: "#005a9e", dot: "#0078d4" },
    "Open - In progress": { bg: "#d2eaf2", color: "#0b6a8b", dot: "#038387" },
    "Closed - Posted":    { bg: "#dff6dd", color: "#0b6a0b", dot: "#107c10" },
  };
  return m[status];
};

const pillCls = (bg: string, color: string) =>
  mergeStyles({
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    padding: "1px 8px",
    borderRadius: 2,
    background: bg,
    color,
    fontSize: 12,
    fontWeight: 500,
  });

const personCard = mergeStyles(cardSurface, {
  padding: "12px 16px",
  display: "flex",
  alignItems: "center",
  gap: 16,
});

const siteIconBox = mergeStyles({
  width: 32,
  height: 32,
  borderRadius: 4,
  background: "#e7e1f3",
  color: "#5c2d91",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 18,
  flexShrink: 0,
});

/* ─────────────────────────────────────────────────────────────────────────
 * Kind chip
 * ──────────────────────────────────────────────────────────────────────── */
const kindChipColors: Record<ResultKind, { bg: string; color: string; label: string }> = {
  workorder: { bg: "#deecf9", color: "#005a9e", label: "Work order" },
  file:      { bg: "#f3f2f1", color: "#605e5c", label: "File" },
  person:    { bg: "#dff6dd", color: "#0b6a0b", label: "Person" },
  message:   { bg: "#e7e1f3", color: "#3b1d63", label: "Message" },
  site:      { bg: "#fde8c8", color: "#7d4a02", label: "Site" },
};

/* ─────────────────────────────────────────────────────────────────────────
 * Result cards
 * ──────────────────────────────────────────────────────────────────────── */
function WorkOrderCard({ r, query }: { r: WorkOrderResult; query: string }) {
  const s = statusPill(r.status);
  const c = kindChipColors.workorder;
  return (
    <article className={cardSurface}>
      <div className={cardHeader}>
        <span className={woIconBox(r.priority)}>
          <FontIcon iconName="WorkforceManagement" />
        </span>
        <Stack tokens={{ childrenGap: 2 }} grow styles={{ root: { minWidth: 0 } }}>
          <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 8 }}>
            <span className={cardKindChip(c.bg, c.color)}>{c.label}</span>
            <Text className={cardSubtitle}>{r.woId} · {r.customer}</Text>
          </Stack>
          <Text className={cardTitle}>{highlight(r.title, query)}</Text>
        </Stack>
        <span className={pillCls(s.bg, s.color)}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.dot }} />
          {r.status}
        </span>
      </div>
      <Text className={snippetText}>{highlight(r.snippet, query)}</Text>
      <div className={metaRow}>
        <span>Priority: <strong style={{ color: "#201f1e" }}>{r.priority}</strong></span>
        <span>·</span>
        <span>Updated {r.modifiedLabel}</span>
        <span>·</span>
        <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 6 }}>
          <Persona text={r.modifiedBy.name} imageInitials={r.modifiedBy.initials} size={PersonaSize.size24} hidePersonaDetails />
          <span>{r.modifiedBy.name}</span>
        </Stack>
      </div>
    </article>
  );
}

function FileCard({ r, query }: { r: FileResult; query: string }) {
  const k = fileIconColors[r.fileKind];
  const c = kindChipColors.file;
  return (
    <article className={cardSurface}>
      <div className={cardHeader}>
        <span className={fileIconBox(r.fileKind)}>
          <FontIcon iconName={k.icon} />
        </span>
        <Stack tokens={{ childrenGap: 2 }} grow styles={{ root: { minWidth: 0 } }}>
          <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 8 }}>
            <span className={cardKindChip(c.bg, c.color)}>{c.label} · {k.label}</span>
            <Text className={cardSubtitle}>{r.size}</Text>
          </Stack>
          <Text className={cardTitle}>{highlight(r.name, query)}</Text>
          <Text className={cardSubtitle}>
            <FontIcon iconName="FabricFolder" style={{ marginRight: 4, verticalAlign: "middle" }} />
            {r.path}
          </Text>
        </Stack>
      </div>
      <Text className={snippetText}>{highlight(r.snippet, query)}</Text>
      <div className={metaRow}>
        <span>Updated {r.modifiedLabel}</span>
        <span>·</span>
        <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 6 }}>
          <Persona text={r.modifiedBy.name} imageInitials={r.modifiedBy.initials} size={PersonaSize.size24} hidePersonaDetails />
          <span>{r.modifiedBy.name}</span>
        </Stack>
      </div>
    </article>
  );
}

function PersonCard({ r, query }: { r: PersonResult; query: string }) {
  return (
    <article className={personCard}>
      <Persona
        text={r.name}
        imageInitials={r.initials}
        size={PersonaSize.size56}
        presence={r.presence}
        hidePersonaDetails
      />
      <Stack tokens={{ childrenGap: 2 }} grow styles={{ root: { minWidth: 0 } }}>
        <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 8 }}>
          <span className={cardKindChip(kindChipColors.person.bg, kindChipColors.person.color)}>Person</span>
          <Text className={cardSubtitle}>{r.modifiedLabel}</Text>
        </Stack>
        <Text styles={{ root: { fontSize: 15, fontWeight: 600, color: "#0078d4" } }}>
          {highlight(r.name, query)}
        </Text>
        <Text styles={{ root: { fontSize: 13, color: "#323130" } }}>{r.title}</Text>
        <Text className={cardSubtitle}>{highlight(r.team, query)}</Text>
        <Stack horizontal tokens={{ childrenGap: 12 }} styles={{ root: { marginTop: 4 } }} wrap>
          <Text className={cardSubtitle}>
            <FontIcon iconName="Mail" style={{ marginRight: 4, verticalAlign: "middle" }} />
            {r.email}
          </Text>
          <Text className={cardSubtitle}>
            <FontIcon iconName="Phone" style={{ marginRight: 4, verticalAlign: "middle" }} />
            {r.phone}
          </Text>
        </Stack>
      </Stack>
      <Stack horizontal tokens={{ childrenGap: 4 }}>
        <IconButton iconProps={{ iconName: "Chat" }} ariaLabel="Message" title="Message" />
        <IconButton iconProps={{ iconName: "Phone" }} ariaLabel="Call" title="Call" />
      </Stack>
    </article>
  );
}

function MessageCard({ r, query }: { r: MessageResult; query: string }) {
  const c = kindChipColors.message;
  return (
    <article className={cardSurface}>
      <div className={cardHeader}>
        <Persona
          text={r.authorName}
          imageInitials={r.authorInitials}
          size={PersonaSize.size40}
          hidePersonaDetails
        />
        <Stack tokens={{ childrenGap: 2 }} grow styles={{ root: { minWidth: 0 } }}>
          <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 8 }}>
            <span className={cardKindChip(c.bg, c.color)}>{c.label}</span>
            <Text className={cardSubtitle}>in <strong style={{ color: "#201f1e" }}>{r.conversation}</strong></Text>
          </Stack>
          <Text className={cardTitle}>{r.authorName}</Text>
          <Text className={cardSubtitle}>{r.time}</Text>
        </Stack>
      </div>
      <Text className={snippetText}>{highlight(r.snippet, query)}</Text>
    </article>
  );
}

function SiteCard({ r, query }: { r: SiteResult; query: string }) {
  const c = kindChipColors.site;
  return (
    <article className={cardSurface}>
      <div className={cardHeader}>
        <span className={siteIconBox}>
          <FontIcon iconName={r.icon} />
        </span>
        <Stack tokens={{ childrenGap: 2 }} grow styles={{ root: { minWidth: 0 } }}>
          <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 8 }}>
            <span className={cardKindChip(c.bg, c.color)}>{c.label}</span>
            <Text className={cardSubtitle}>{r.url}</Text>
          </Stack>
          <Text className={cardTitle}>{highlight(r.title, query)}</Text>
        </Stack>
      </div>
      <Text className={snippetText}>{highlight(r.snippet, query)}</Text>
      <div className={metaRow}>
        <span>Updated {r.modifiedLabel}</span>
        <span>·</span>
        <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 6 }}>
          <Persona text={r.modifiedBy.name} imageInitials={r.modifiedBy.initials} size={PersonaSize.size24} hidePersonaDetails />
          <span>{r.modifiedBy.name}</span>
        </Stack>
      </div>
    </article>
  );
}

function ResultCard({ r, query }: { r: Result; query: string }) {
  switch (r.kind) {
    case "workorder": return <WorkOrderCard r={r} query={query} />;
    case "file":      return <FileCard r={r} query={query} />;
    case "person":    return <PersonCard r={r} query={query} />;
    case "message":   return <MessageCard r={r} query={query} />;
    case "site":      return <SiteCard r={r} query={query} />;
  }
}

/* ─────────────────────────────────────────────────────────────────────────
 * Page
 * ──────────────────────────────────────────────────────────────────────── */
export default function SearchPage() {
  const [query, setQuery] = useState(QUERY);
  const [tab, setTab] = useState<TabKey>("all");
  const [date, setDate] = useState<DateKey>("any");
  const [sources, setSources] = useState<Record<string, boolean>>({});
  const [people, setPeople] = useState<Record<string, boolean>>({});
  const [sort, setSort] = useState<string | number>("relevance");

  const filteredByTab = useMemo(() => {
    const def = tabsDef.find((t) => t.key === tab)!;
    return results.filter(def.matches);
  }, [tab]);

  const filtered = useMemo(() => {
    return filteredByTab.filter((r) => {
      if (!matchesDate(r, date)) return false;
      const anySource = Object.values(sources).some(Boolean);
      if (anySource && !sources[r.source]) return false;
      const anyPerson = Object.values(people).some(Boolean);
      if (anyPerson && !people[r.modifiedBy.name]) return false;
      return true;
    });
  }, [filteredByTab, date, sources, people]);

  const sorted = useMemo(() => {
    const arr = [...filtered];
    if (sort === "newest") arr.sort((a, b) => b.modifiedISO.localeCompare(a.modifiedISO));
    if (sort === "oldest") arr.sort((a, b) => a.modifiedISO.localeCompare(b.modifiedISO));
    return arr;
  }, [filtered, sort]);

  const tabCounts = useMemo(() => {
    const m: Record<TabKey, number> = { all: 0, workorder: 0, file: 0, person: 0, message: 0, site: 0 };
    results.forEach((r) => {
      m.all++;
      m[r.kind as TabKey]++;
    });
    return m;
  }, []);

  return (
    <AppShell appName="Dynamics 365" section="Field Service" activeNavKey="home">
      <header className={pageHeader}>
        <div className={pageTitleRow}>
          <Text className={titleCls}>Search</Text>
          <Text className={resultsCount}>
            {sorted.length} result{sorted.length === 1 ? "" : "s"} for{" "}
            <strong style={{ color: "#201f1e" }}>"{query}"</strong>
          </Text>
        </div>

        <div className={searchInputRow}>
          <SearchBox
            placeholder="Search work orders, files, people, messages"
            value={query}
            onChange={(_, v) => setQuery(v ?? "")}
            styles={{ root: { flex: 1, maxWidth: 560 } }}
          />
          <DefaultButton iconProps={{ iconName: "Filter" }} text="Filters" />
        </div>

        <div className={tabRow}>
          {tabsDef.map((t) => (
            <button
              key={t.key}
              type="button"
              className={tabBtn(tab === t.key)}
              onClick={() => setTab(t.key)}
            >
              <FontIcon iconName={t.icon} style={{ fontSize: 13 }} />
              {t.label}
              <span className={tabCount(tab === t.key)}>{tabCounts[t.key]}</span>
            </button>
          ))}
        </div>
      </header>

      <div className={twoPane}>
        <aside className={refiners} aria-label="Refine results">
          <div>
            <Text className={refinerSectionTitle}>Date modified</Text>
            <ChoiceGroup
              options={dateOptions}
              selectedKey={date}
              onChange={(_, o) => o && setDate(o.key as DateKey)}
            />
          </div>

          <div>
            <Text className={refinerSectionTitle}>Source</Text>
            <Stack tokens={{ childrenGap: 6 }}>
              {sourceOptions.map((s) => (
                <Checkbox
                  key={s}
                  label={s}
                  checked={!!sources[s]}
                  onChange={(_, v) => setSources((p) => ({ ...p, [s]: !!v }))}
                />
              ))}
            </Stack>
          </div>

          <div>
            <Text className={refinerSectionTitle}>Modified by</Text>
            <Stack tokens={{ childrenGap: 0 }}>
              {peopleOptions.map((p) => (
                <label key={p.name} className={peopleRow}>
                  <Checkbox
                    checked={!!people[p.name]}
                    onChange={(_, v) => setPeople((prev) => ({ ...prev, [p.name]: !!v }))}
                  />
                  <Persona
                    text={p.name}
                    imageInitials={p.initials}
                    size={PersonaSize.size24}
                    hidePersonaDetails
                  />
                  <Text styles={{ root: { fontSize: 13 } }}>{p.name}</Text>
                </label>
              ))}
            </Stack>
          </div>

          <DefaultButton
            iconProps={{ iconName: "ClearFilter" }}
            text="Clear refiners"
            onClick={() => {
              setDate("any");
              setSources({});
              setPeople({});
            }}
          />
        </aside>

        <div className={resultsCol}>
          <div className={resultsInner}>
            <div className={resultsToolbar}>
              <Text className={resultsCount}>
                {sorted.length} of {tabCounts[tab]} in{" "}
                <strong style={{ color: "#201f1e" }}>
                  {tabsDef.find((t) => t.key === tab)?.label}
                </strong>
              </Text>
              <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 8 }}>
                <Text styles={{ root: { fontSize: 12, color: "#605e5c" } }}>Sort by</Text>
                <Dropdown
                  options={sortOptions}
                  selectedKey={sort}
                  onChange={(_, o) => o && setSort(o.key)}
                  styles={{
                    root: { minWidth: 180 },
                    title: { height: 28, lineHeight: "26px", fontSize: 13 },
                    caretDownWrapper: { height: 28, lineHeight: "28px" },
                  }}
                />
              </Stack>
            </div>

            {/* Re-key on tab+filters so the list fades in-place when results swap */}
            <div
              key={`${tab}-${date}-${Object.keys(sources).filter(k => sources[k]).join(",")}-${Object.keys(people).filter(k => people[k]).join(",")}-${sort}`}
              className={AnimationClassNames.fadeIn100}
              style={{ display: "flex", flexDirection: "column", gap: 12 }}
            >
              {sorted.length === 0 ? (
                <div
                  style={{
                    background: "#ffffff",
                    border: "1px solid #edebe9",
                    borderRadius: 4,
                    padding: 32,
                    textAlign: "center",
                    color: "#a19f9d",
                  }}
                >
                  <FontIcon iconName="Search" style={{ fontSize: 28, marginBottom: 8 }} />
                  <Text block>No results match the current filters.</Text>
                </div>
              ) : (
                sorted.map((r) => <ResultCard key={r.id} r={r} query={query} />)
              )}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
