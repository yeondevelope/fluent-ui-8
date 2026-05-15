"use client";

import { useState } from "react";
import {
  FontIcon,
  Text,
  mergeStyles,
  MotionDurations,
  MotionTimings,
  AnimationClassNames,
} from "@fluentui/react";

export const RAIL_COLLAPSED_WIDTH = 48;
export const RAIL_EXPANDED_WIDTH = 240;

export interface SideRailItem {
  key: string;
  label: string;
  icon: string;
}

const defaultItems: SideRailItem[] = [
  { key: "home", label: "Home", icon: "Home" },
  { key: "recent", label: "Recent", icon: "Recent" },
  { key: "pinned", label: "Pinned", icon: "Pinned" },
  { key: "dashboards", label: "Dashboards", icon: "BIDashboard" },
  { key: "work-orders", label: "Work orders", icon: "WorkforceManagement" },
  { key: "accounts", label: "Accounts", icon: "AccountManagement" },
  { key: "contacts", label: "Contacts", icon: "ContactList" },
  { key: "schedule", label: "Schedule board", icon: "Calendar" },
  { key: "assets", label: "Customer assets", icon: "AssetLibrary" },
  { key: "agreements", label: "Agreements", icon: "EntitlementRedemption" },
  { key: "inventory", label: "Inventory", icon: "Product" },
  { key: "settings", label: "Settings", icon: "Settings" },
];

// Fluent UI 8 motion tokens — see https://developer.microsoft.com/en-us/fluentui#/styles/web/motion
const itemTransition =
  `background ${MotionDurations.duration1} ${MotionTimings.standard}, ` +
  `border-color ${MotionDurations.duration1} ${MotionTimings.standard}, ` +
  `color ${MotionDurations.duration1} ${MotionTimings.standard}`;

const railTransition = `width ${MotionDurations.duration2} ${MotionTimings.standard}`;

const itemBase = mergeStyles({
  display: "flex",
  alignItems: "center",
  height: 40,
  width: "100%",
  padding: 0,
  margin: 0,
  background: "transparent",
  border: "none",
  borderLeft: "2px solid transparent",
  cursor: "pointer",
  color: "#323130",
  textAlign: "left",
  outline: "none",
  fontFamily: "inherit",
  fontSize: 14,
  transition: itemTransition,
  selectors: {
    ":hover": { background: "#f3f2f1" },
    ":focus-visible": { outline: "2px solid #0078d4", outlineOffset: "-2px" },
  },
});

const itemActive = mergeStyles({
  background: "#edebe9",
  borderLeftColor: "#0078d4",
  fontWeight: 600,
});

const toggleBtn = mergeStyles({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  height: 48,
  width: RAIL_COLLAPSED_WIDTH,
  background: "transparent",
  border: "none",
  cursor: "pointer",
  color: "#323130",
  transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}`,
  selectors: {
    ":hover": { background: "#f3f2f1" },
    ":focus-visible": { outline: "2px solid #0078d4", outlineOffset: "-2px" },
  },
});

// Pre-built Fluent animation: slide labels in from the left when the rail expands.
const labelClass = mergeStyles(AnimationClassNames.slideRightIn10, {
  fontSize: 14,
  color: "#323130",
  fontWeight: "inherit",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  paddingRight: 12,
});

export interface SideRailProps {
  items?: SideRailItem[];
  activeKey?: string;
  onItemClick?: (key: string) => void;
  defaultExpanded?: boolean;
}

export function SideRail({
  items = defaultItems,
  activeKey,
  onItemClick,
  defaultExpanded = false,
}: SideRailProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [internalActive, setInternalActive] = useState<string>(
    activeKey ?? items[0]?.key ?? ""
  );
  const active = activeKey ?? internalActive;

  return (
    <aside
      role="navigation"
      aria-label="Primary"
      style={{
        width: expanded ? RAIL_EXPANDED_WIDTH : RAIL_COLLAPSED_WIDTH,
        flexShrink: 0,
        background: "#ffffff",
        borderRight: "1px solid #edebe9",
        transition: railTransition,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <button
        type="button"
        className={toggleBtn}
        aria-label={expanded ? "Collapse navigation" : "Expand navigation"}
        aria-expanded={expanded}
        onClick={() => setExpanded((v) => !v)}
      >
        <FontIcon
          iconName="GlobalNavButton"
          style={{ fontSize: 16, color: "#323130" }}
        />
      </button>

      <nav style={{ flex: 1, overflowY: "auto", overflowX: "hidden" }}>
        {items.map((it) => {
          const isActive = it.key === active;
          return (
            <button
              key={it.key}
              type="button"
              title={!expanded ? it.label : undefined}
              aria-current={isActive ? "page" : undefined}
              onClick={() => {
                setInternalActive(it.key);
                onItemClick?.(it.key);
              }}
              className={`${itemBase}${isActive ? ` ${itemActive}` : ""}`}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: RAIL_COLLAPSED_WIDTH - 2,
                  flexShrink: 0,
                }}
              >
                <FontIcon
                  iconName={it.icon}
                  style={{ fontSize: 16, color: "#323130" }}
                />
              </span>
              {expanded && (
                <Text block className={labelClass}>
                  {it.label}
                </Text>
              )}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
