"use client";

import { useMemo, useState } from "react";
import {
  Stack,
  Text,
  Pivot,
  PivotItem,
  CommandBar,
  ICommandBarItemProps,
  SearchBox,
  Dropdown,
  IDropdownOption,
  IconButton,
  PrimaryButton,
  FontIcon,
  Persona,
  PersonaSize,
  Facepile,
  IFacepilePersona,
  AnimationClassNames,
  MotionDurations,
  MotionTimings,
  mergeStyles,
} from "@fluentui/react";
import { AppShell } from "../../_components/app-shell";

type ColumnKey =
  | "backlog"
  | "scheduled"
  | "in-progress"
  | "on-hold"
  | "completed"
  | "closed";

type Priority = "critical" | "high" | "normal" | "low";

interface CardData {
  id: string;
  title: string;
  customer: string;
  location: string;
  priority: Priority;
  tags: { label: string; color: string }[];
  due: string;
  dueWarning?: boolean;
  assignees: { initials: string; name: string; color: string }[];
  comments: number;
  attachments: number;
  checklist?: { done: number; total: number };
  column: ColumnKey;
}

const COLUMNS: {
  key: ColumnKey;
  label: string;
  accent: string;
  wip?: number;
  desc: string;
}[] = [
  { key: "backlog", label: "Backlog", accent: "#605e5c", desc: "Unscheduled requests" },
  { key: "scheduled", label: "Scheduled", accent: "#0078d4", desc: "Booked but not started" },
  {
    key: "in-progress",
    label: "In progress",
    accent: "#ca5010",
    wip: 3,
    desc: "Technician actively on-site",
  },
  { key: "on-hold", label: "On hold", accent: "#b97e00", desc: "Waiting on parts or customer" },
  { key: "completed", label: "Completed", accent: "#107c10", desc: "Ready for review" },
  { key: "closed", label: "Closed", accent: "#5c2d91", desc: "Invoiced & archived" },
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

const TAG_COLORS = {
  fire: "#d13438",
  hvac: "#0078d4",
  security: "#5c2d91",
  inspect: "#107c10",
  install: "#ca5010",
  parts: "#b97e00",
};

const CARDS: CardData[] = [
  {
    id: "WO-2034",
    title: "Replace fire alarm sensor — zone 3 lobby",
    customer: "Contoso HQ",
    location: "Seattle, WA",
    priority: "critical",
    tags: [
      { label: "Fire & safety", color: TAG_COLORS.fire },
      { label: "Replace", color: TAG_COLORS.parts },
    ],
    due: "Tomorrow",
    dueWarning: true,
    assignees: [],
    comments: 4,
    attachments: 2,
    column: "backlog",
  },
  {
    id: "WO-2098",
    title: "Quarterly HVAC maintenance — main plant",
    customer: "Fabrikam Plant 4",
    location: "Tacoma, WA",
    priority: "normal",
    tags: [
      { label: "HVAC", color: TAG_COLORS.hvac },
      { label: "Inspection", color: TAG_COLORS.inspect },
    ],
    due: "May 22",
    assignees: [],
    comments: 1,
    attachments: 0,
    column: "backlog",
  },
  {
    id: "WO-2102",
    title: "Network rack inspection — wiring closet",
    customer: "Northwind Branch",
    location: "Bellevue, WA",
    priority: "low",
    tags: [{ label: "Inspection", color: TAG_COLORS.inspect }],
    due: "May 28",
    assignees: [],
    comments: 0,
    attachments: 1,
    column: "backlog",
  },

  {
    id: "WO-1988",
    title: "Sprinkler head replacement — 2nd floor east wing",
    customer: "Adventure Works",
    location: "Redmond, WA",
    priority: "high",
    tags: [
      { label: "Fire & safety", color: TAG_COLORS.fire },
      { label: "Replace", color: TAG_COLORS.parts },
    ],
    due: "Today 14:00",
    dueWarning: true,
    assignees: [{ initials: "AL", name: "Annie Lindqvist", color: "#0078d4" }],
    comments: 2,
    attachments: 1,
    checklist: { done: 1, total: 4 },
    column: "scheduled",
  },
  {
    id: "WO-2011",
    title: "Camera firmware update — 12 sites",
    customer: "Tailspin Toys",
    location: "Multi-site",
    priority: "normal",
    tags: [{ label: "Security", color: TAG_COLORS.security }],
    due: "May 16",
    assignees: [{ initials: "MS", name: "Maor Sharett", color: "#5c2d91" }],
    comments: 6,
    attachments: 3,
    checklist: { done: 3, total: 12 },
    column: "scheduled",
  },
  {
    id: "WO-2050",
    title: "Annual smoke detector inspection — all floors",
    customer: "Contoso HQ",
    location: "Seattle, WA",
    priority: "normal",
    tags: [
      { label: "Fire & safety", color: TAG_COLORS.fire },
      { label: "Inspection", color: TAG_COLORS.inspect },
    ],
    due: "May 17 09:00",
    assignees: [{ initials: "TH", name: "Ted Harris", color: "#107c10" }],
    comments: 1,
    attachments: 0,
    column: "scheduled",
  },
  {
    id: "WO-2071",
    title: "Door access controller install — service entrance",
    customer: "Fourth Coffee",
    location: "Kirkland, WA",
    priority: "high",
    tags: [
      { label: "Security", color: TAG_COLORS.security },
      { label: "Install", color: TAG_COLORS.install },
    ],
    due: "May 18",
    assignees: [{ initials: "DA", name: "Daisy Adams", color: "#ca5010" }],
    comments: 3,
    attachments: 2,
    column: "scheduled",
  },

  {
    id: "WO-1976",
    title: "Boiler pump replacement — emergency call",
    customer: "Fabrikam Plant 2",
    location: "Tacoma, WA",
    priority: "critical",
    tags: [
      { label: "HVAC", color: TAG_COLORS.hvac },
      { label: "Replace", color: TAG_COLORS.parts },
    ],
    due: "Today 11:00",
    dueWarning: true,
    assignees: [
      { initials: "AL", name: "Annie Lindqvist", color: "#0078d4" },
      { initials: "BC", name: "Brian Cox", color: "#5c2d91" },
    ],
    comments: 12,
    attachments: 5,
    checklist: { done: 6, total: 10 },
    column: "in-progress",
  },
  {
    id: "WO-1984",
    title: "Emergency lighting test — quarterly",
    customer: "Contoso Tower",
    location: "Seattle, WA",
    priority: "high",
    tags: [{ label: "Fire & safety", color: TAG_COLORS.fire }],
    due: "Today 16:30",
    assignees: [{ initials: "MS", name: "Maor Sharett", color: "#5c2d91" }],
    comments: 2,
    attachments: 0,
    checklist: { done: 8, total: 14 },
    column: "in-progress",
  },
  {
    id: "WO-2003",
    title: "Fire panel reprogramming — new tenant configuration",
    customer: "Adventure Works",
    location: "Redmond, WA",
    priority: "critical",
    tags: [
      { label: "Fire & safety", color: TAG_COLORS.fire },
      { label: "Install", color: TAG_COLORS.install },
    ],
    due: "Today 18:00",
    dueWarning: true,
    assignees: [{ initials: "TH", name: "Ted Harris", color: "#107c10" }],
    comments: 8,
    attachments: 2,
    checklist: { done: 3, total: 6 },
    column: "in-progress",
  },

  {
    id: "WO-1942",
    title: "Generator service — waiting on Cummins part",
    customer: "Northwind",
    location: "Bellevue, WA",
    priority: "high",
    tags: [
      { label: "HVAC", color: TAG_COLORS.hvac },
      { label: "Parts hold", color: TAG_COLORS.parts },
    ],
    due: "On hold",
    assignees: [{ initials: "AL", name: "Annie Lindqvist", color: "#0078d4" }],
    comments: 5,
    attachments: 3,
    column: "on-hold",
  },
  {
    id: "WO-1955",
    title: "Cooling tower inspection — customer reschedule",
    customer: "Tailspin Toys",
    location: "Bellevue, WA",
    priority: "normal",
    tags: [
      { label: "HVAC", color: TAG_COLORS.hvac },
      { label: "Inspection", color: TAG_COLORS.inspect },
    ],
    due: "Reschedule",
    assignees: [{ initials: "DA", name: "Daisy Adams", color: "#ca5010" }],
    comments: 1,
    attachments: 0,
    column: "on-hold",
  },

  {
    id: "WO-1899",
    title: "Sprinkler manifold repair — basement",
    customer: "Contoso Tower",
    location: "Seattle, WA",
    priority: "high",
    tags: [{ label: "Fire & safety", color: TAG_COLORS.fire }],
    due: "May 13",
    assignees: [{ initials: "AL", name: "Annie Lindqvist", color: "#0078d4" }],
    comments: 4,
    attachments: 6,
    checklist: { done: 5, total: 5 },
    column: "completed",
  },
  {
    id: "WO-1912",
    title: "Annual fire panel certification",
    customer: "Fourth Coffee",
    location: "Kirkland, WA",
    priority: "normal",
    tags: [
      { label: "Fire & safety", color: TAG_COLORS.fire },
      { label: "Inspection", color: TAG_COLORS.inspect },
    ],
    due: "May 12",
    assignees: [{ initials: "MS", name: "Maor Sharett", color: "#5c2d91" }],
    comments: 2,
    attachments: 4,
    column: "completed",
  },
  {
    id: "WO-1923",
    title: "IoT sensor upgrade — chiller plant",
    customer: "Fabrikam",
    location: "Tacoma, WA",
    priority: "normal",
    tags: [
      { label: "HVAC", color: TAG_COLORS.hvac },
      { label: "Install", color: TAG_COLORS.install },
    ],
    due: "May 11",
    assignees: [{ initials: "TH", name: "Ted Harris", color: "#107c10" }],
    comments: 0,
    attachments: 2,
    column: "completed",
  },

  {
    id: "WO-1850",
    title: "HVAC commissioning — new tenant build-out",
    customer: "Adventure Works",
    location: "Redmond, WA",
    priority: "normal",
    tags: [
      { label: "HVAC", color: TAG_COLORS.hvac },
      { label: "Install", color: TAG_COLORS.install },
    ],
    due: "Apr 28",
    assignees: [{ initials: "DA", name: "Daisy Adams", color: "#ca5010" }],
    comments: 7,
    attachments: 8,
    column: "closed",
  },
  {
    id: "WO-1872",
    title: "Backup battery swap — 12 sites",
    customer: "Tailspin Toys",
    location: "Multi-site",
    priority: "low",
    tags: [
      { label: "Security", color: TAG_COLORS.security },
      { label: "Replace", color: TAG_COLORS.parts },
    ],
    due: "May 02",
    assignees: [{ initials: "MS", name: "Maor Sharett", color: "#5c2d91" }],
    comments: 1,
    attachments: 1,
    column: "closed",
  },
];

const TEAM: IFacepilePersona[] = [
  { personaName: "Annie Lindqvist", imageInitials: "AL" },
  { personaName: "Maor Sharett", imageInitials: "MS" },
  { personaName: "Ted Harris", imageInitials: "TH" },
  { personaName: "Daisy Adams", imageInitials: "DA" },
  { personaName: "Brian Cox", imageInitials: "BC" },
];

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
  marginBottom: 8,
  flexWrap: "wrap",
});

const titleLeft = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 10,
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

const board = mergeStyles({
  flex: 1,
  minHeight: 0,
  overflow: "auto",
  padding: "16px 24px 20px",
  display: "flex",
  gap: 14,
  alignItems: "stretch",
});

const column = mergeStyles({
  flex: "0 0 296px",
  width: 296,
  display: "flex",
  flexDirection: "column",
  background: "#f3f2f1",
  borderRadius: 6,
  minHeight: 0,
  maxHeight: "100%",
  border: "1px solid #edebe9",
  overflow: "hidden",
});

const columnBand = (color: string) =>
  mergeStyles({
    height: 3,
    background: color,
    flexShrink: 0,
  });

const columnHeader = mergeStyles({
  padding: "10px 12px 8px",
  display: "flex",
  flexDirection: "column",
  gap: 4,
  background: "transparent",
  flexShrink: 0,
});

const columnTitleRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 8,
});

const columnTitle = mergeStyles({
  fontSize: 13,
  fontWeight: 700,
  color: "#201f1e",
  textTransform: "uppercase",
  letterSpacing: "0.4px",
});

const countPill = mergeStyles({
  fontSize: 11,
  fontWeight: 600,
  color: "#605e5c",
  background: "#ffffff",
  border: "1px solid #edebe9",
  borderRadius: 999,
  padding: "1px 8px",
});

const wipPill = (overLimit: boolean) =>
  mergeStyles({
    marginLeft: "auto",
    fontSize: 10,
    fontWeight: 700,
    color: overLimit ? "#a4262c" : "#605e5c",
    background: overLimit ? "#fde7e9" : "transparent",
    border: `1px solid ${overLimit ? "#d13438" : "#edebe9"}`,
    borderRadius: 4,
    padding: "1px 6px",
    letterSpacing: "0.3px",
    textTransform: "uppercase",
  });

const columnHelper = mergeStyles({
  fontSize: 11,
  color: "#a19f9d",
});

const columnAddRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 6,
  padding: "6px 8px",
  borderRadius: 4,
  cursor: "pointer",
  fontSize: 12,
  color: "#605e5c",
  marginTop: 6,
  selectors: {
    ":hover": { background: "#ffffff", color: "#0078d4" },
  },
});

const columnBody = mergeStyles({
  flex: 1,
  minHeight: 0,
  overflow: "auto",
  padding: "4px 10px 10px",
  display: "flex",
  flexDirection: "column",
  gap: 8,
});

const columnFooter = mergeStyles({
  padding: "8px 10px 10px",
  borderTop: "1px solid transparent",
  flexShrink: 0,
});

const addCardBtn = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 8,
  padding: "8px 10px",
  background: "transparent",
  border: "1px dashed #c8c6c4",
  borderRadius: 4,
  fontSize: 12,
  fontWeight: 600,
  color: "#605e5c",
  cursor: "pointer",
  width: "100%",
  transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}, border-color ${MotionDurations.duration1} ${MotionTimings.standard}, color ${MotionDurations.duration1} ${MotionTimings.standard}`,
  selectors: {
    ":hover": {
      borderColor: "#0078d4",
      color: "#0078d4",
      background: "#ffffff",
    },
  },
});

const cardClass = (selected: boolean) =>
  mergeStyles({
    position: "relative",
    background: "#ffffff",
    border: selected ? "1px solid #0078d4" : "1px solid #edebe9",
    boxShadow: selected
      ? "0 0 0 1px #0078d4 inset, 0 2px 6px rgba(0, 120, 212, 0.18)"
      : "0 1.6px 3.6px rgba(0,0,0,0.05), 0 0.3px 0.9px rgba(0,0,0,0.04)",
    borderRadius: 6,
    padding: "10px 12px 10px 14px",
    cursor: "grab",
    overflow: "hidden",
    transition: `box-shadow ${MotionDurations.duration2} ${MotionTimings.standard}, transform ${MotionDurations.duration2} ${MotionTimings.standard}, border-color ${MotionDurations.duration2} ${MotionTimings.standard}`,
    selectors: {
      ":hover": {
        boxShadow: "0 4px 12px rgba(0,0,0,0.10), 0 1px 2px rgba(0,0,0,0.06)",
        transform: "translateY(-1px)",
        borderColor: "#c7e0f4",
      },
      ":active": { cursor: "grabbing" },
    },
  });

const priorityStripe = (color: string) =>
  mergeStyles({
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
    background: color,
  });

const cardTopRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 8,
  marginBottom: 6,
});

const cardId = mergeStyles({
  fontSize: 11,
  fontWeight: 600,
  color: "#605e5c",
  letterSpacing: "0.3px",
});

const priorityChip = (priority: Priority) =>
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

const cardTitle = mergeStyles({
  fontSize: 13,
  fontWeight: 600,
  color: "#201f1e",
  lineHeight: "18px",
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
  overflow: "hidden",
  marginBottom: 6,
});

const cardMetaLine = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 6,
  fontSize: 11,
  color: "#605e5c",
  marginBottom: 8,
});

const tagRow = mergeStyles({
  display: "flex",
  flexWrap: "wrap",
  gap: 4,
  marginBottom: 8,
});

const tag = (color: string) =>
  mergeStyles({
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    fontSize: 10,
    fontWeight: 600,
    color: color,
    background: `${color}1A`,
    borderRadius: 3,
    padding: "1px 6px",
    letterSpacing: "0.2px",
  });

const cardBottomRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 8,
  marginTop: 4,
});

const duePill = (warn: boolean | undefined) =>
  mergeStyles({
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    fontSize: 11,
    fontWeight: 600,
    color: warn ? "#a4262c" : "#605e5c",
    background: warn ? "#fde7e9" : "#f3f2f1",
    border: warn ? "1px solid #f1bbbe" : "1px solid #edebe9",
    borderRadius: 4,
    padding: "1px 7px",
  });

const bottomIcons = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 8,
  fontSize: 11,
  color: "#605e5c",
});

const iconChip = mergeStyles({
  display: "inline-flex",
  alignItems: "center",
  gap: 3,
});

const checklistBar = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 6,
  marginTop: 6,
  marginBottom: 6,
});

const progressTrack = mergeStyles({
  flex: 1,
  height: 4,
  background: "#edebe9",
  borderRadius: 2,
  overflow: "hidden",
});

const progressFill = (pct: number, color: string) =>
  mergeStyles({
    width: `${pct}%`,
    height: "100%",
    background: color,
    borderRadius: 2,
  });

const assigneeStack = mergeStyles({
  display: "flex",
  alignItems: "center",
});

const avatarBubble = (color: string, offset: boolean) =>
  mergeStyles({
    width: 22,
    height: 22,
    borderRadius: "50%",
    background: color,
    color: "#ffffff",
    fontSize: 10,
    fontWeight: 600,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "2px solid #ffffff",
    boxShadow: "0 0 0 1px #edebe9",
    marginLeft: offset ? -8 : 0,
  });

const unassignedDot = mergeStyles({
  width: 22,
  height: 22,
  borderRadius: "50%",
  background: "#f3f2f1",
  border: "1px dashed #c8c6c4",
  color: "#a19f9d",
  fontSize: 10,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

const teamWrap = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 4,
});

export default function KanbanLayoutPage() {
  const [groupBy, setGroupBy] = useState<string>("status");
  const [sortBy, setSortBy] = useState<string>("priority");
  const [activeFilters, setActiveFilters] = useState({
    me: false,
    priority: true,
    overdue: false,
  });
  const [selectedCard, setSelectedCard] = useState<string | null>("WO-1976");
  const [showWipLimits, setShowWipLimits] = useState(true);
  const [showSubtleColumns, setShowSubtleColumns] = useState(true);

  const groupedCards = useMemo(() => {
    const groups: Record<ColumnKey, CardData[]> = {
      backlog: [],
      scheduled: [],
      "in-progress": [],
      "on-hold": [],
      completed: [],
      closed: [],
    };
    CARDS.forEach((c) => groups[c.column].push(c));
    return groups;
  }, []);

  const cmdItems: ICommandBarItemProps[] = [
    {
      key: "new",
      text: "New work order",
      iconProps: { iconName: "Add" },
      buttonStyles: {
        root: { background: "transparent", color: "#0078d4" },
        icon: { color: "#0078d4" },
        label: { color: "#0078d4", fontWeight: 600 },
      },
    },
    { key: "refresh", text: "Refresh", iconProps: { iconName: "Refresh" } },
    { key: "filter", text: "Filter", iconProps: { iconName: "Filter" } },
    { key: "share", text: "Share board", iconProps: { iconName: "Share" } },
    { key: "export", text: "Export", iconProps: { iconName: "Download" } },
  ];

  const farItems: ICommandBarItemProps[] = [
    {
      key: "search",
      onRender: () => (
        <SearchBox
          placeholder="Search the board"
          underlined
          styles={{ root: { width: 220, marginRight: 8, alignSelf: "center" } }}
        />
      ),
    },
  ];

  const groupOptions: IDropdownOption[] = [
    { key: "status", text: "Group by: Status" },
    { key: "priority", text: "Group by: Priority" },
    { key: "assignee", text: "Group by: Assignee" },
    { key: "customer", text: "Group by: Customer" },
  ];

  const sortOptions: IDropdownOption[] = [
    { key: "priority", text: "Sort: Priority" },
    { key: "due", text: "Sort: Due date" },
    { key: "updated", text: "Sort: Recently updated" },
    { key: "id", text: "Sort: Work order ID" },
  ];

  const totalCards = CARDS.length;

  return (
    <AppShell appName="Dynamics 365" section="Field Service" activeNavKey="work-orders">
      <div className={pageWrap}>
        <div className={pageHeader}>
          <div className={titleRow}>
            <div className={titleLeft}>
              <FontIcon
                iconName="ViewListGroup"
                style={{ fontSize: 18, color: "#0078d4" }}
              />
              <Text
                variant="xxLarge"
                styles={{ root: { fontWeight: 600, color: "#201f1e" } }}
              >
                Work orders
              </Text>
              <Text
                styles={{ root: { fontSize: 13, color: "#a19f9d" } }}
              >
                ({totalCards})
              </Text>
            </div>
            <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 8 }}>
              <div className={teamWrap}>
                <Facepile
                  personas={TEAM}
                  maxDisplayablePersonas={5}
                  personaSize={PersonaSize.size24}
                  styles={{ root: { display: "flex" } }}
                />
                <Text styles={{ root: { fontSize: 12, color: "#605e5c", marginLeft: 4 } }}>
                  5 members
                </Text>
              </div>
              <span style={{ width: 1, height: 22, background: "#edebe9" }} />
              <DefaultPrimary />
            </Stack>
          </div>
          <div className={pivotWrap}>
            <Pivot defaultSelectedKey="board" styles={{ root: { marginLeft: -8 } }}>
              <PivotItem
                headerText="Board"
                itemKey="board"
                itemIcon="ViewListGroup"
              />
              <PivotItem
                headerText="List"
                itemKey="list"
                itemIcon="GroupedList"
              />
              <PivotItem
                headerText="Schedule"
                itemKey="schedule"
                itemIcon="Calendar"
              />
              <PivotItem
                headerText="Charts"
                itemKey="charts"
                itemIcon="BIDashboard"
              />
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
          <Dropdown
            options={groupOptions}
            selectedKey={groupBy}
            onChange={(_, opt) => opt && setGroupBy(opt.key as string)}
            styles={{
              root: { minWidth: 200 },
              title: { borderColor: "transparent", fontWeight: 600, fontSize: 13 },
              caretDown: { color: "#0078d4" },
            }}
          />
          <Dropdown
            options={sortOptions}
            selectedKey={sortBy}
            onChange={(_, opt) => opt && setSortBy(opt.key as string)}
            styles={{
              root: { minWidth: 200 },
              title: { borderColor: "transparent", fontWeight: 600, fontSize: 13 },
              caretDown: { color: "#0078d4" },
            }}
          />
          <span style={{ width: 1, height: 20, background: "#edebe9" }} />
          <span
            className={filterChip(activeFilters.me)}
            onClick={() =>
              setActiveFilters((f) => ({ ...f, me: !f.me }))
            }
          >
            <FontIcon iconName="ContactCard" style={{ fontSize: 10 }} />
            Assigned to me
          </span>
          <span
            className={filterChip(activeFilters.priority)}
            onClick={() =>
              setActiveFilters((f) => ({ ...f, priority: !f.priority }))
            }
          >
            <FontIcon iconName="Important" style={{ fontSize: 10 }} />
            High & critical
          </span>
          <span
            className={filterChip(activeFilters.overdue)}
            onClick={() =>
              setActiveFilters((f) => ({ ...f, overdue: !f.overdue }))
            }
          >
            <FontIcon iconName="Warning" style={{ fontSize: 10 }} />
            Overdue
          </span>
          <span style={{ flex: 1 }} />
          <span
            className={filterChip(showWipLimits)}
            onClick={() => setShowWipLimits((s) => !s)}
          >
            <FontIcon iconName="NumberSymbol" style={{ fontSize: 10 }} />
            WIP limits
          </span>
          <IconButton
            iconProps={{ iconName: showSubtleColumns ? "FullScreen" : "BackToWindow" }}
            title="Toggle column spacing"
            onClick={() => setShowSubtleColumns((s) => !s)}
            styles={{ root: { height: 28 } }}
          />
          <IconButton
            iconProps={{ iconName: "Settings" }}
            title="Board settings"
            styles={{ root: { height: 28 } }}
          />
        </div>

        <div className={board}>
          {COLUMNS.map((col) => {
            const cards = groupedCards[col.key];
            const overWip = !!col.wip && cards.length > col.wip;
            return (
              <div key={col.key} className={column}>
                <div className={columnBand(col.accent)} />
                <div className={columnHeader}>
                  <div className={columnTitleRow}>
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: col.accent,
                        flexShrink: 0,
                      }}
                    />
                    <span className={columnTitle}>{col.label}</span>
                    <span className={countPill}>{cards.length}</span>
                    {showWipLimits && col.wip && (
                      <span className={wipPill(overWip)}>
                        WIP {cards.length}/{col.wip}
                      </span>
                    )}
                    {!col.wip && <span style={{ flex: 1 }} />}
                    <IconButton
                      iconProps={{ iconName: "Add" }}
                      title="Add card"
                      styles={{
                        root: { height: 24, width: 24 },
                        icon: { fontSize: 12, color: "#605e5c" },
                      }}
                    />
                    <IconButton
                      iconProps={{ iconName: "More" }}
                      title="Column options"
                      styles={{
                        root: { height: 24, width: 24 },
                        icon: { fontSize: 14, color: "#605e5c" },
                      }}
                    />
                  </div>
                  <div className={columnHelper}>{col.desc}</div>
                </div>

                <div className={columnBody}>
                  {cards.map((c) => (
                    <BoardCard
                      key={c.id}
                      card={c}
                      selected={selectedCard === c.id}
                      onClick={() => setSelectedCard(c.id)}
                    />
                  ))}
                  {cards.length === 0 && (
                    <div
                      className={mergeStyles({
                        padding: "24px 12px",
                        textAlign: "center",
                        fontSize: 12,
                        color: "#a19f9d",
                        border: "1px dashed #d2d0ce",
                        borderRadius: 6,
                        background: "rgba(255,255,255,0.5)",
                      })}
                    >
                      Drag a card here
                    </div>
                  )}
                </div>

                <div className={columnFooter}>
                  <button className={addCardBtn} type="button">
                    <FontIcon iconName="Add" style={{ fontSize: 11 }} />
                    Add a work order
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}

function DefaultPrimary() {
  return (
    <PrimaryButton
      iconProps={{ iconName: "Add" }}
      text="New work order"
      styles={{ root: { height: 32 } }}
    />
  );
}

function BoardCard({
  card,
  selected,
  onClick,
}: {
  card: CardData;
  selected: boolean;
  onClick: () => void;
}) {
  const checklistPct = card.checklist
    ? Math.round((card.checklist.done / card.checklist.total) * 100)
    : 0;

  return (
    <div
      className={`${cardClass(selected)} ${AnimationClassNames.fadeIn100}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
    >
      <div className={priorityStripe(PRIORITY_COLOR[card.priority])} />

      <div className={cardTopRow}>
        <span className={cardId}>{card.id}</span>
        <span className={priorityChip(card.priority)}>
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: PRIORITY_COLOR[card.priority],
            }}
          />
          {PRIORITY_LABEL[card.priority]}
        </span>
      </div>

      <div className={cardTitle}>{card.title}</div>

      <div className={cardMetaLine}>
        <FontIcon iconName="CityNext" style={{ fontSize: 11 }} />
        <span style={{ fontWeight: 600, color: "#323130" }}>{card.customer}</span>
        <span style={{ color: "#a19f9d" }}>•</span>
        <span>{card.location}</span>
      </div>

      {card.tags.length > 0 && (
        <div className={tagRow}>
          {card.tags.map((t) => (
            <span key={t.label} className={tag(t.color)}>
              {t.label}
            </span>
          ))}
        </div>
      )}

      {card.checklist && (
        <div className={checklistBar}>
          <FontIcon iconName="CheckList" style={{ fontSize: 12, color: "#605e5c" }} />
          <div className={progressTrack}>
            <div
              className={progressFill(
                checklistPct,
                checklistPct === 100 ? "#107c10" : PRIORITY_COLOR[card.priority],
              )}
            />
          </div>
          <span style={{ fontSize: 11, color: "#605e5c", fontWeight: 600 }}>
            {card.checklist.done}/{card.checklist.total}
          </span>
        </div>
      )}

      <div className={cardBottomRow}>
        <span className={duePill(card.dueWarning)}>
          <FontIcon iconName={card.dueWarning ? "Warning" : "Calendar"} style={{ fontSize: 10 }} />
          {card.due}
        </span>
        <div className={bottomIcons}>
          {card.comments > 0 && (
            <span className={iconChip} title={`${card.comments} comments`}>
              <FontIcon iconName="Comment" style={{ fontSize: 12 }} />
              {card.comments}
            </span>
          )}
          {card.attachments > 0 && (
            <span className={iconChip} title={`${card.attachments} attachments`}>
              <FontIcon iconName="Attach" style={{ fontSize: 12 }} />
              {card.attachments}
            </span>
          )}
          <div className={assigneeStack}>
            {card.assignees.length === 0 ? (
              <span className={unassignedDot} title="Unassigned">
                <FontIcon iconName="Contact" />
              </span>
            ) : (
              card.assignees.map((a, i) => (
                <span
                  key={a.initials + i}
                  className={avatarBubble(a.color, i > 0)}
                  title={a.name}
                >
                  {a.initials}
                </span>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
