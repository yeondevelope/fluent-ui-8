"use client";

import { useMemo, useState } from "react";
import {
  Stack,
  Text,
  Persona,
  PersonaSize,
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
 * Data
 * ──────────────────────────────────────────────────────────────────────── */
type Category = "mention" | "approval" | "system" | "workorder" | "chat" | "reaction" | "schedule";
type GroupKey = "today" | "yesterday" | "this-week" | "earlier";

const groupOrder: { key: GroupKey; label: string }[] = [
  { key: "today", label: "Today" },
  { key: "yesterday", label: "Yesterday" },
  { key: "this-week", label: "This week" },
  { key: "earlier", label: "Earlier" },
];

type Notification = {
  id: string;
  group: GroupKey;
  time: string;
  category: Category;
  /** Person who triggered it (null for system) */
  actor?: { name: string; initials: string };
  /** Rich subject — supports a {strong} segment for bolded text */
  subject: React.ReactNode;
  preview?: string;
  unread?: boolean;
  /** Optional CTA in the row */
  cta?: { label: string; primary?: boolean };
};

const notifications: Notification[] = [
  {
    id: "n1", group: "today", time: "9:42 AM", category: "mention", unread: true,
    actor: { name: "Maor Sharett", initials: "MS" },
    subject: (
      <>
        <strong>Maor Sharett</strong> mentioned you on <strong>WO-1051</strong>
      </>
    ),
    preview: "@Annie can you slot this between 11:30 and 12:30 today? Customer is flexible until 2.",
  },
  {
    id: "n2", group: "today", time: "9:30 AM", category: "system", unread: true,
    subject: (
      <>
        <strong>SLA at risk</strong> on WO-1044
      </>
    ),
    preview: "Promise time in 15 minutes — Fire panel escalation at Litware, 500 Westlake Ave.",
    cta: { label: "Open", primary: true },
  },
  {
    id: "n3", group: "today", time: "9:15 AM", category: "chat", unread: true,
    actor: { name: "Brian Cox", initials: "BC" },
    subject: (
      <>
        <strong>Brian Cox</strong> replied in <strong>Contoso · Customer chat</strong>
      </>
    ),
    preview: "Thanks, see you at 1:30 👍",
  },
  {
    id: "n4", group: "today", time: "8:35 AM", category: "approval", unread: true,
    actor: { name: "Ted Randall", initials: "TR" },
    subject: (
      <>
        Approval requested: <strong>PTO · Aug 12 – 15</strong> from Ted Randall
      </>
    ),
    preview: "Reason: family trip · Backup: Daisy Phillips",
    cta: { label: "Review", primary: true },
  },
  {
    id: "n5", group: "today", time: "8:30 AM", category: "schedule",
    subject: (
      <>
        <strong>Daily huddle</strong> starts in 30 minutes
      </>
    ),
    preview: "Microsoft Teams · 6 attendees · 9:00 – 9:30 AM",
  },

  {
    id: "n6", group: "yesterday", time: "4:20 PM", category: "reaction",
    actor: { name: "Daisy Phillips", initials: "DP" },
    subject: (
      <>
        <strong>Daisy Phillips</strong> reacted 👍 to your message
      </>
    ),
    preview: "\"Heads up — Friday route now starts at Bellevue.\"",
  },
  {
    id: "n7", group: "yesterday", time: "3:14 PM", category: "mention",
    actor: { name: "Ted Randall", initials: "TR" },
    subject: (
      <>
        <strong>Ted Randall</strong> mentioned you on <strong>WO-1044</strong>
      </>
    ),
    preview: "@Annie panel showing trouble on zone 4 again — same as last week?",
  },
  {
    id: "n8", group: "yesterday", time: "2:55 PM", category: "workorder",
    subject: (
      <>
        <strong>WO-1031</strong> marked as complete · CSAT 5/5
      </>
    ),
    preview: "Cooling tower clean at Northwind — Maor Sharett · 30 min ago",
  },
  {
    id: "n9", group: "yesterday", time: "10:18 AM", category: "system",
    subject: <>New training assigned: <strong>Refrigerant Module 5</strong></>,
    preview: "Due by Jun 12 · 45 minutes · Microsoft Learn",
    cta: { label: "Start" },
  },

  {
    id: "n10", group: "this-week", time: "Tue 8:00 AM", category: "system",
    subject: <>Scheduled maintenance window <strong>Sunday 2–4 AM PT</strong></>,
    preview: "Field Service may be intermittently unavailable for up to 20 minutes during this window.",
  },
  {
    id: "n11", group: "this-week", time: "Tue 7:42 AM", category: "system",
    subject: <>Monthly KPI report available — <strong>May 2026</strong></>,
    preview: "On-time arrival: 96% (+2pp). Avg CSAT: 4.8.",
    cta: { label: "View report" },
  },
  {
    id: "n12", group: "this-week", time: "Mon 11:32 AM", category: "workorder",
    actor: { name: "Maor Sharett", initials: "MS" },
    subject: (
      <>
        <strong>Maor Sharett</strong> created <strong>WO-1045</strong> and assigned it to you
      </>
    ),
    preview: "Compressor install at Fabrikam · Scheduled 5/16, 9:00 AM",
  },

  {
    id: "n13", group: "earlier", time: "May 7", category: "system",
    subject: <>System update: <strong>Dynamics 365 v10.42.1206</strong> released</>,
    preview: "Highlights: new schedule board filters, modern form refresh, IoT signal threshold tuning.",
  },
  {
    id: "n14", group: "earlier", time: "May 2", category: "system",
    subject: <>Your <strong>HVAC Excellence — Master Specialist</strong> certification was renewed</>,
    preview: "Expires Dec 2027. Certificate added to your profile.",
  },
];

/* ─────────────────────────────────────────────────────────────────────────
 * Category styling
 * ──────────────────────────────────────────────────────────────────────── */
const categoryMeta: Record<Category, { icon: string; bg: string; color: string; label: string }> = {
  mention:   { icon: "Megaphone",       bg: "linear-gradient(135deg, #0078d4, #5c2d91)", color: "#ffffff", label: "@ mention" },
  approval:  { icon: "DocumentApproval",bg: "linear-gradient(135deg, #ea8c0c, #b1242b)", color: "#ffffff", label: "Approval" },
  system:    { icon: "Megaphone",       bg: "linear-gradient(135deg, #605e5c, #323130)", color: "#ffffff", label: "System" },
  workorder: { icon: "WorkforceManagement", bg: "linear-gradient(135deg, #0078d4, #038387)", color: "#ffffff", label: "Work order" },
  chat:      { icon: "Chat",            bg: "linear-gradient(135deg, #5c2d91, #b146c2)", color: "#ffffff", label: "Chat" },
  reaction:  { icon: "Like",            bg: "linear-gradient(135deg, #107c10, #038387)", color: "#ffffff", label: "Reaction" },
  schedule:  { icon: "Calendar",        bg: "linear-gradient(135deg, #5c2d91, #0078d4)", color: "#ffffff", label: "Schedule" },
};

const categoryChipColor: Record<Category, { bg: string; color: string }> = {
  mention:   { bg: "#deecf9", color: "#005a9e" },
  approval:  { bg: "#fde8c8", color: "#7d4a02" },
  system:    { bg: "#f3f2f1", color: "#605e5c" },
  workorder: { bg: "#d2eaf2", color: "#0b6a8b" },
  chat:      { bg: "#e7e1f3", color: "#3b1d63" },
  reaction:  { bg: "#dff6dd", color: "#0b6a0b" },
  schedule:  { bg: "#e7e1f3", color: "#3b1d63" },
};

/* ─────────────────────────────────────────────────────────────────────────
 * Styles
 * ──────────────────────────────────────────────────────────────────────── */
const pageHeader = mergeStyles({
  background: "#ffffff",
  borderBottom: "1px solid #edebe9",
  padding: "12px 24px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 16,
  flexShrink: 0,
});

const pageTitleCls = mergeStyles({
  fontSize: 20,
  fontWeight: 600,
  color: "#201f1e",
});

const filterBar = mergeStyles({
  background: "#ffffff",
  borderBottom: "1px solid #edebe9",
  padding: "8px 24px",
  display: "flex",
  alignItems: "center",
  gap: 8,
  flexWrap: "wrap",
  flexShrink: 0,
});

const chipBtn = (active: boolean) =>
  mergeStyles({
    padding: "4px 12px",
    borderRadius: 14,
    fontSize: 12,
    fontWeight: 500,
    border: active ? "1px solid #0078d4" : "1px solid #d2d0ce",
    background: active ? "#deecf9" : "transparent",
    color: active ? "#005a9e" : "#605e5c",
    cursor: "pointer",
    transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}, color ${MotionDurations.duration1} ${MotionTimings.standard}, border-color ${MotionDurations.duration1} ${MotionTimings.standard}`,
    fontFamily: "inherit",
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    selectors: {
      ":hover": { background: active ? "#deecf9" : "#f3f2f1" },
      ":focus-visible": { outline: "2px solid #0078d4", outlineOffset: "2px" },
    },
  });

const chipCount = (active: boolean) =>
  mergeStyles({
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    padding: "0 6px",
    background: active ? "#0078d4" : "#605e5c",
    color: "#ffffff",
    fontSize: 11,
    fontWeight: 600,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
  });

const scrollArea = mergeStyles({
  flex: 1,
  minHeight: 0,
  overflow: "auto",
  background: "#faf9f8",
});

const innerWrap = mergeStyles({
  maxWidth: 880,
  margin: "0 auto",
  padding: "20px 24px 32px",
  display: "flex",
  flexDirection: "column",
  gap: 16,
});

const summaryRow = mergeStyles({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
  gap: 12,
});

const summaryCard = mergeStyles({
  background: "#ffffff",
  border: "1px solid #edebe9",
  borderRadius: 4,
  padding: "12px 16px",
  display: "flex",
  flexDirection: "column",
  gap: 2,
  boxShadow: "0 1.6px 3.6px rgba(0,0,0,0.05), 0 0.3px 0.9px rgba(0,0,0,0.04)",
});

const summaryLabel = mergeStyles({ fontSize: 12, color: "#605e5c" });
const summaryValue = mergeStyles({ fontSize: 24, fontWeight: 600, color: "#201f1e", lineHeight: 1.1 });

const sectionWrap = mergeStyles({
  display: "flex",
  flexDirection: "column",
});

const sectionHeader = mergeStyles({
  position: "sticky",
  top: 0,
  zIndex: 2,
  background: "#faf9f8",
  padding: "6px 0",
  fontSize: 11,
  fontWeight: 600,
  color: "#605e5c",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  borderBottom: "1px solid #edebe9",
  marginBottom: 4,
});

const sectionCard = mergeStyles({
  background: "#ffffff",
  border: "1px solid #edebe9",
  borderRadius: 4,
  overflow: "hidden",
  boxShadow: "0 1.6px 3.6px rgba(0,0,0,0.05), 0 0.3px 0.9px rgba(0,0,0,0.04)",
});

const row = (unread: boolean) =>
  mergeStyles({
    display: "flex",
    alignItems: "flex-start",
    gap: 12,
    padding: "12px 16px",
    borderTop: "1px solid #f3f2f1",
    background: unread ? "#fbfaff" : "#ffffff",
    cursor: "pointer",
    position: "relative",
    transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}`,
    selectors: {
      ":hover": { background: unread ? "#f3f0fa" : "#faf9f8" },
      ":hover .row-actions": { opacity: 1, pointerEvents: "auto" },
      "&:first-of-type": { borderTop: "none" },
    },
  });

const unreadDot = mergeStyles({
  position: "absolute",
  left: 6,
  top: 22,
  width: 6,
  height: 6,
  borderRadius: "50%",
  background: "#0078d4",
});

const categoryAvatar = (category: Category) => {
  const c = categoryMeta[category];
  return mergeStyles({
    width: 40,
    height: 40,
    borderRadius: 4,
    background: c.bg,
    color: c.color,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 18,
    flexShrink: 0,
  });
};

const personaWithBadge = mergeStyles({
  position: "relative",
  width: 40,
  height: 40,
  flexShrink: 0,
});

const personaBadge = (category: Category) => {
  const c = categoryMeta[category];
  return mergeStyles({
    position: "absolute",
    right: -4,
    bottom: -4,
    width: 18,
    height: 18,
    borderRadius: "50%",
    background: c.bg,
    color: c.color,
    border: "2px solid #ffffff",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 9,
  });
};

const rowBody = mergeStyles({
  flex: 1,
  minWidth: 0,
  display: "flex",
  flexDirection: "column",
  gap: 4,
});

const rowTopLine = mergeStyles({
  display: "flex",
  alignItems: "baseline",
  gap: 8,
  flexWrap: "wrap",
});

const subjectText = (unread: boolean) =>
  mergeStyles({
    fontSize: 14,
    color: "#201f1e",
    fontWeight: unread ? 500 : 400,
    selectors: {
      strong: { fontWeight: 600 },
    },
  });

const previewText = mergeStyles({
  fontSize: 13,
  color: "#605e5c",
  overflow: "hidden",
  textOverflow: "ellipsis",
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
});

const rowTime = mergeStyles({
  fontSize: 12,
  color: "#605e5c",
  flexShrink: 0,
  marginLeft: "auto",
});

const categoryChip = (category: Category) => {
  const c = categoryChipColor[category];
  return mergeStyles({
    background: c.bg,
    color: c.color,
    fontSize: 11,
    fontWeight: 500,
    borderRadius: 2,
    padding: "1px 6px",
    whiteSpace: "nowrap",
  });
};

const rowActions = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 4,
  flexShrink: 0,
  opacity: 0,
  pointerEvents: "none",
  transition: `opacity ${MotionDurations.duration1} ${MotionTimings.standard}`,
});

const ctaWrap = mergeStyles({
  marginTop: 4,
  display: "flex",
  gap: 8,
  flexWrap: "wrap",
});

const emptyState = mergeStyles({
  background: "#ffffff",
  border: "1px solid #edebe9",
  borderRadius: 4,
  padding: 32,
  textAlign: "center",
  color: "#a19f9d",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 8,
});

/* ─────────────────────────────────────────────────────────────────────────
 * Filter config
 * ──────────────────────────────────────────────────────────────────────── */
type FilterKey = "all" | "unread" | "mentions" | "approvals" | "system" | "workorder";

const filterDefs: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "unread", label: "Unread" },
  { key: "mentions", label: "@ Mentions" },
  { key: "approvals", label: "Approvals" },
  { key: "workorder", label: "Work orders" },
  { key: "system", label: "System" },
];

function matches(n: Notification, f: FilterKey): boolean {
  switch (f) {
    case "all": return true;
    case "unread": return !!n.unread;
    case "mentions": return n.category === "mention";
    case "approvals": return n.category === "approval";
    case "system": return n.category === "system" || n.category === "schedule";
    case "workorder": return n.category === "workorder";
  }
}

/* ─────────────────────────────────────────────────────────────────────────
 * Page
 * ──────────────────────────────────────────────────────────────────────── */
export default function NotificationsPage() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [items, setItems] = useState<Notification[]>(notifications);

  const filtered = useMemo(() => items.filter((n) => matches(n, filter)), [items, filter]);

  const counts = useMemo(() => {
    return filterDefs.reduce((acc, f) => {
      acc[f.key] = items.filter((n) => matches(n, f.key) && (f.key === "all" ? true : n.unread || f.key !== "unread")).length;
      // For filters that aren't "unread"/"all", use total count of matching items
      if (f.key !== "all" && f.key !== "unread") acc[f.key] = items.filter((n) => matches(n, f.key)).length;
      if (f.key === "unread") acc[f.key] = items.filter((n) => n.unread).length;
      if (f.key === "all") acc[f.key] = items.length;
      return acc;
    }, {} as Record<FilterKey, number>);
  }, [items]);

  const grouped = useMemo(() => {
    const m: Record<GroupKey, Notification[]> = {
      today: [], yesterday: [], "this-week": [], earlier: [],
    };
    filtered.forEach((n) => m[n.group].push(n));
    return m;
  }, [filtered]);

  const unreadCount = items.filter((n) => n.unread).length;
  const mentionCount = items.filter((n) => n.unread && n.category === "mention").length;
  const approvalCount = items.filter((n) => n.unread && n.category === "approval").length;
  const thisWeekCount = items.filter((n) => n.group !== "earlier").length;

  const summary = [
    { label: "Unread", value: unreadCount },
    { label: "@ Mentions (unread)", value: mentionCount },
    { label: "Approvals (open)", value: approvalCount },
    { label: "This week", value: thisWeekCount },
  ];

  const markAllRead = () =>
    setItems((prev) => prev.map((n) => ({ ...n, unread: false })));

  const markOneRead = (id: string) =>
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)));

  return (
    <AppShell appName="Dynamics 365" section="Field Service" activeNavKey="home">
      <header className={pageHeader}>
        <Stack tokens={{ childrenGap: 2 }}>
          <Text className={pageTitleCls}>Notifications</Text>
          <Text styles={{ root: { fontSize: 12, color: "#605e5c" } }}>
            {unreadCount} unread · {items.length} total
          </Text>
        </Stack>
        <Stack horizontal tokens={{ childrenGap: 8 }}>
          <DefaultButton
            iconProps={{ iconName: "ReadingMode" }}
            text="Mark all as read"
            onClick={markAllRead}
            disabled={unreadCount === 0}
          />
          <DefaultButton iconProps={{ iconName: "Settings" }} text="Settings" />
        </Stack>
      </header>

      <div className={filterBar}>
        {filterDefs.map((f) => (
          <button
            key={f.key}
            type="button"
            className={chipBtn(filter === f.key)}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
            <span className={chipCount(filter === f.key)}>{counts[f.key]}</span>
          </button>
        ))}
      </div>

      <div className={scrollArea}>
        <div className={innerWrap}>
          {/* Summary tile row */}
          <div className={summaryRow}>
            {summary.map((s) => (
              <div key={s.label} className={summaryCard}>
                <Text className={summaryLabel}>{s.label}</Text>
                <Text className={summaryValue}>{s.value}</Text>
              </div>
            ))}
          </div>

          {/* Grouped list — re-keyed on filter so in-place swap fades */}
          <div key={`filter-${filter}`} className={AnimationClassNames.fadeIn100}>
            {filtered.length === 0 ? (
              <div className={emptyState}>
                <FontIcon iconName="Ringer" style={{ fontSize: 28 }} />
                <Text styles={{ root: { fontSize: 13 } }}>
                  No notifications match this filter.
                </Text>
              </div>
            ) : (
              groupOrder.map((g) => {
                const list = grouped[g.key];
                if (list.length === 0) return null;
                return (
                  <div key={g.key} className={sectionWrap} style={{ marginBottom: 12 }}>
                    <div className={sectionHeader}>{g.label}</div>
                    <div className={sectionCard}>
                      {list.map((n) => {
                        const meta = categoryMeta[n.category];
                        return (
                          <div
                            key={n.id}
                            className={row(!!n.unread)}
                            role="button"
                            tabIndex={0}
                            onClick={() => markOneRead(n.id)}
                          >
                            {n.unread ? <span className={unreadDot} aria-label="Unread" /> : null}

                            {n.actor ? (
                              <div className={personaWithBadge}>
                                <Persona
                                  text={n.actor.name}
                                  imageInitials={n.actor.initials}
                                  size={PersonaSize.size40}
                                  hidePersonaDetails
                                />
                                <span className={personaBadge(n.category)}>
                                  <FontIcon iconName={meta.icon} />
                                </span>
                              </div>
                            ) : (
                              <span className={categoryAvatar(n.category)} aria-label={meta.label}>
                                <FontIcon iconName={meta.icon} />
                              </span>
                            )}

                            <div className={rowBody}>
                              <div className={rowTopLine}>
                                <Text className={subjectText(!!n.unread)}>{n.subject}</Text>
                                <span className={categoryChip(n.category)}>{meta.label}</span>
                                <Text className={rowTime}>{n.time}</Text>
                              </div>
                              {n.preview ? (
                                <Text className={previewText}>{n.preview}</Text>
                              ) : null}
                              {n.cta ? (
                                <div className={ctaWrap}>
                                  {n.cta.primary ? (
                                    <PrimaryButton
                                      text={n.cta.label}
                                      styles={{ root: { height: 28, fontSize: 13 } }}
                                    />
                                  ) : (
                                    <DefaultButton
                                      text={n.cta.label}
                                      styles={{ root: { height: 28, fontSize: 13 } }}
                                    />
                                  )}
                                </div>
                              ) : null}
                            </div>

                            <div className={`${rowActions} row-actions`}>
                              {n.unread ? (
                                <IconButton
                                  iconProps={{ iconName: "ReadingMode" }}
                                  ariaLabel="Mark as read"
                                  title="Mark as read"
                                  onClick={(e) => { e.stopPropagation(); markOneRead(n.id); }}
                                  styles={{ root: { width: 28, height: 28, padding: 0 } }}
                                />
                              ) : null}
                              <IconButton
                                iconProps={{ iconName: "Snooze" }}
                                ariaLabel="Snooze"
                                title="Snooze"
                                onClick={(e) => e.stopPropagation()}
                                styles={{ root: { width: 28, height: 28, padding: 0 } }}
                              />
                              <IconButton
                                iconProps={{ iconName: "More" }}
                                ariaLabel="More"
                                onClick={(e) => e.stopPropagation()}
                                styles={{ root: { width: 28, height: 28, padding: 0 } }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
