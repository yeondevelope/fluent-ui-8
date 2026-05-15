"use client";

import { AnimationClassNames, mergeStyles } from "@fluentui/react";
import { AppHeader, AppHeaderProps } from "./header";
import { SideRail, SideRailItem } from "./side-rail";

// Fluent UI 8 motion guidance: use *slide* for new content entering with
// directional context (page/route entrance) and *fade* for in-place reveal
// (callouts, status changes). The main surface is a page entrance, so it
// slides up into place once on mount.
//
// Main is a flex column with overflow:hidden so sub-pages can host two-pane
// layouts where each pane scrolls independently (settings nav, list-detail).
// Pages that just want a single long scroll add their own
// `flex: 1; overflow: auto` to the scrolling section.
const mainClass = mergeStyles(AnimationClassNames.slideUpIn20, {
  flex: 1,
  minWidth: 0,
  minHeight: 0,
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
});

export interface AppShellProps {
  appName?: string;
  section?: string;
  userName?: string;
  userInitials?: string;
  launcherHref?: string;
  navItems?: SideRailItem[];
  activeNavKey?: string;
  onNavItemClick?: (key: string) => void;
  defaultNavExpanded?: boolean;
  children?: React.ReactNode;
}

export function AppShell({
  appName = "Dynamics 365",
  section,
  userName,
  userInitials,
  launcherHref,
  navItems,
  activeNavKey,
  onNavItemClick,
  defaultNavExpanded,
  children,
}: AppShellProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        width: "100%",
        background: "#faf9f8",
        color: "#323130",
        overflow: "hidden",
      }}
    >
      <AppHeader
        appName={appName}
        section={section}
        userName={userName}
        userInitials={userInitials}
        launcherHref={launcherHref}
      />
      <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
        <SideRail
          items={navItems}
          activeKey={activeNavKey}
          onItemClick={onNavItemClick}
          defaultExpanded={defaultNavExpanded}
        />
        <main className={mainClass}>{children}</main>
      </div>
    </div>
  );
}

export type { AppHeaderProps, SideRailItem };
export { AppHeader, SideRail };
export {
  APP_HEADER_HEIGHT,
  APP_HEADER_BG,
} from "./header";
export {
  RAIL_COLLAPSED_WIDTH,
  RAIL_EXPANDED_WIDTH,
} from "./side-rail";
