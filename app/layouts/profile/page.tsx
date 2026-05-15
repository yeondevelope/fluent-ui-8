"use client";

import { useState } from "react";
import {
  Stack,
  Text,
  Persona,
  PersonaSize,
  PersonaPresence,
  Pivot,
  PivotItem,
  DefaultButton,
  PrimaryButton,
  IconButton,
  ProgressIndicator,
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
const tech = {
  name: "Annie Lindqvist",
  initials: "AL",
  pronouns: "she/her",
  title: "Senior Field Technician",
  team: "North territory · HVAC specialty",
  location: "Seattle, WA",
  email: "annie.lindqvist@contoso.com",
  phone: "(425) 555-0142",
  manager: "Maor Sharett",
  managerInitials: "MS",
  startedOn: "Mar 2018",
  workingHours: "Mon–Fri · 7:00 AM – 4:00 PM",
  about:
    "Annie has 8 years in industrial HVAC and currently leads the North territory crew of 6 technicians. She specializes in commercial cooling systems and IoT-enabled diagnostics, and is the on-call escalation for refrigerant emergencies across the Pacific Northwest.",
};

const stats = [
  { label: "Active work orders", value: "12", trend: "+3 vs. last wk", up: true },
  { label: "Completed (May)", value: "47", trend: "+12 MoM", up: true },
  { label: "On-time arrival", value: "96%", trend: "+2pp QoQ", up: true },
  { label: "Avg CSAT", value: "4.8", trend: "+0.1 QoQ", up: true },
];

const schedule = [
  { time: "8:30 AM", duration: "2h", id: "WO-1042", title: "HVAC maintenance — Contoso HQ", address: "1 Microsoft Way, Redmond", status: "Open - Scheduled" },
  { time: "11:30 AM", duration: "1h", id: "WO-1051", title: "Filter replacement — Litware suite 200", address: "500 Westlake Ave, Seattle", status: "Open - Scheduled" },
  { time: "1:30 PM", duration: "3h", id: "WO-1044", title: "Fire safety system check — Litware", address: "500 Westlake Ave, Seattle", status: "Open - In progress" },
  { time: "Tomorrow", duration: "4h", id: "WO-1047", title: "Quarterly preventative — Contoso warehouse", address: "1801 4th Ave, Renton", status: "Open - Scheduled" },
];

const history = [
  { id: "WO-1038", title: "Boiler inspection — Adventure Works", date: "May 12, 2026", csat: 5, status: "Closed - Posted" },
  { id: "WO-1031", title: "Cooling tower clean — Northwind", date: "May 8, 2026", csat: 5, status: "Closed - Posted" },
  { id: "WO-1027", title: "IoT sensor recal — Bellevue site", date: "May 5, 2026", csat: 4, status: "Closed - Posted" },
  { id: "WO-1022", title: "Compressor replacement — Fabrikam", date: "Apr 29, 2026", csat: 5, status: "Closed - Posted" },
  { id: "WO-1019", title: "Annual safety audit — Contoso warehouse", date: "Apr 24, 2026", csat: 5, status: "Closed - Posted" },
  { id: "WO-1015", title: "Refrigerant top-up — Litware", date: "Apr 20, 2026", csat: 4, status: "Closed - Posted" },
];

const skills = [
  { name: "Industrial HVAC", level: 0.95 },
  { name: "Refrigeration systems", level: 0.85 },
  { name: "Boiler maintenance", level: 0.75 },
  { name: "IoT diagnostics", level: 0.65 },
  { name: "Electrical (Class B)", level: 0.80 },
  { name: "Customer communication", level: 0.90 },
];

type CertStatus = "current" | "expiring" | "expired";
const certifications: { name: string; expires: string; status: CertStatus }[] = [
  { name: "HVAC Excellence — Master Specialist", expires: "Dec 2027", status: "current" },
  { name: "EPA 608 Universal", expires: "Aug 2028", status: "current" },
  { name: "OSHA 30", expires: "Mar 2026", status: "expiring" },
  { name: "Refrigerant handling certificate", expires: "Jun 2025", status: "expired" },
];

const activity = [
  { time: "9:42 AM today", icon: "Completed", color: "#107c10", title: "Completed WO-1038", desc: "Boiler inspection at Adventure Works · CSAT 5/5" },
  { time: "8:15 AM today", icon: "Calendar", color: "#0078d4", title: "Started shift", desc: "Checked into the Seattle dispatch center" },
  { time: "Yesterday", icon: "Comment", color: "#605e5c", title: "Added a note on WO-1044", desc: "Awaiting replacement breaker; will resume Friday AM" },
  { time: "Yesterday", icon: "Attach", color: "#605e5c", title: "Attached site photos", desc: "3 photos on WO-1042 (filter condition before / during / after)" },
  { time: "May 12", icon: "Completed", color: "#107c10", title: "Completed WO-1031", desc: "Cooling tower clean at Northwind · CSAT 5/5" },
  { time: "May 11", icon: "Education", color: "#5c2d91", title: "Completed training", desc: "Refrigerant handling — Module 4 (refresher)" },
];

/* ─────────────────────────────────────────────────────────────────────────
 * Styles
 * ──────────────────────────────────────────────────────────────────────── */
const pageHeader = mergeStyles({
  background: "#ffffff",
  borderBottom: "1px solid #edebe9",
  padding: "10px 24px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 12,
  flexShrink: 0,
});

const breadcrumb = mergeStyles({
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  fontSize: 12,
  color: "#605e5c",
});

const breadcrumbLink = mergeStyles({
  color: "#605e5c",
  textDecoration: "none",
  selectors: { ":hover": { color: "#0078d4", textDecoration: "underline" } },
});

const scroll = mergeStyles({
  flex: 1,
  minHeight: 0,
  overflow: "auto",
});

const hero = mergeStyles({
  background: "#ffffff",
  borderBottom: "1px solid #edebe9",
});

const coverBand = mergeStyles({
  height: 120,
  background:
    "linear-gradient(135deg, #0078d4 0%, #5c2d91 60%, #b146c2 100%)",
});

const heroBody = mergeStyles({
  padding: "0 32px 20px",
  display: "flex",
  alignItems: "flex-end",
  gap: 20,
  marginTop: -48, // pull avatar up over cover band
  flexWrap: "wrap",
});

const avatarRing = mergeStyles({
  background: "#ffffff",
  borderRadius: "50%",
  padding: 4,
  flexShrink: 0,
  boxShadow: "0 1.6px 3.6px rgba(0,0,0,0.10), 0 0.3px 0.9px rgba(0,0,0,0.08)",
});

const heroMeta = mergeStyles({
  flex: 1,
  minWidth: 0,
  display: "flex",
  flexDirection: "column",
  gap: 4,
  paddingTop: 56, // align text baseline with avatar bottom
});

const nameRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 10,
  flexWrap: "wrap",
});

const nameText = mergeStyles({
  fontSize: 24,
  fontWeight: 600,
  color: "#201f1e",
});

const pronounChip = mergeStyles({
  fontSize: 11,
  color: "#605e5c",
  border: "1px solid #d2d0ce",
  borderRadius: 12,
  padding: "1px 8px",
});

const presenceChip = (bg: string, color: string) =>
  mergeStyles({
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    fontSize: 12,
    fontWeight: 500,
    background: bg,
    color,
    borderRadius: 12,
    padding: "2px 10px",
  });

const titleText = mergeStyles({
  fontSize: 14,
  color: "#323130",
});

const contactRow = mergeStyles({
  display: "flex",
  flexWrap: "wrap",
  gap: 16,
  marginTop: 6,
  fontSize: 12,
  color: "#605e5c",
});

const contactItem = mergeStyles({
  display: "inline-flex",
  alignItems: "center",
  gap: 4,
});

const heroActions = mergeStyles({
  display: "flex",
  gap: 8,
  paddingTop: 56,
  flexWrap: "wrap",
});

const statsRow = mergeStyles({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
  gap: 12,
  padding: "16px 32px",
});

const cardSurface = mergeStyles({
  background: "#ffffff",
  border: "1px solid #edebe9",
  borderRadius: 4,
  boxShadow:
    "0 1.6px 3.6px rgba(0,0,0,0.07), 0 0.3px 0.9px rgba(0,0,0,0.06)",
  transition: `box-shadow ${MotionDurations.duration2} ${MotionTimings.standard}, transform ${MotionDurations.duration2} ${MotionTimings.standard}`,
  selectors: {
    ":hover": {
      boxShadow:
        "0 3.2px 7.2px rgba(0,0,0,0.10), 0 0.6px 1.8px rgba(0,0,0,0.10)",
      transform: "translateY(-1px)",
    },
  },
});

const statCard = mergeStyles(cardSurface, {
  padding: "12px 16px",
  display: "flex",
  flexDirection: "column",
  gap: 4,
});

const statLabel = mergeStyles({ fontSize: 12, color: "#605e5c" });
const statValue = mergeStyles({ fontSize: 28, fontWeight: 600, color: "#201f1e", lineHeight: 1.1 });
const statTrend = (up: boolean) =>
  mergeStyles({
    fontSize: 12,
    fontWeight: 500,
    color: up ? "#0b6a0b" : "#a4373a",
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
  });

const pivotBar = mergeStyles({
  background: "#ffffff",
  borderBottom: "1px solid #edebe9",
  padding: "0 24px",
  flexShrink: 0,
});

const tabBody = mergeStyles({
  padding: "20px 32px 32px",
  display: "flex",
  flexDirection: "column",
  gap: 16,
  maxWidth: 1080,
});

const twoColGrid = mergeStyles({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
  gap: 16,
});

const sectionCard = mergeStyles(cardSurface, {
  padding: "16px 20px",
  display: "flex",
  flexDirection: "column",
  gap: 12,
});

const sectionTitle = mergeStyles({
  fontSize: 13,
  fontWeight: 600,
  color: "#323130",
});

const fieldRow = mergeStyles({
  display: "flex",
  flexDirection: "column",
  gap: 2,
  padding: "8px 0",
  borderTop: "1px solid #f3f2f1",
  selectors: { "&:first-of-type": { borderTop: "none", paddingTop: 0 } },
});

const fieldLabel = mergeStyles({ fontSize: 11, color: "#605e5c", textTransform: "uppercase", letterSpacing: "0.3px" });
const fieldValue = mergeStyles({ fontSize: 14, color: "#201f1e" });

const scheduleRow = mergeStyles(cardSurface, {
  display: "flex",
  alignItems: "center",
  gap: 16,
  padding: "12px 16px",
});

const scheduleTime = mergeStyles({
  width: 90,
  flexShrink: 0,
});

const statusPill = (bg: string, color: string, dot: string) =>
  mergeStyles({
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    background: bg,
    color,
    fontSize: 12,
    fontWeight: 500,
    borderRadius: 2,
    padding: "1px 8px",
    selectors: {
      ":before": {
        content: '""',
        width: 6,
        height: 6,
        borderRadius: "50%",
        background: dot,
      },
    },
  });

const historyRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 16,
  padding: "10px 0",
  borderTop: "1px solid #f3f2f1",
  selectors: { "&:first-of-type": { borderTop: "none" } },
});

const csatStars = mergeStyles({
  color: "#ea8c0c",
  fontSize: 12,
  letterSpacing: "1px",
});

const skillRow = mergeStyles({
  display: "flex",
  flexDirection: "column",
  gap: 4,
  padding: "8px 0",
  borderTop: "1px solid #f3f2f1",
  selectors: { "&:first-of-type": { borderTop: "none", paddingTop: 0 } },
});

const skillLabelRow = mergeStyles({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  fontSize: 13,
  color: "#323130",
});

const certCard = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 12,
  padding: "10px 0",
  borderTop: "1px solid #f3f2f1",
  selectors: { "&:first-of-type": { borderTop: "none", paddingTop: 0 } },
});

const certBadge = (color: string, bg: string) =>
  mergeStyles({
    width: 36,
    height: 36,
    borderRadius: 4,
    background: bg,
    color,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 18,
    flexShrink: 0,
  });

const certChip = (bg: string, color: string) =>
  mergeStyles({
    background: bg,
    color,
    fontSize: 11,
    fontWeight: 500,
    borderRadius: 2,
    padding: "1px 6px",
  });

const timelineList = mergeStyles({
  display: "flex",
  flexDirection: "column",
  gap: 0,
  paddingLeft: 4,
});

const timelineItem = mergeStyles({
  display: "flex",
  gap: 12,
  paddingBottom: 16,
  position: "relative",
  selectors: {
    ":not(:last-child)::after": {
      content: '""',
      position: "absolute",
      left: 13,
      top: 28,
      bottom: 0,
      width: 1,
      background: "#edebe9",
    },
  },
});

const timelineDot = (color: string) =>
  mergeStyles({
    width: 28,
    height: 28,
    borderRadius: "50%",
    background: "#ffffff",
    border: `2px solid ${color}`,
    color,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    fontSize: 12,
    zIndex: 1,
  });

const timelineMeta = mergeStyles({
  flex: 1,
  minWidth: 0,
  display: "flex",
  flexDirection: "column",
  gap: 2,
});

/* ─────────────────────────────────────────────────────────────────────────
 * Status helpers
 * ──────────────────────────────────────────────────────────────────────── */
const statusColors: Record<string, { bg: string; color: string; dot: string }> = {
  "Open - Scheduled":  { bg: "#deecf9", color: "#005a9e", dot: "#0078d4" },
  "Open - In progress":{ bg: "#d2eaf2", color: "#0b6a8b", dot: "#038387" },
  "Closed - Posted":   { bg: "#dff6dd", color: "#0b6a0b", dot: "#107c10" },
};

const certColors: Record<CertStatus, { badgeBg: string; badge: string; chipBg: string; chip: string; icon: string }> = {
  current:  { badgeBg: "#dff6dd", badge: "#0b6a0b", chipBg: "#dff6dd", chip: "#0b6a0b", icon: "Certificate" },
  expiring: { badgeBg: "#fff4ce", badge: "#8a6116", chipBg: "#fff4ce", chip: "#8a6116", icon: "Warning" },
  expired:  { badgeBg: "#fde7e9", badge: "#a4373a", chipBg: "#fde7e9", chip: "#a4373a", icon: "ErrorBadge" },
};

const csatStarsStr = (n: number) => "★".repeat(n) + "☆".repeat(5 - n);

/* ─────────────────────────────────────────────────────────────────────────
 * Tab panels
 * ──────────────────────────────────────────────────────────────────────── */
function AboutTab() {
  return (
    <div className={twoColGrid}>
      <section className={sectionCard}>
        <Text className={sectionTitle}>About</Text>
        <Text styles={{ root: { fontSize: 13, color: "#323130", lineHeight: 1.6 } }}>
          {tech.about}
        </Text>
      </section>

      <section className={sectionCard}>
        <Text className={sectionTitle}>Contact</Text>
        <div className={fieldRow}>
          <Text className={fieldLabel}>Email</Text>
          <Text className={fieldValue}>{tech.email}</Text>
        </div>
        <div className={fieldRow}>
          <Text className={fieldLabel}>Phone</Text>
          <Text className={fieldValue}>{tech.phone}</Text>
        </div>
        <div className={fieldRow}>
          <Text className={fieldLabel}>Location</Text>
          <Text className={fieldValue}>{tech.location}</Text>
        </div>
      </section>

      <section className={sectionCard}>
        <Text className={sectionTitle}>Work</Text>
        <div className={fieldRow}>
          <Text className={fieldLabel}>Title</Text>
          <Text className={fieldValue}>{tech.title}</Text>
        </div>
        <div className={fieldRow}>
          <Text className={fieldLabel}>Team</Text>
          <Text className={fieldValue}>{tech.team}</Text>
        </div>
        <div className={fieldRow}>
          <Text className={fieldLabel}>Started</Text>
          <Text className={fieldValue}>{tech.startedOn}</Text>
        </div>
        <div className={fieldRow}>
          <Text className={fieldLabel}>Working hours</Text>
          <Text className={fieldValue}>{tech.workingHours}</Text>
        </div>
      </section>

      <section className={sectionCard}>
        <Text className={sectionTitle}>Reports to</Text>
        <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 12 }}>
          <Persona
            text={tech.manager}
            imageInitials={tech.managerInitials}
            size={PersonaSize.size40}
            hidePersonaDetails
          />
          <Stack tokens={{ childrenGap: 0 }}>
            <Text styles={{ root: { fontSize: 14, fontWeight: 600 } }}>{tech.manager}</Text>
            <Text styles={{ root: { fontSize: 12, color: "#605e5c" } }}>
              Field Service Manager · North territory
            </Text>
          </Stack>
        </Stack>
      </section>
    </div>
  );
}

function ScheduleTab() {
  return (
    <section className={sectionCard}>
      <Stack horizontal horizontalAlign="space-between" verticalAlign="center">
        <Text className={sectionTitle}>Up next</Text>
        <DefaultButton iconProps={{ iconName: "Calendar" }} text="Open schedule board" />
      </Stack>
      <Stack tokens={{ childrenGap: 8 }}>
        {schedule.map((s) => {
          const sc = statusColors[s.status] ?? { bg: "#f3f2f1", color: "#605e5c", dot: "#a19f9d" };
          return (
            <div key={s.id} className={scheduleRow}>
              <div className={scheduleTime}>
                <Text styles={{ root: { fontSize: 14, fontWeight: 600 } }}>{s.time}</Text>
                <Text styles={{ root: { fontSize: 12, color: "#605e5c" } }}>{s.duration}</Text>
              </div>
              <Stack tokens={{ childrenGap: 2 }} grow styles={{ root: { minWidth: 0 } }}>
                <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 8 }}>
                  <Text styles={{ root: { fontSize: 13, color: "#0078d4", fontWeight: 600 } }}>{s.id}</Text>
                  <span className={statusPill(sc.bg, sc.color, sc.dot)}>{s.status}</span>
                </Stack>
                <Text styles={{ root: { fontSize: 14, fontWeight: 500 } }}>{s.title}</Text>
                <Text styles={{ root: { fontSize: 12, color: "#605e5c" } }}>
                  <FontIcon iconName="POI" style={{ marginRight: 4, verticalAlign: "middle" }} />
                  {s.address}
                </Text>
              </Stack>
              <IconButton iconProps={{ iconName: "OpenInNewWindow" }} ariaLabel="Open" />
            </div>
          );
        })}
      </Stack>
    </section>
  );
}

function HistoryTab() {
  return (
    <section className={sectionCard}>
      <Stack horizontal horizontalAlign="space-between" verticalAlign="center">
        <Text className={sectionTitle}>Recent work orders</Text>
        <DefaultButton iconProps={{ iconName: "ExcelDocument" }} text="Export" />
      </Stack>
      <div>
        {history.map((h) => {
          const sc = statusColors[h.status] ?? { bg: "#f3f2f1", color: "#605e5c", dot: "#a19f9d" };
          return (
            <div key={h.id} className={historyRow}>
              <Text styles={{ root: { width: 90, fontSize: 13, color: "#0078d4", fontWeight: 600 } }}>{h.id}</Text>
              <Stack tokens={{ childrenGap: 2 }} grow styles={{ root: { minWidth: 0 } }}>
                <Text styles={{ root: { fontSize: 14, fontWeight: 500 } }}>{h.title}</Text>
                <Text styles={{ root: { fontSize: 12, color: "#605e5c" } }}>{h.date}</Text>
              </Stack>
              <span className={statusPill(sc.bg, sc.color, sc.dot)}>{h.status}</span>
              <span className={csatStars} title={`CSAT ${h.csat}/5`}>{csatStarsStr(h.csat)}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function SkillsTab() {
  return (
    <div className={twoColGrid}>
      <section className={sectionCard}>
        <Text className={sectionTitle}>Skills</Text>
        <div>
          {skills.map((s) => (
            <div key={s.name} className={skillRow}>
              <div className={skillLabelRow}>
                <span>{s.name}</span>
                <span style={{ color: "#605e5c", fontSize: 12 }}>{Math.round(s.level * 100)}%</span>
              </div>
              <ProgressIndicator
                percentComplete={s.level}
                styles={{
                  root: { width: "100%" },
                  itemProgress: { padding: 0 },
                  progressTrack: { background: "#f3f2f1", height: 4 },
                  progressBar: { height: 4, background: "#0078d4" },
                }}
              />
            </div>
          ))}
        </div>
      </section>

      <section className={sectionCard}>
        <Stack horizontal horizontalAlign="space-between" verticalAlign="center">
          <Text className={sectionTitle}>Certifications</Text>
          <DefaultButton iconProps={{ iconName: "Add" }} text="Add" />
        </Stack>
        <div>
          {certifications.map((c) => {
            const cc = certColors[c.status];
            return (
              <div key={c.name} className={certCard}>
                <span className={certBadge(cc.badge, cc.badgeBg)}>
                  <FontIcon iconName={cc.icon} />
                </span>
                <Stack tokens={{ childrenGap: 2 }} grow styles={{ root: { minWidth: 0 } }}>
                  <Text styles={{ root: { fontSize: 14, fontWeight: 500 } }}>{c.name}</Text>
                  <Stack horizontal tokens={{ childrenGap: 8 }} verticalAlign="center">
                    <Text styles={{ root: { fontSize: 12, color: "#605e5c" } }}>
                      Expires {c.expires}
                    </Text>
                    <span className={certChip(cc.chipBg, cc.chip)}>
                      {c.status === "current" ? "Current" : c.status === "expiring" ? "Expiring soon" : "Expired"}
                    </span>
                  </Stack>
                </Stack>
                <IconButton iconProps={{ iconName: "Document" }} ariaLabel="View certificate" />
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function ActivityTab() {
  return (
    <section className={sectionCard}>
      <Text className={sectionTitle}>Activity</Text>
      <div className={timelineList}>
        {activity.map((a, i) => (
          <div key={i} className={timelineItem}>
            <span className={timelineDot(a.color)}>
              <FontIcon iconName={a.icon} />
            </span>
            <div className={timelineMeta}>
              <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 8 }} wrap>
                <Text styles={{ root: { fontSize: 14, fontWeight: 500 } }}>{a.title}</Text>
                <Text styles={{ root: { fontSize: 12, color: "#605e5c" } }}>· {a.time}</Text>
              </Stack>
              <Text styles={{ root: { fontSize: 13, color: "#605e5c" } }}>{a.desc}</Text>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
 * Page
 * ──────────────────────────────────────────────────────────────────────── */
type TabKey = "about" | "schedule" | "history" | "skills" | "activity";

export default function ProfilePage() {
  const [tab, setTab] = useState<TabKey>("about");

  const panel = (() => {
    switch (tab) {
      case "about": return <AboutTab />;
      case "schedule": return <ScheduleTab />;
      case "history": return <HistoryTab />;
      case "skills": return <SkillsTab />;
      case "activity": return <ActivityTab />;
    }
  })();

  return (
    <AppShell appName="Dynamics 365" section="Field Service" activeNavKey="contacts">
      <header className={pageHeader}>
        <span className={breadcrumb}>
          <a className={breadcrumbLink} href="#">Resources</a>
          <FontIcon iconName="ChevronRight" style={{ fontSize: 10 }} />
          <span>{tech.name}</span>
        </span>
        <Stack horizontal tokens={{ childrenGap: 8 }}>
          <DefaultButton iconProps={{ iconName: "Edit" }} text="Edit profile" />
          <IconButton iconProps={{ iconName: "More" }} ariaLabel="More" />
        </Stack>
      </header>

      <div className={scroll}>
        {/* Hero */}
        <section className={hero}>
          <div className={coverBand} />
          <div className={heroBody}>
            <div className={avatarRing}>
              <Persona
                text={tech.name}
                imageInitials={tech.initials}
                size={PersonaSize.size100}
                presence={PersonaPresence.online}
                hidePersonaDetails
              />
            </div>
            <div className={heroMeta}>
              <div className={nameRow}>
                <Text className={nameText}>{tech.name}</Text>
                <span className={pronounChip}>{tech.pronouns}</span>
                <span className={presenceChip("#dff6dd", "#0b6a0b")}>
                  <FontIcon iconName="SkypeCircleCheck" style={{ fontSize: 12 }} />
                  Available
                </span>
              </div>
              <Text className={titleText}>{tech.title}</Text>
              <Text styles={{ root: { fontSize: 13, color: "#605e5c" } }}>{tech.team}</Text>
              <div className={contactRow}>
                <span className={contactItem}>
                  <FontIcon iconName="POI" /> {tech.location}
                </span>
                <span className={contactItem}>
                  <FontIcon iconName="Mail" /> {tech.email}
                </span>
                <span className={contactItem}>
                  <FontIcon iconName="Phone" /> {tech.phone}
                </span>
                <span className={contactItem}>
                  <FontIcon iconName="Clock" /> {tech.workingHours}
                </span>
              </div>
            </div>
            <div className={heroActions}>
              <PrimaryButton iconProps={{ iconName: "Chat" }} text="Message" />
              <DefaultButton iconProps={{ iconName: "Calendar" }} text="Schedule" />
              <DefaultButton iconProps={{ iconName: "WorkforceManagement" }} text="Open work orders" />
            </div>
          </div>
        </section>

        {/* Stats */}
        <div className={statsRow}>
          {stats.map((s) => (
            <div key={s.label} className={statCard}>
              <Text className={statLabel}>{s.label}</Text>
              <Text className={statValue}>{s.value}</Text>
              <span className={statTrend(s.up)}>
                <FontIcon iconName={s.up ? "Up" : "Down"} style={{ fontSize: 10 }} />
                {s.trend}
              </span>
            </div>
          ))}
        </div>

        {/* Pivot */}
        <div className={pivotBar}>
          <Pivot
            selectedKey={tab}
            onLinkClick={(item) => item && setTab(item.props.itemKey as TabKey)}
            styles={{
              link: { height: 40, lineHeight: "40px", fontSize: 13 },
              linkIsSelected: { height: 40, lineHeight: "40px", fontSize: 13 },
            }}
          >
            <PivotItem itemKey="about" headerText="About" />
            <PivotItem itemKey="schedule" headerText="Schedule" />
            <PivotItem itemKey="history" headerText="Work history" />
            <PivotItem itemKey="skills" headerText="Skills & certifications" />
            <PivotItem itemKey="activity" headerText="Activity" />
          </Pivot>
        </div>

        {/* Tab content — re-key so the in-place content swap fades in (per
            Fluent motion rule: fade for same-surface content swap). */}
        <div key={tab} className={`${tabBody} ${AnimationClassNames.fadeIn100}`}>
          {panel}
        </div>
      </div>
    </AppShell>
  );
}
