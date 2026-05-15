"use client";

import Link from "next/link";
import {
  Stack,
  Text,
  FontIcon,
  mergeStyles,
  MotionDurations,
  MotionTimings,
} from "@fluentui/react";
import { AppShell } from "../_components/app-shell";

const placeholderCard = mergeStyles({
  background: "#ffffff",
  border: "1px solid #edebe9",
  borderRadius: 4,
  padding: 24,
  boxShadow: "0 1.6px 3.6px rgba(0,0,0,0.07), 0 0.3px 0.9px rgba(0,0,0,0.06)",
});

const cardTransition = `box-shadow ${MotionDurations.duration2} ${MotionTimings.standard}, transform ${MotionDurations.duration2} ${MotionTimings.standard}, border-color ${MotionDurations.duration2} ${MotionTimings.standard}`;

const layoutTile = mergeStyles({
  display: "block",
  textDecoration: "none",
  color: "inherit",
  background: "#ffffff",
  border: "1px solid #edebe9",
  borderRadius: 4,
  padding: 20,
  boxShadow: "0 1.6px 3.6px rgba(0,0,0,0.07), 0 0.3px 0.9px rgba(0,0,0,0.06)",
  transition: cardTransition,
  selectors: {
    ":hover": {
      boxShadow:
        "0 3.2px 7.2px rgba(0,0,0,0.10), 0 0.6px 1.8px rgba(0,0,0,0.10)",
      borderColor: "#c7e0f4",
      transform: "translateY(-2px)",
    },
  },
});

const tileGrid = mergeStyles({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
  gap: 16,
});

const tileIcon = mergeStyles({
  width: 40,
  height: 40,
  borderRadius: 4,
  background: "linear-gradient(135deg, #0078d4, #5c2d91)",
  color: "#fff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 20,
});

const layouts = [
  {
    href: "/layouts/dashboard",
    title: "Dashboard",
    icon: "BIDashboard",
    desc: "Pivot tabs, filter strip, KPI tiles, and a responsive chart grid — modeled after Dynamics 365 Field Service.",
  },
  {
    href: "/layouts/list-detail",
    title: "List / detail",
    icon: "ViewListGroup",
    desc: "Command bar, view-scoped DetailsList on the left, selected-record detail with Pivot tabs and field groups on the right.",
  },
  {
    href: "/layouts/settings",
    title: "Settings",
    icon: "Settings",
    desc: "Category nav on the left, grouped section cards on the right — toggles, dropdowns, choice groups, and connection rows.",
  },
  {
    href: "/layouts/form",
    title: "Form / wizard",
    icon: "PageEdit",
    desc: "Breadcrumb + title, horizontal stepper, section-card form area with live summary panel on the right, sticky bottom action bar.",
  },
  {
    href: "/layouts/profile",
    title: "Profile",
    icon: "ContactCard",
    desc: "Cover-banner hero with persona + action chips, KPI tile row, Pivot tabs (About, Schedule, Work history, Skills, Activity).",
  },
  {
    href: "/layouts/chat",
    title: "Chat",
    icon: "Chat",
    desc: "Teams-style 2-pane chat: searchable conversation list with unread badges and an active thread with grouped messages, attachments, reactions, typing indicator, and a rich composer.",
  },
  {
    href: "/layouts/calendar",
    title: "Calendar",
    icon: "Calendar",
    desc: "Outlook-style week view: header with date nav and view toggle, sidebar mini-calendar + my-calendars toggles, 7-day grid with hourly slots, today highlight, now-marker, and positioned event blocks.",
  },
  {
    href: "/layouts/files",
    title: "Files",
    icon: "FabricFolder",
    desc: "OneDrive-style file browser: command bar (New/Upload/Share/…), breadcrumb path, filter chips + list/tile toggle, file rows with type icons, sharing pills, and a Details + Activity side pane.",
  },
  {
    href: "/layouts/notifications",
    title: "Notifications",
    icon: "Ringer",
    desc: "Teams Activity Feed-style: filter chips with counts, summary tile row, grouped sections (Today, Yesterday, This week, Earlier), persona + category badge rows with unread dot, inline CTAs and hover actions.",
  },
  {
    href: "/layouts/search",
    title: "Search results",
    icon: "Search",
    desc: "M365/SharePoint-style: editable query box, entity-type tabs with counts, left refiners (date, source, modified by), type-specific result cards (work order, file, person, message, site) with highlighted snippets.",
  },
  {
    href: "/layouts/auth",
    title: "Sign in / auth",
    icon: "Permissions",
    desc: "Microsoft account sign-in flow (rendered without the AppShell): email → password → verify identity (Authenticator / text / call / email code) → stay signed in → welcome — with the classic 4-square logo, blue gradient backdrop, and segmented code input.",
  },
  {
    href: "/layouts/error",
    title: "Error page",
    icon: "ErrorBadge",
    desc: "Dynamics 365-style in-shell error state with switchable variants (500 / 404 / 403 / offline), correlation ID + timestamp + request path chips, primary actions, expandable technical details, service-health banner, and a sidebar with tips, status, helpful links, recent errors, and admin contact.",
  },
  {
    href: "/layouts/empty",
    title: "Empty state",
    icon: "BoxAdditionSolid",
    desc: "Empty state wrapped in real list-page chrome (header, command bar, filter chips, view dropdown) with switchable variants: first-run onboarding with 3-step tile row, no-filter-matches with removable filter chips, all-caught-up celebratory state, and no-search-results with suggestion chips.",
  },
  {
    href: "/layouts/onboarding",
    title: "Onboarding wizard",
    icon: "Lightbulb",
    desc: "Full-screen two-pane setup flow (no AppShell): gradient brand rail with numbered stepper + progress; right pane with welcome value props, role selection cards, company form, data source picker (Salesforce/ServiceNow/Zendesk/HubSpot), email chip-input + feature toggles, and a summary success screen that routes to the dashboard.",
  },
  {
    href: "/layouts/kanban",
    title: "Kanban board",
    icon: "ViewListGroup",
    desc: "Microsoft Planner-style board for work orders: 6 status columns (Backlog → Closed) with color bands, WIP limits with over-limit warning, priority-striped cards with tag chips, checklist progress, due-date pills, assignee stacks, comment/attachment counts, and per-column add affordances.",
  },
  {
    href: "/layouts/schedule-board",
    title: "Schedule / gantt board",
    icon: "Calendar",
    desc: "Dynamics 365 Field Service schedule board: 7 technician rows × 12-hour day grid, color-coded booking blocks (Scheduled / In progress / On hold / Completed / Travel / Break) with priority dots, conflict overlap warnings, utilization bars, live now-marker, and an unscheduled-requirements drag strip.",
  },
];

export default function LayoutsBasePage() {
  return (
    <AppShell appName="Dynamics 365" section="Field Service">
      <Stack
        tokens={{ childrenGap: 16 }}
        styles={{
          root: {
            padding: 24,
            flex: 1,
            minHeight: 0,
            overflow: "auto",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
          },
        }}
      >
        <div className={placeholderCard}>
          <Stack tokens={{ childrenGap: 6 }}>
            <Text variant="xLarge" styles={{ root: { fontWeight: 600 } }}>
              Layouts
            </Text>
            <Text variant="small" styles={{ root: { color: "#605e5c" } }}>
              All layouts share the Microsoft app shell above — dark header,
              collapsible nav rail. Pick one to open it inside the shell.
            </Text>
          </Stack>
        </div>

        <div className={tileGrid}>
          {layouts.map((l) => (
            <Link key={l.href} href={l.href} className={layoutTile}>
              <Stack tokens={{ childrenGap: 12 }}>
                <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 12 }}>
                  <div className={tileIcon}>
                    <FontIcon iconName={l.icon} />
                  </div>
                  <Text variant="mediumPlus" styles={{ root: { fontWeight: 600 } }}>
                    {l.title}
                  </Text>
                </Stack>
                <Text variant="small" styles={{ root: { color: "#605e5c" } }}>
                  {l.desc}
                </Text>
              </Stack>
            </Link>
          ))}
        </div>
      </Stack>
    </AppShell>
  );
}
