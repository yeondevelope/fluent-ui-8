"use client";

import { useMemo, useRef, useState } from "react";
import {
  IconButton,
  Text,
  Persona,
  PersonaSize,
  PersonaPresence,
  IButtonStyles,
  mergeStyles,
  AnimationClassNames,
  Callout,
  DirectionalHint,
  FontIcon,
  DefaultButton,
  SearchBox,
  MotionDurations,
  MotionTimings,
} from "@fluentui/react";

export const APP_HEADER_HEIGHT = 48;
export const APP_HEADER_BG = "#1F1F1F";

const headerIconButton: IButtonStyles = {
  root: {
    width: APP_HEADER_HEIGHT,
    height: APP_HEADER_HEIGHT,
    borderRadius: 0,
    background: "transparent",
    color: "#ffffff",
  },
  rootHovered: { background: "rgba(255,255,255,0.08)", color: "#ffffff" },
  rootPressed: { background: "rgba(255,255,255,0.16)", color: "#ffffff" },
  rootFocused: { background: "rgba(255,255,255,0.08)", color: "#ffffff" },
  icon: { color: "#ffffff", fontSize: 16 },
  iconHovered: { color: "#ffffff" },
  iconPressed: { color: "#ffffff" },
};

const launcherButton: IButtonStyles = {
  ...headerIconButton,
  icon: { color: "#ffffff", fontSize: 20 },
};

const dividerClass = mergeStyles({
  width: 1,
  height: 20,
  background: "rgba(255,255,255,0.28)",
  margin: "0 12px",
});

const headerClass = mergeStyles(AnimationClassNames.fadeIn100, {
  display: "flex",
  alignItems: "center",
  height: APP_HEADER_HEIGHT,
  background: APP_HEADER_BG,
  color: "#ffffff",
  flexShrink: 0,
  position: "relative",
  zIndex: 30,
});

const avatarButton = mergeStyles({
  height: APP_HEADER_HEIGHT,
  padding: "0 12px",
  background: "transparent",
  border: "none",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  outline: "none",
  transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}`,
  selectors: {
    ":hover": { background: "rgba(255,255,255,0.08)" },
    ":focus-visible": {
      background: "rgba(255,255,255,0.08)",
      boxShadow: "inset 0 0 0 2px #80c4ff",
    },
  },
});

/* ------- app launcher (waffle) styles ------- */

const appSwitcherRoot = mergeStyles({
  width: 360,
  background: "#ffffff",
  display: "flex",
  flexDirection: "column",
  borderRadius: 2,
  overflow: "hidden",
});

const appSwitcherHeader = mergeStyles({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "12px 16px 6px",
});

const appSwitcherTitle = mergeStyles({
  fontSize: 15,
  fontWeight: 600,
  color: "#201f1e",
});

const appSwitcherShowAll = mergeStyles({
  fontSize: 12,
  color: "#0067b8",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  gap: 4,
  fontWeight: 600,
  background: "transparent",
  border: "none",
  padding: "4px 6px",
  borderRadius: 2,
  selectors: {
    ":hover": { background: "#f3f2f1", textDecoration: "underline" },
  },
});

const appSearchWrap = mergeStyles({
  padding: "4px 12px 8px",
});

const appSectionHeader = mergeStyles({
  padding: "10px 16px 6px",
  fontSize: 11,
  fontWeight: 700,
  color: "#a19f9d",
  letterSpacing: "0.6px",
  textTransform: "uppercase",
});

const appScrollArea = mergeStyles({
  maxHeight: 460,
  overflowY: "auto",
});

const m365Grid = mergeStyles({
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: 2,
  padding: "0 8px 8px",
});

const m365Tile = mergeStyles({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "flex-start",
  gap: 6,
  padding: "10px 6px",
  borderRadius: 4,
  cursor: "pointer",
  background: "transparent",
  border: "none",
  fontFamily: "inherit",
  textAlign: "center",
  width: "100%",
  transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}`,
  selectors: {
    ":hover": { background: "#f3f2f1" },
    ":focus-visible": {
      background: "#f3f2f1",
      outline: "2px solid #0078d4",
      outlineOffset: "-2px",
    },
  },
});

const m365Icon = (bg: string) =>
  mergeStyles({
    width: 40,
    height: 40,
    borderRadius: 4,
    background: bg,
    color: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 20,
    flexShrink: 0,
  });

const m365Label = mergeStyles({
  fontSize: 11,
  fontWeight: 600,
  color: "#201f1e",
  lineHeight: "14px",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  width: "100%",
});

const appRow = (active: boolean) =>
  mergeStyles({
    position: "relative",
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "10px 16px",
    cursor: "pointer",
    background: active ? "#deecf9" : "transparent",
    borderLeft: active ? "3px solid #0078d4" : "3px solid transparent",
    paddingLeft: active ? 13 : 16,
    fontFamily: "inherit",
    border: "none",
    width: "100%",
    textAlign: "left",
    transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}`,
    selectors: {
      ":hover": { background: active ? "#cce4f7" : "#f3f2f1" },
      ":focus-visible": {
        background: active ? "#cce4f7" : "#f3f2f1",
        outline: "2px solid #0078d4",
        outlineOffset: "-2px",
      },
    },
  });

const appTile = (gradient: string) =>
  mergeStyles({
    width: 32,
    height: 32,
    borderRadius: 4,
    background: gradient,
    color: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 14,
    flexShrink: 0,
    boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
  });

const appText = mergeStyles({
  display: "flex",
  flexDirection: "column",
  flex: 1,
  minWidth: 0,
});

const appNameLabel = mergeStyles({
  fontSize: 13,
  fontWeight: 600,
  color: "#201f1e",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
});

const appDescLabel = mergeStyles({
  fontSize: 11,
  color: "#605e5c",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
});

const appTrailing = mergeStyles({
  marginLeft: "auto",
  color: "#0078d4",
  fontSize: 14,
  flexShrink: 0,
});

const appEmpty = mergeStyles({
  padding: "20px 16px",
  fontSize: 12,
  color: "#a19f9d",
  textAlign: "center",
});

const appSwitcherFooter = mergeStyles({
  borderTop: "1px solid #f3f2f1",
  display: "flex",
  alignItems: "center",
  gap: 12,
  padding: "10px 16px",
  fontSize: 13,
  color: "#0067b8",
  cursor: "pointer",
  background: "transparent",
  border: "none",
  width: "100%",
  textAlign: "left",
  fontFamily: "inherit",
  fontWeight: 600,
  selectors: {
    ":hover": { background: "#f3f2f1" },
  },
});

/* ------- bell badge + notifications styles ------- */

const bellWrap = mergeStyles({
  position: "relative",
  display: "inline-flex",
});

const bellBadge = mergeStyles({
  position: "absolute",
  top: 8,
  right: 8,
  minWidth: 14,
  height: 14,
  padding: "0 3px",
  borderRadius: 7,
  background: "#d13438",
  color: "#ffffff",
  fontSize: 9,
  fontWeight: 700,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  border: `1.5px solid ${APP_HEADER_BG}`,
  pointerEvents: "none",
  boxSizing: "border-box",
});

const notifsRoot = mergeStyles({
  width: 380,
  background: "#ffffff",
  display: "flex",
  flexDirection: "column",
  borderRadius: 2,
  overflow: "hidden",
});

const notifsHeader = mergeStyles({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "12px 12px 8px 16px",
  gap: 8,
});

const notifsTitle = mergeStyles({
  fontSize: 15,
  fontWeight: 600,
  color: "#201f1e",
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
});

const notifsCountPill = mergeStyles({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  height: 18,
  minWidth: 18,
  padding: "0 6px",
  borderRadius: 9,
  fontSize: 11,
  fontWeight: 700,
  background: "#d13438",
  color: "#ffffff",
  letterSpacing: "0.2px",
});

const notifsHeaderActions = mergeStyles({
  display: "inline-flex",
  alignItems: "center",
  gap: 2,
});

const notifsMarkAll = mergeStyles({
  fontSize: 12,
  color: "#0067b8",
  cursor: "pointer",
  background: "transparent",
  border: "none",
  padding: "4px 8px",
  borderRadius: 2,
  fontWeight: 600,
  fontFamily: "inherit",
  selectors: {
    ":hover": { background: "#f3f2f1", textDecoration: "underline" },
    ":disabled": { color: "#a19f9d", cursor: "default", textDecoration: "none" },
  },
});

const notifsTabs = mergeStyles({
  display: "flex",
  gap: 4,
  padding: "0 12px",
  borderBottom: "1px solid #f3f2f1",
});

const notifTab = (active: boolean) =>
  mergeStyles({
    position: "relative",
    fontSize: 12,
    fontWeight: active ? 600 : 500,
    color: active ? "#0078d4" : "#605e5c",
    background: "transparent",
    border: "none",
    padding: "10px 8px 11px",
    cursor: "pointer",
    fontFamily: "inherit",
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    selectors: {
      ":hover": { color: "#0078d4" },
      "&::after": active
        ? {
            content: `""`,
            position: "absolute",
            left: 6,
            right: 6,
            bottom: 0,
            height: 2,
            background: "#0078d4",
            borderRadius: "1px 1px 0 0",
          }
        : undefined,
    },
  });

const notifTabCount = (active: boolean) =>
  mergeStyles({
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minWidth: 16,
    height: 16,
    padding: "0 5px",
    borderRadius: 8,
    fontSize: 10,
    fontWeight: 700,
    background: active ? "#deecf9" : "#f3f2f1",
    color: active ? "#0078d4" : "#605e5c",
  });

const notifsList = mergeStyles({
  flex: 1,
  maxHeight: 460,
  overflowY: "auto",
});

const notifsSectionHeader = mergeStyles({
  padding: "10px 16px 4px",
  fontSize: 11,
  fontWeight: 700,
  color: "#a19f9d",
  letterSpacing: "0.6px",
  textTransform: "uppercase",
  background: "#fafafa",
});

const notifRow = (unread: boolean) =>
  mergeStyles({
    position: "relative",
    display: "flex",
    gap: 10,
    padding: "10px 16px 10px 22px",
    cursor: "pointer",
    background: "transparent",
    border: "none",
    width: "100%",
    textAlign: "left",
    fontFamily: "inherit",
    borderBottom: "1px solid #f3f2f1",
    transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}`,
    selectors: {
      ":hover": { background: "#f3f2f1" },
      ":focus-visible": {
        background: "#f3f2f1",
        outline: "2px solid #0078d4",
        outlineOffset: "-2px",
      },
      "&::before": unread
        ? {
            content: `""`,
            position: "absolute",
            left: 8,
            top: 18,
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: "#0078d4",
          }
        : undefined,
    },
  });

const notifAvatarWrap = mergeStyles({
  position: "relative",
  flexShrink: 0,
});

const notifCategoryBadge = (color: string) =>
  mergeStyles({
    position: "absolute",
    right: -2,
    bottom: -2,
    width: 14,
    height: 14,
    borderRadius: "50%",
    background: color,
    color: "#ffffff",
    border: "2px solid #ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 8,
  });

const notifSystemIcon = (color: string) =>
  mergeStyles({
    width: 32,
    height: 32,
    borderRadius: 6,
    background: `${color}1A`,
    color,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 14,
    flexShrink: 0,
  });

const notifBody = mergeStyles({
  flex: 1,
  minWidth: 0,
  display: "flex",
  flexDirection: "column",
  gap: 2,
});

const notifSubject = mergeStyles({
  fontSize: 13,
  color: "#201f1e",
  lineHeight: "17px",
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
  overflow: "hidden",
});

const notifPreview = mergeStyles({
  fontSize: 12,
  color: "#605e5c",
  lineHeight: "16px",
  display: "-webkit-box",
  WebkitLineClamp: 1,
  WebkitBoxOrient: "vertical",
  overflow: "hidden",
});

const notifMetaLine = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 6,
  fontSize: 11,
  color: "#a19f9d",
  marginTop: 2,
});

const notifInlineCta = mergeStyles({
  display: "inline-flex",
  alignItems: "center",
  gap: 4,
  marginTop: 6,
  alignSelf: "flex-start",
  fontSize: 12,
  fontWeight: 600,
  color: "#ffffff",
  background: "#0078d4",
  borderRadius: 2,
  padding: "4px 10px",
  border: "none",
  cursor: "pointer",
  fontFamily: "inherit",
  selectors: {
    ":hover": { background: "#106ebe" },
  },
});

const notifInlineCtaSecondary = mergeStyles({
  display: "inline-flex",
  alignItems: "center",
  gap: 4,
  marginTop: 6,
  marginLeft: 4,
  alignSelf: "flex-start",
  fontSize: 12,
  fontWeight: 500,
  color: "#605e5c",
  background: "transparent",
  borderRadius: 2,
  padding: "4px 10px",
  border: "1px solid #d2d0ce",
  cursor: "pointer",
  fontFamily: "inherit",
  selectors: {
    ":hover": { background: "#f3f2f1" },
  },
});

const notifsEmpty = mergeStyles({
  padding: "40px 16px",
  textAlign: "center",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 6,
});

const notifsEmptyIcon = mergeStyles({
  width: 48,
  height: 48,
  borderRadius: "50%",
  background: "#e9f4e4",
  color: "#107c10",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 22,
  marginBottom: 4,
});

const notifsFooter = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 8,
  borderTop: "1px solid #f3f2f1",
  padding: "8px 12px",
  background: "#fafafa",
});

const notifsFooterBtn = mergeStyles({
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  padding: "6px 10px",
  borderRadius: 2,
  background: "transparent",
  border: "none",
  cursor: "pointer",
  fontSize: 12,
  color: "#0067b8",
  fontWeight: 600,
  fontFamily: "inherit",
  selectors: {
    ":hover": { background: "#f3f2f1" },
  },
});

/* ------- search Callout styles ------- */

const searchRoot = mergeStyles({
  width: 440,
  background: "#ffffff",
  display: "flex",
  flexDirection: "column",
  borderRadius: 2,
  overflow: "hidden",
});

const searchTopWrap = mergeStyles({
  padding: "12px 12px 8px",
  borderBottom: "1px solid #f3f2f1",
});

const searchScrollArea = mergeStyles({
  maxHeight: 480,
  overflowY: "auto",
});

const searchSectionHeader = mergeStyles({
  padding: "12px 16px 6px",
  fontSize: 11,
  fontWeight: 700,
  color: "#a19f9d",
  letterSpacing: "0.6px",
  textTransform: "uppercase",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
});

const searchChipRow = mergeStyles({
  display: "flex",
  flexWrap: "wrap",
  gap: 6,
  padding: "0 16px 8px",
});

const searchChip = mergeStyles({
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  padding: "5px 10px",
  background: "#f3f2f1",
  border: "1px solid transparent",
  borderRadius: 999,
  fontSize: 12,
  color: "#323130",
  cursor: "pointer",
  fontFamily: "inherit",
  transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}, border-color ${MotionDurations.duration1} ${MotionTimings.standard}`,
  selectors: {
    ":hover": { background: "#edebe9", borderColor: "#d2d0ce" },
    ":focus-visible": {
      background: "#edebe9",
      outline: "2px solid #0078d4",
      outlineOffset: "-2px",
    },
  },
});

const searchSuggestion = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 10,
  padding: "8px 16px",
  cursor: "pointer",
  background: "transparent",
  border: "none",
  width: "100%",
  textAlign: "left",
  fontFamily: "inherit",
  fontSize: 13,
  color: "#201f1e",
  transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}`,
  selectors: {
    ":hover": { background: "#f3f2f1" },
    ":focus-visible": {
      background: "#f3f2f1",
      outline: "2px solid #0078d4",
      outlineOffset: "-2px",
    },
  },
});

const searchRow = mergeStyles({
  display: "flex",
  alignItems: "flex-start",
  gap: 12,
  padding: "10px 16px",
  cursor: "pointer",
  background: "transparent",
  border: "none",
  width: "100%",
  textAlign: "left",
  fontFamily: "inherit",
  borderBottom: "1px solid #f3f2f1",
  transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}`,
  selectors: {
    ":hover": { background: "#f3f2f1" },
    ":focus-visible": {
      background: "#f3f2f1",
      outline: "2px solid #0078d4",
      outlineOffset: "-2px",
    },
  },
});

const searchIcon = (color: string) =>
  mergeStyles({
    width: 32,
    height: 32,
    borderRadius: 4,
    background: `${color}1A`,
    color,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 14,
    flexShrink: 0,
    marginTop: 2,
  });

const searchBody = mergeStyles({
  flex: 1,
  minWidth: 0,
  display: "flex",
  flexDirection: "column",
  gap: 2,
});

const searchTitle = mergeStyles({
  fontSize: 13,
  fontWeight: 600,
  color: "#201f1e",
  display: "-webkit-box",
  WebkitLineClamp: 1,
  WebkitBoxOrient: "vertical",
  overflow: "hidden",
});

const searchMeta = mergeStyles({
  fontSize: 11,
  color: "#605e5c",
  display: "flex",
  alignItems: "center",
  gap: 6,
});

const searchKind = (color: string) =>
  mergeStyles({
    fontSize: 9,
    fontWeight: 700,
    color,
    background: `${color}1A`,
    borderRadius: 2,
    padding: "1px 5px",
    letterSpacing: "0.4px",
    textTransform: "uppercase",
  });

const searchEmpty = mergeStyles({
  padding: "32px 16px",
  textAlign: "center",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 8,
  color: "#605e5c",
});

const searchFooter = mergeStyles({
  borderTop: "1px solid #f3f2f1",
  display: "flex",
  alignItems: "center",
  gap: 8,
  padding: "8px 12px",
  background: "#fafafa",
});

const searchFooterBtn = mergeStyles({
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  padding: "6px 10px",
  borderRadius: 2,
  background: "transparent",
  border: "none",
  cursor: "pointer",
  fontSize: 12,
  color: "#0067b8",
  fontWeight: 600,
  fontFamily: "inherit",
  whiteSpace: "nowrap",
  selectors: {
    ":hover": { background: "#f3f2f1" },
  },
});

const searchKbd = mergeStyles({
  fontSize: 10,
  fontWeight: 600,
  color: "#605e5c",
  background: "#ffffff",
  border: "1px solid #d2d0ce",
  borderRadius: 3,
  padding: "1px 5px",
  marginLeft: 4,
  fontFamily:
    "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace",
});

/* ------- quick create styles ------- */

const quickRoot = mergeStyles({
  width: 300,
  background: "#ffffff",
  display: "flex",
  flexDirection: "column",
  borderRadius: 2,
  overflow: "hidden",
});

const quickHeader = mergeStyles({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "12px 16px 4px",
});

const quickTitle = mergeStyles({
  fontSize: 15,
  fontWeight: 600,
  color: "#201f1e",
});

const quickSearchWrap = mergeStyles({
  padding: "4px 12px 8px",
  borderBottom: "1px solid #f3f2f1",
});

const quickList = mergeStyles({
  maxHeight: 420,
  overflowY: "auto",
  padding: "4px 0",
});

const quickSectionHeader = mergeStyles({
  padding: "8px 16px 4px",
  fontSize: 11,
  fontWeight: 700,
  color: "#a19f9d",
  letterSpacing: "0.6px",
  textTransform: "uppercase",
});

const quickRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 12,
  padding: "8px 16px",
  cursor: "pointer",
  background: "transparent",
  border: "none",
  width: "100%",
  textAlign: "left",
  fontFamily: "inherit",
  transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}`,
  selectors: {
    ":hover": { background: "#f3f2f1" },
    ":focus-visible": {
      background: "#f3f2f1",
      outline: "2px solid #0078d4",
      outlineOffset: "-2px",
    },
  },
});

const quickRowIcon = (color: string) =>
  mergeStyles({
    width: 28,
    height: 28,
    borderRadius: 4,
    background: `${color}1A`,
    color,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 13,
    flexShrink: 0,
  });

const quickRowLabel = mergeStyles({
  flex: 1,
  fontSize: 13,
  color: "#201f1e",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
});

const quickShortcut = mergeStyles({
  fontSize: 10,
  fontWeight: 600,
  color: "#605e5c",
  background: "#f3f2f1",
  border: "1px solid #edebe9",
  borderRadius: 3,
  padding: "1px 5px",
  marginLeft: 4,
  fontFamily:
    "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace",
  flexShrink: 0,
});

const quickEmpty = mergeStyles({
  padding: "24px 16px",
  textAlign: "center",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 6,
  color: "#605e5c",
  fontSize: 12,
});

const quickFooter = mergeStyles({
  borderTop: "1px solid #f3f2f1",
  padding: "6px 12px",
  background: "#fafafa",
});

/* ------- account flyout styles ------- */

const flyoutRoot = mergeStyles({
  width: 360,
  background: "#ffffff",
  display: "flex",
  flexDirection: "column",
  borderRadius: 2,
  overflow: "hidden",
});

const tenantStrip = mergeStyles({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "8px 20px",
  background: APP_HEADER_BG,
  color: "#ffffff",
  fontSize: 13,
  fontWeight: 600,
  letterSpacing: "0.2px",
});

const signOutLink = mergeStyles({
  color: "#ffffff",
  fontSize: 13,
  cursor: "pointer",
  background: "transparent",
  border: "none",
  padding: "4px 10px",
  borderRadius: 2,
  fontWeight: 500,
  selectors: {
    ":hover": {
      background: "rgba(255,255,255,0.1)",
      textDecoration: "underline",
    },
    ":focus-visible": {
      outline: "2px solid #80c4ff",
    },
  },
});

const personaBlock = mergeStyles({
  padding: "20px 20px 4px",
  display: "flex",
  gap: 14,
  alignItems: "flex-start",
});

const personaText = mergeStyles({
  display: "flex",
  flexDirection: "column",
  gap: 2,
  flex: 1,
  minWidth: 0,
  paddingTop: 4,
});

const personaName = mergeStyles({
  fontSize: 17,
  fontWeight: 600,
  color: "#201f1e",
  lineHeight: "22px",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
});

const personaEmail = mergeStyles({
  fontSize: 13,
  color: "#605e5c",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
});

const personaRole = mergeStyles({
  fontSize: 12,
  color: "#a19f9d",
  marginTop: 2,
});

const viewAccountWrap = mergeStyles({
  padding: "0 20px 14px",
});

const sectionDivider = mergeStyles({
  height: 1,
  background: "#f3f2f1",
  margin: 0,
});

const menuRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 12,
  padding: "10px 20px",
  fontSize: 13,
  color: "#201f1e",
  cursor: "pointer",
  background: "transparent",
  border: "none",
  width: "100%",
  textAlign: "left",
  fontFamily: "inherit",
  transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}`,
  selectors: {
    ":hover": { background: "#f3f2f1" },
    ":focus-visible": {
      background: "#f3f2f1",
      outline: "2px solid #0078d4",
      outlineOffset: "-2px",
    },
  },
});

const menuIconCell = mergeStyles({
  width: 18,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#605e5c",
  fontSize: 14,
  flexShrink: 0,
});

const menuLabel = mergeStyles({
  flex: 1,
  minWidth: 0,
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
});

const menuCaret = mergeStyles({
  color: "#a19f9d",
  fontSize: 10,
  flexShrink: 0,
});

const sectionHeader = mergeStyles({
  padding: "12px 20px 6px",
  fontSize: 11,
  fontWeight: 700,
  color: "#a19f9d",
  letterSpacing: "0.6px",
  textTransform: "uppercase",
});

const altAccountRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 12,
  padding: "10px 20px",
  cursor: "pointer",
  transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}`,
  selectors: {
    ":hover": { background: "#f3f2f1" },
  },
});

const altAccountText = mergeStyles({
  display: "flex",
  flexDirection: "column",
  gap: 0,
  flex: 1,
  minWidth: 0,
});

const altAccountName = mergeStyles({
  fontSize: 13,
  fontWeight: 600,
  color: "#201f1e",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
});

const altAccountEmail = mergeStyles({
  fontSize: 12,
  color: "#605e5c",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
});

const presenceDot = (color: string, ring?: boolean) =>
  mergeStyles({
    width: 10,
    height: 10,
    borderRadius: "50%",
    background: color,
    boxShadow: ring ? "0 0 0 1.5px #ffffff, 0 0 0 2.5px #d2d0ce" : "none",
    flexShrink: 0,
  });

const presenceMenuRoot = mergeStyles({
  width: 220,
  padding: "4px 0",
  background: "#ffffff",
  borderRadius: 2,
});

const presenceMenuItem = (selected?: boolean) =>
  mergeStyles({
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "8px 14px",
    fontSize: 13,
    color: "#201f1e",
    cursor: "pointer",
    background: selected ? "#f3f2f1" : "transparent",
    border: "none",
    width: "100%",
    textAlign: "left",
    fontFamily: "inherit",
    fontWeight: selected ? 600 : 400,
    selectors: {
      ":hover": { background: "#f3f2f1" },
    },
  });

/* app launcher data — both M365 apps (grid) and Dynamics 365 apps (list) */

interface M365App {
  key: string;
  name: string;
  icon: string;
  bg: string;
}

interface DynamicsApp {
  key: string;
  name: string;
  desc: string;
  icon: string;
  gradient: string;
}

/** Microsoft 365 apps shown as a 3-column grid of brand-colored tiles. */
const M365_APPS: M365App[] = [
  { key: "outlook", name: "Outlook", icon: "OutlookLogo", bg: "#0078d4" },
  { key: "calendar", name: "Calendar", icon: "Calendar", bg: "#28a8ea" },
  { key: "onedrive", name: "OneDrive", icon: "OneDriveLogo", bg: "#0364b8" },
  { key: "word", name: "Word", icon: "WordLogo", bg: "#2b579a" },
  { key: "excel", name: "Excel", icon: "ExcelLogo", bg: "#217346" },
  { key: "powerpoint", name: "PowerPoint", icon: "PowerPointLogo", bg: "#b7472a" },
  { key: "teams", name: "Teams", icon: "TeamsLogo", bg: "#6264a7" },
  { key: "onenote", name: "OneNote", icon: "OneNoteLogo", bg: "#80397b" },
  { key: "sharepoint", name: "SharePoint", icon: "SharepointLogo", bg: "#038387" },
];

/** Dynamics 365 model-driven apps shown as a list below the M365 grid. */
const DYNAMICS_APPS: DynamicsApp[] = [
  {
    key: "field-service",
    name: "Field Service",
    desc: "Work orders, scheduling, and technicians",
    icon: "ConstructionCone",
    gradient: "linear-gradient(135deg, #0078d4 0%, #50e6ff 100%)",
  },
  {
    key: "sales-hub",
    name: "Sales Hub",
    desc: "Pipeline, leads, and opportunities",
    icon: "Money",
    gradient: "linear-gradient(135deg, #5c2d91 0%, #b146c2 100%)",
  },
  {
    key: "customer-service",
    name: "Customer Service Hub",
    desc: "Cases, escalations, and knowledge",
    icon: "Headset",
    gradient: "linear-gradient(135deg, #038387 0%, #50d3d9 100%)",
  },
  {
    key: "ci-journeys",
    name: "Customer Insights — Journeys",
    desc: "Real-time journeys and campaigns",
    icon: "Megaphone",
    gradient: "linear-gradient(135deg, #d13438 0%, #f47e85 100%)",
  },
  {
    key: "project-ops",
    name: "Project Operations",
    desc: "Projects, resourcing, and billing",
    icon: "Tasks",
    gradient: "linear-gradient(135deg, #ca5010 0%, #f7894a 100%)",
  },
  {
    key: "power-apps",
    name: "Power Apps",
    desc: "Build custom business apps",
    icon: "PowerApps2Logo",
    gradient: "linear-gradient(135deg, #742774 0%, #b04ee4 100%)",
  },
];

/* notifications data */

type NotifCategory = "work-order" | "mention" | "approval" | "file" | "system";
type NotifGroup = "today" | "yesterday" | "earlier";

interface NotifItem {
  id: string;
  category: NotifCategory;
  actor?: { name: string; initials: string; color: string };
  systemIcon?: string;
  systemColor?: string;
  subject: React.ReactNode;
  preview?: string;
  contextLabel?: string;
  time: string;
  group: NotifGroup;
  unread: boolean;
  approval?: boolean;
  isMention?: boolean;
}

const CATEGORY_META: Record<NotifCategory, { color: string; icon: string; label: string }> = {
  "work-order": { color: "#0078d4", icon: "WorkItem", label: "Work order" },
  mention: { color: "#0078d4", icon: "Mention", label: "Mention" },
  approval: { color: "#ca5010", icon: "Permissions", label: "Approval" },
  file: { color: "#107c10", icon: "OpenFile", label: "File" },
  system: { color: "#605e5c", icon: "Settings", label: "System" },
};

const NOTIFICATIONS: NotifItem[] = [
  {
    id: "n1",
    category: "approval",
    actor: { name: "Ted Harris", initials: "TH", color: "#107c10" },
    subject: (
      <>
        <strong>Ted Harris</strong> requested approval for{" "}
        <strong>$1,240 in replacement parts</strong>
      </>
    ),
    contextLabel: "WO-2003 · Fire panel reprogramming",
    time: "12 min ago",
    group: "today",
    unread: true,
    approval: true,
  },
  {
    id: "n2",
    category: "mention",
    actor: { name: "Maor Sharett", initials: "MS", color: "#5c2d91" },
    subject: (
      <>
        <strong>Maor Sharett</strong> mentioned you in <strong>WO-1976</strong> chat
      </>
    ),
    preview: "@Wendy can you double-check the pump SKU before Annie heads out?",
    time: "26 min ago",
    group: "today",
    unread: true,
    isMention: true,
  },
  {
    id: "n3",
    category: "work-order",
    actor: { name: "Annie Lindqvist", initials: "AL", color: "#0078d4" },
    subject: (
      <>
        <strong>Annie Lindqvist</strong> completed <strong>WO-1899</strong> Sprinkler manifold
      </>
    ),
    contextLabel: "Contoso Tower · Customer signed off",
    time: "1 hr ago",
    group: "today",
    unread: true,
  },
  {
    id: "n4",
    category: "system",
    systemIcon: "AlertSolid",
    systemColor: "#d13438",
    subject: (
      <>
        <strong>Critical</strong> work order <strong>WO-2034</strong> assigned to you
      </>
    ),
    contextLabel: "Contoso HQ · Fire alarm sensor — due tomorrow 14:00",
    time: "2 hr ago",
    group: "today",
    unread: true,
  },
  {
    id: "n5",
    category: "file",
    actor: { name: "Daisy Adams", initials: "DA", color: "#ca5010" },
    subject: (
      <>
        <strong>Daisy Adams</strong> shared{" "}
        <strong>Q2 service plan.docx</strong> with you
      </>
    ),
    time: "Yesterday · 16:42",
    group: "yesterday",
    unread: false,
  },
  {
    id: "n6",
    category: "system",
    systemIcon: "Calendar",
    systemColor: "#0078d4",
    subject: (
      <>
        Your schedule changed: <strong>3 new bookings</strong> tomorrow
      </>
    ),
    contextLabel: "Open schedule board to review",
    time: "Yesterday · 09:10",
    group: "yesterday",
    unread: false,
  },
  {
    id: "n7",
    category: "system",
    systemIcon: "BIDashboard",
    systemColor: "#5c2d91",
    subject: (
      <>
        Your <strong>weekly SLA report</strong> is ready
      </>
    ),
    contextLabel: "98.2% on-time · 2 breaches this week",
    time: "May 12 · 08:00",
    group: "earlier",
    unread: false,
  },
];

const GROUP_LABEL: Record<NotifGroup, string> = {
  today: "Today",
  yesterday: "Yesterday",
  earlier: "Earlier this week",
};

type NotifFilter = "all" | "unread" | "mentions" | "approvals";

/* search data */

type SearchKind = "work-order" | "file" | "person" | "site" | "command";

interface SearchResult {
  id: string;
  kind: SearchKind;
  title: string;
  meta: string;
  match: string;
  icon?: string;
}

const SEARCH_KIND_META: Record<SearchKind, { color: string; icon: string; label: string }> = {
  "work-order": { color: "#0078d4", icon: "WorkItem", label: "Work order" },
  file: { color: "#107c10", icon: "TextDocument", label: "File" },
  person: { color: "#5c2d91", icon: "Contact", label: "Person" },
  site: { color: "#038387", icon: "SharepointLogo", label: "Site" },
  command: { color: "#ca5010", icon: "Lightbulb", label: "Action" },
};

const SEARCH_INDEX: SearchResult[] = [
  {
    id: "WO-2034",
    kind: "work-order",
    title: "Replace fire alarm sensor — zone 3 lobby",
    meta: "WO-2034 · Contoso HQ · Critical",
    match: "fire alarm sensor contoso critical",
  },
  {
    id: "WO-2003",
    kind: "work-order",
    title: "Fire panel reprogramming",
    meta: "WO-2003 · Adventure Works · In progress",
    match: "fire panel reprogramming adventure works",
  },
  {
    id: "WO-1976",
    kind: "work-order",
    title: "Boiler pump replacement — emergency call",
    meta: "WO-1976 · Fabrikam Plant 2 · Critical",
    match: "boiler pump replacement fabrikam critical",
  },
  {
    id: "WO-1899",
    kind: "work-order",
    title: "Sprinkler manifold repair",
    meta: "WO-1899 · Contoso Tower · Completed",
    match: "sprinkler manifold repair contoso",
  },
  {
    id: "WO-2011",
    kind: "work-order",
    title: "Camera firmware update — 12 sites",
    meta: "WO-2011 · Tailspin Toys · Scheduled",
    match: "camera firmware update tailspin",
  },
  {
    id: "f1",
    kind: "file",
    title: "Fire safety checklist.pdf",
    meta: "PDF · 2.4 MB · Modified May 13",
    match: "fire safety checklist pdf",
    icon: "PDF",
  },
  {
    id: "f2",
    kind: "file",
    title: "Q2 service plan.docx",
    meta: "Word document · Daisy Adams · Yesterday",
    match: "q2 service plan word daisy",
    icon: "WordDocument",
  },
  {
    id: "f3",
    kind: "file",
    title: "Fire panel — wiring diagram.png",
    meta: "Image · 1.1 MB · Modified May 11",
    match: "fire panel wiring diagram image",
    icon: "FileImage",
  },
  {
    id: "f4",
    kind: "file",
    title: "Boiler service log.xlsx",
    meta: "Excel · Liang Wei · May 10",
    match: "boiler service log excel liang",
    icon: "ExcelDocument",
  },
  {
    id: "p1",
    kind: "person",
    title: "Annie Lindqvist",
    meta: "Senior technician · HVAC, Electrical",
    match: "annie lindqvist senior technician hvac electrical",
  },
  {
    id: "p2",
    kind: "person",
    title: "Sarah Khan",
    meta: "Technician II · Fire & safety specialist",
    match: "sarah khan technician fire safety specialist",
  },
  {
    id: "p3",
    kind: "person",
    title: "Maor Sharett",
    meta: "Technician II · Fire & safety, Security",
    match: "maor sharett technician fire safety security",
  },
  {
    id: "s1",
    kind: "site",
    title: "Fire safety knowledge base",
    meta: "sharepoint.contoso.com/fire-safety",
    match: "fire safety knowledge base sharepoint wiki",
  },
  {
    id: "s2",
    kind: "site",
    title: "Field Service playbook",
    meta: "sharepoint.contoso.com/field-service",
    match: "field service playbook sharepoint",
  },
  {
    id: "c1",
    kind: "command",
    title: "Create new work order",
    meta: "Action · Ctrl+N",
    match: "create new work order action shortcut new",
  },
  {
    id: "c2",
    kind: "command",
    title: "Find a technician with skill",
    meta: "Action · Open skill search",
    match: "find technician skill action search",
  },
];

const RECENT_SEARCHES = [
  "fire panel",
  "boiler pump",
  "annie",
  "smoke detector",
  "WO-1976",
];

const SUGGESTED_SEARCHES = [
  { label: "Overdue work orders", icon: "Warning", color: "#d13438" },
  { label: "Critical priority — unassigned", icon: "AlertSolid", color: "#ca5010" },
  { label: "Closed this week", icon: "Completed", color: "#107c10" },
  { label: "My team's schedule today", icon: "Calendar", color: "#0078d4" },
];

/* quick create entities */

type QuickGroup = "records" | "activities";

interface QuickEntity {
  key: string;
  name: string;
  group: QuickGroup;
  icon: string;
  color: string;
  shortcut?: string;
  recent?: boolean;
}

const QUICK_ENTITIES: QuickEntity[] = [
  {
    key: "work-order",
    name: "Work order",
    group: "records",
    icon: "WorkItem",
    color: "#0078d4",
    shortcut: "Ctrl+N",
    recent: true,
  },
  {
    key: "booking",
    name: "Booking",
    group: "records",
    icon: "Calendar",
    color: "#107c10",
    recent: true,
  },
  {
    key: "account",
    name: "Account",
    group: "records",
    icon: "CityNext",
    color: "#5c2d91",
  },
  {
    key: "contact",
    name: "Contact",
    group: "records",
    icon: "ContactCard",
    color: "#0078d4",
  },
  {
    key: "case",
    name: "Case",
    group: "records",
    icon: "Headset",
    color: "#ca5010",
  },
  {
    key: "asset",
    name: "Customer asset",
    group: "records",
    icon: "Build",
    color: "#b97e00",
  },
  {
    key: "service-activity",
    name: "Service activity",
    group: "records",
    icon: "Repair",
    color: "#038387",
  },
  {
    key: "lead",
    name: "Lead",
    group: "records",
    icon: "Trending12",
    color: "#b146c2",
  },

  {
    key: "phone-call",
    name: "Phone call",
    group: "activities",
    icon: "Phone",
    color: "#0078d4",
  },
  {
    key: "email",
    name: "Email",
    group: "activities",
    icon: "Mail",
    color: "#0078d4",
  },
  {
    key: "appointment",
    name: "Appointment",
    group: "activities",
    icon: "Calendar",
    color: "#5c2d91",
  },
  {
    key: "task",
    name: "Task",
    group: "activities",
    icon: "TaskGroup",
    color: "#107c10",
  },
  {
    key: "note",
    name: "Note",
    group: "activities",
    icon: "EditNote",
    color: "#605e5c",
  },
];

const QUICK_GROUP_LABEL: Record<QuickGroup, string> = {
  records: "Records",
  activities: "Activities",
};

/** Wrap matching substrings in a highlighted <mark>. */
function highlight(text: string, query: string): React.ReactNode {
  if (!query.trim()) return text;
  const safe = query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${safe})`, "gi"));
  return parts.map((p, i) =>
    p.toLowerCase() === query.trim().toLowerCase() ? (
      <mark
        key={i}
        style={{
          background: "#fff4ce",
          color: "inherit",
          padding: 0,
          fontWeight: 700,
        }}
      >
        {p}
      </mark>
    ) : (
      <span key={i}>{p}</span>
    ),
  );
}

/* presence options */

interface PresenceOption {
  key: string;
  label: string;
  color: string;
  value: PersonaPresence;
}

const PRESENCE_OPTIONS: PresenceOption[] = [
  { key: "available", label: "Available", color: "#6BB700", value: PersonaPresence.online },
  { key: "busy", label: "Busy", color: "#C50F1F", value: PersonaPresence.busy },
  { key: "dnd", label: "Do not disturb", color: "#C50F1F", value: PersonaPresence.dnd },
  { key: "brb", label: "Be right back", color: "#FFAA44", value: PersonaPresence.away },
  { key: "away", label: "Appear away", color: "#FFAA44", value: PersonaPresence.away },
  { key: "offline", label: "Appear offline", color: "#8A8886", value: PersonaPresence.offline },
];

function presenceMeta(p: PersonaPresence): { label: string; color: string } {
  if (p === PersonaPresence.online) return { label: "Available", color: "#6BB700" };
  if (p === PersonaPresence.busy) return { label: "Busy", color: "#C50F1F" };
  if (p === PersonaPresence.dnd) return { label: "Do not disturb", color: "#C50F1F" };
  if (p === PersonaPresence.away) return { label: "Away", color: "#FFAA44" };
  if (p === PersonaPresence.offline) return { label: "Offline", color: "#8A8886" };
  return { label: "Unknown", color: "#a19f9d" };
}

export interface AppHeaderProps {
  appName: string;
  section?: string;
  userName?: string;
  userInitials?: string;
  userEmail?: string;
  userRole?: string;
  tenantName?: string;
  /** Where the waffle launcher links to. Defaults to "/form" (back to playground). */
  launcherHref?: string;
}

export function AppHeader({
  appName,
  section,
  userName = "Wendy Carter",
  userInitials = "WC",
  userEmail = "wendy.carter@contoso.com",
  userRole = "Field Service Manager",
  tenantName = "Contoso, Ltd.",
  launcherHref = "/form",
}: AppHeaderProps) {
  const [accountOpen, setAccountOpen] = useState(false);
  const [presenceMenuOpen, setPresenceMenuOpen] = useState(false);
  const [presence, setPresence] = useState<PersonaPresence>(PersonaPresence.online);
  const [appsOpen, setAppsOpen] = useState(false);
  const [appsQuery, setAppsQuery] = useState("");
  const [notifsOpen, setNotifsOpen] = useState(false);
  const [notifFilter, setNotifFilter] = useState<NotifFilter>("all");
  const [notifications, setNotifications] = useState<NotifItem[]>(NOTIFICATIONS);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState<string[]>(RECENT_SEARCHES);
  const [quickOpen, setQuickOpen] = useState(false);
  const [quickQuery, setQuickQuery] = useState("");

  const avatarRef = useRef<HTMLButtonElement>(null);
  const presenceRowRef = useRef<HTMLButtonElement>(null);
  const launcherRef = useRef<HTMLElement | null>(null);
  const bellRef = useRef<HTMLElement | null>(null);
  const searchAnchorRef = useRef<HTMLElement | null>(null);
  const quickAnchorRef = useRef<HTMLElement | null>(null);

  const unreadCount = notifications.filter((n) => n.unread).length;
  const mentionCount = notifications.filter((n) => n.isMention).length;
  const approvalCount = notifications.filter((n) => n.approval).length;

  const filteredNotifs = useMemo(() => {
    if (notifFilter === "unread") return notifications.filter((n) => n.unread);
    if (notifFilter === "mentions") return notifications.filter((n) => n.isMention);
    if (notifFilter === "approvals") return notifications.filter((n) => n.approval);
    return notifications;
  }, [notifications, notifFilter]);

  const groupedNotifs: Record<NotifGroup, NotifItem[]> = useMemo(() => {
    const g: Record<NotifGroup, NotifItem[]> = { today: [], yesterday: [], earlier: [] };
    filteredNotifs.forEach((n) => g[n.group].push(n));
    return g;
  }, [filteredNotifs]);

  const markAllRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  const markOneRead = (id: string) =>
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n)),
    );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [] as SearchResult[];
    return SEARCH_INDEX.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.match.toLowerCase().includes(q) ||
        r.meta.toLowerCase().includes(q),
    );
  }, [searchQuery]);

  const groupedResults: Record<SearchKind, SearchResult[]> = useMemo(() => {
    const g: Record<SearchKind, SearchResult[]> = {
      "work-order": [],
      file: [],
      person: [],
      site: [],
      command: [],
    };
    searchResults.forEach((r) => g[r.kind].push(r));
    return g;
  }, [searchResults]);

  const runRecent = (q: string) => {
    setSearchQuery(q);
    setRecentSearches((prev) => [q, ...prev.filter((x) => x !== q)].slice(0, 6));
  };

  const removeRecent = (q: string) =>
    setRecentSearches((prev) => prev.filter((x) => x !== q));

  const openFullSearch = () => {
    setSearchOpen(false);
    if (typeof window !== "undefined") {
      const q = searchQuery.trim();
      const path = q
        ? `/layouts/search?q=${encodeURIComponent(q)}`
        : "/layouts/search";
      window.location.href = path;
    }
  };

  const filteredQuick = useMemo(() => {
    const q = quickQuery.trim().toLowerCase();
    if (!q) return QUICK_ENTITIES;
    return QUICK_ENTITIES.filter((e) => e.name.toLowerCase().includes(q));
  }, [quickQuery]);

  const quickRecent = filteredQuick.filter((e) => e.recent);
  const quickRecords = filteredQuick.filter((e) => e.group === "records" && !e.recent);
  const quickActivities = filteredQuick.filter((e) => e.group === "activities");

  const openCreate = () => {
    setQuickOpen(false);
    setQuickQuery("");
    if (typeof window !== "undefined") {
      window.location.href = "/layouts/form";
    }
  };

  const meta = presenceMeta(presence);

  const filteredM365 = useMemo(() => {
    const q = appsQuery.trim().toLowerCase();
    if (!q) return M365_APPS;
    return M365_APPS.filter((a) => a.name.toLowerCase().includes(q));
  }, [appsQuery]);

  const filteredDynamics = useMemo(() => {
    const q = appsQuery.trim().toLowerCase();
    if (!q) return DYNAMICS_APPS;
    return DYNAMICS_APPS.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.desc.toLowerCase().includes(q),
    );
  }, [appsQuery]);

  const hasResults = filteredM365.length > 0 || filteredDynamics.length > 0;

  /** Match the current section label against an app name to highlight it. */
  const isActiveApp = (a: DynamicsApp) =>
    !!section && a.name.toLowerCase() === section.toLowerCase();

  return (
    <header role="banner" className={headerClass}>
      <span
        ref={(el) => {
          launcherRef.current = el;
        }}
        style={{ display: "inline-flex" }}
      >
        <IconButton
          iconProps={{ iconName: "WaffleOffice365" }}
          styles={launcherButton}
          ariaLabel="App launcher"
          title="App launcher"
          onClick={() => setAppsOpen((o) => !o)}
          aria-haspopup="dialog"
          aria-expanded={appsOpen}
        />
      </span>

      <Text
        variant="mediumPlus"
        styles={{
          root: {
            color: "#ffffff",
            fontWeight: 600,
            paddingRight: 4,
            whiteSpace: "nowrap",
          },
        }}
      >
        {appName}
      </Text>

      {section ? (
        <>
          <span className={dividerClass} aria-hidden />
          <Text
            variant="medium"
            styles={{
              root: {
                color: "#ffffff",
                opacity: 0.95,
                whiteSpace: "nowrap",
              },
            }}
          >
            {section}
          </Text>
        </>
      ) : null}

      {appsOpen && (
        <Callout
          target={launcherRef.current}
          onDismiss={() => setAppsOpen(false)}
          directionalHint={DirectionalHint.bottomLeftEdge}
          gapSpace={0}
          isBeakVisible={false}
          setInitialFocus
          styles={{
            root: { borderRadius: 2 },
            calloutMain: {
              borderRadius: 2,
              boxShadow:
                "0 6.4px 14.4px rgba(0,0,0,0.18), 0 1.2px 3.6px rgba(0,0,0,0.12)",
            },
          }}
        >
          <div
            className={`${appSwitcherRoot} ${AnimationClassNames.slideDownIn10}`}
            role="dialog"
            aria-label="App launcher"
          >
            <div className={appSwitcherHeader}>
              <span className={appSwitcherTitle}>Apps</span>
              <button className={appSwitcherShowAll} type="button">
                Install Office
                <FontIcon iconName="Installation" style={{ fontSize: 10 }} />
              </button>
            </div>

            <div className={appSearchWrap}>
              <SearchBox
                placeholder="Search all of your apps"
                value={appsQuery}
                onChange={(_, v) => setAppsQuery(v || "")}
                onClear={() => setAppsQuery("")}
                styles={{
                  root: { height: 32, borderRadius: 2 },
                  field: { fontSize: 13 },
                }}
              />
            </div>

            <div className={appScrollArea}>
              {!hasResults && (
                <div className={appEmpty}>
                  No apps match &quot;{appsQuery}&quot;
                </div>
              )}

              {filteredM365.length > 0 && (
                <>
                  <div className={appSectionHeader}>Microsoft 365</div>
                  <div className={m365Grid}>
                    {filteredM365.map((a) => (
                      <button
                        key={a.key}
                        type="button"
                        className={m365Tile}
                        onClick={() => setAppsOpen(false)}
                        title={a.name}
                      >
                        <span className={m365Icon(a.bg)}>
                          <FontIcon iconName={a.icon} />
                        </span>
                        <span className={m365Label}>{a.name}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {filteredDynamics.length > 0 && (
                <>
                  <div className={appSectionHeader}>Dynamics 365</div>
                  {filteredDynamics.map((a) => {
                    const active = isActiveApp(a);
                    return (
                      <button
                        key={a.key}
                        type="button"
                        className={appRow(active)}
                        onClick={() => setAppsOpen(false)}
                        aria-current={active ? "page" : undefined}
                      >
                        <span className={appTile(a.gradient)}>
                          <FontIcon iconName={a.icon} />
                        </span>
                        <span className={appText}>
                          <span className={appNameLabel}>{a.name}</span>
                          <span className={appDescLabel}>{a.desc}</span>
                        </span>
                        <span className={appTrailing}>
                          {active ? (
                            <FontIcon iconName="CheckMark" />
                          ) : (
                            <FontIcon
                              iconName="ChevronRight"
                              style={{ fontSize: 10, color: "#a19f9d" }}
                            />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </>
              )}
            </div>

            <button className={appSwitcherFooter} type="button">
              <FontIcon iconName="ViewAll" style={{ fontSize: 14 }} />
              <span>All apps</span>
              <FontIcon
                iconName="ChevronRight"
                style={{
                  fontSize: 10,
                  color: "#a19f9d",
                  marginLeft: "auto",
                }}
              />
            </button>
          </div>
        </Callout>
      )}

      <div style={{ flex: 1 }} />

      <span
        ref={(el) => {
          searchAnchorRef.current = el;
        }}
        style={{ display: "inline-flex" }}
      >
        <IconButton
          iconProps={{ iconName: "Search" }}
          styles={headerIconButton}
          ariaLabel="Search"
          title="Search (Ctrl+/)"
          onClick={() => setSearchOpen((o) => !o)}
          aria-haspopup="dialog"
          aria-expanded={searchOpen}
        />
      </span>

      {searchOpen && (
        <Callout
          target={searchAnchorRef.current}
          onDismiss={() => setSearchOpen(false)}
          directionalHint={DirectionalHint.bottomRightEdge}
          gapSpace={0}
          isBeakVisible={false}
          setInitialFocus
          styles={{
            root: { borderRadius: 2 },
            calloutMain: {
              borderRadius: 2,
              boxShadow:
                "0 6.4px 14.4px rgba(0,0,0,0.18), 0 1.2px 3.6px rgba(0,0,0,0.12)",
            },
          }}
        >
          <div
            className={`${searchRoot} ${AnimationClassNames.slideDownIn10}`}
            role="dialog"
            aria-label="Search"
          >
            <div className={searchTopWrap}>
              <SearchBox
                placeholder="Search across Dynamics 365"
                value={searchQuery}
                onChange={(_, v) => setSearchQuery(v || "")}
                onClear={() => setSearchQuery("")}
                onSearch={() => openFullSearch()}
                styles={{
                  root: { height: 34, borderRadius: 2 },
                  field: { fontSize: 13 },
                }}
              />
            </div>

            <div className={searchScrollArea}>
              {!searchQuery.trim() ? (
                <>
                  {recentSearches.length > 0 && (
                    <>
                      <div className={searchSectionHeader}>
                        <span>Recent</span>
                        <button
                          className={searchFooterBtn}
                          type="button"
                          onClick={() => setRecentSearches([])}
                          style={{ fontSize: 11, padding: "2px 6px" }}
                        >
                          Clear
                        </button>
                      </div>
                      <div className={searchChipRow}>
                        {recentSearches.map((q) => (
                          <button
                            key={q}
                            type="button"
                            className={searchChip}
                            onClick={() => runRecent(q)}
                          >
                            <FontIcon
                              iconName="History"
                              style={{ fontSize: 10, color: "#605e5c" }}
                            />
                            {q}
                            <span
                              role="button"
                              tabIndex={-1}
                              onClick={(e) => {
                                e.stopPropagation();
                                removeRecent(q);
                              }}
                              className={mergeStyles({
                                width: 14,
                                height: 14,
                                marginLeft: 2,
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "#a19f9d",
                                fontSize: 8,
                                selectors: {
                                  ":hover": {
                                    background: "#d2d0ce",
                                    color: "#201f1e",
                                  },
                                },
                              })}
                              aria-label={`Remove ${q} from recent searches`}
                            >
                              <FontIcon iconName="Cancel" />
                            </span>
                          </button>
                        ))}
                      </div>
                    </>
                  )}

                  <div className={searchSectionHeader}>Suggested for you</div>
                  {SUGGESTED_SEARCHES.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      className={searchSuggestion}
                      onClick={() => runRecent(s.label)}
                    >
                      <span
                        className={mergeStyles({
                          width: 28,
                          height: 28,
                          borderRadius: 4,
                          background: `${s.color}1A`,
                          color: s.color,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 13,
                          flexShrink: 0,
                        })}
                      >
                        <FontIcon iconName={s.icon} />
                      </span>
                      <span style={{ flex: 1 }}>{s.label}</span>
                      <FontIcon
                        iconName="ChevronRight"
                        style={{ fontSize: 10, color: "#a19f9d" }}
                      />
                    </button>
                  ))}

                  <div className={searchSectionHeader}>Quick filters</div>
                  <div className={searchChipRow}>
                    {[
                      { l: "Work orders", i: "WorkItem" },
                      { l: "Files", i: "OpenFile" },
                      { l: "People", i: "Contact" },
                      { l: "Sites", i: "SharepointLogo" },
                    ].map((f) => (
                      <button
                        key={f.l}
                        type="button"
                        className={searchChip}
                        onClick={() => runRecent(f.l.toLowerCase())}
                      >
                        <FontIcon
                          iconName={f.i}
                          style={{ fontSize: 11, color: "#605e5c" }}
                        />
                        {f.l}
                      </button>
                    ))}
                  </div>
                </>
              ) : searchResults.length === 0 ? (
                <div className={searchEmpty}>
                  <span
                    className={mergeStyles({
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      background: "#f3f2f1",
                      color: "#a19f9d",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 18,
                      marginBottom: 4,
                    })}
                  >
                    <FontIcon iconName="SearchAndApps" />
                  </span>
                  <Text
                    styles={{
                      root: { fontSize: 14, fontWeight: 600, color: "#201f1e" },
                    }}
                  >
                    No results for &ldquo;{searchQuery}&rdquo;
                  </Text>
                  <Text styles={{ root: { fontSize: 12, color: "#605e5c" } }}>
                    Check spelling or try fewer words.
                  </Text>
                </div>
              ) : (
                (["work-order", "file", "person", "site", "command"] as SearchKind[]).map(
                  (kind) => {
                    const items = groupedResults[kind];
                    if (items.length === 0) return null;
                    const meta = SEARCH_KIND_META[kind];
                    return (
                      <div key={kind}>
                        <div className={searchSectionHeader}>
                          <span>
                            {meta.label}
                            {items.length > 1 ? "s" : ""}
                          </span>
                          <span style={{ fontSize: 10, color: "#a19f9d" }}>
                            {items.length}
                          </span>
                        </div>
                        {items.slice(0, 4).map((r) => (
                          <button
                            key={r.id}
                            type="button"
                            className={searchRow}
                            onClick={openFullSearch}
                          >
                            <span className={searchIcon(meta.color)}>
                              <FontIcon iconName={r.icon || meta.icon} />
                            </span>
                            <span className={searchBody}>
                              <span className={searchTitle}>
                                {highlight(r.title, searchQuery)}
                              </span>
                              <span className={searchMeta}>
                                <span className={searchKind(meta.color)}>
                                  {meta.label}
                                </span>
                                <span
                                  style={{
                                    whiteSpace: "nowrap",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                  }}
                                >
                                  {highlight(r.meta, searchQuery)}
                                </span>
                              </span>
                            </span>
                          </button>
                        ))}
                      </div>
                    );
                  },
                )
              )}
            </div>

            <div className={searchFooter}>
              <span
                style={{
                  fontSize: 11,
                  color: "#a19f9d",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  paddingLeft: 4,
                }}
              >
                Press
                <span className={searchKbd}>Enter</span>
                to see all results
              </span>
              <span style={{ flex: 1 }} />
              <button
                className={searchFooterBtn}
                type="button"
                onClick={openFullSearch}
              >
                {searchQuery.trim()
                  ? `See all results for "${
                      searchQuery.length > 14
                        ? searchQuery.slice(0, 14) + "…"
                        : searchQuery
                    }"`
                  : "Open search"}
                <FontIcon iconName="ChevronRight" style={{ fontSize: 10 }} />
              </button>
            </div>
          </div>
        </Callout>
      )}
      <span
        ref={(el) => {
          bellRef.current = el;
        }}
        className={bellWrap}
      >
        <IconButton
          iconProps={{ iconName: "Ringer" }}
          styles={headerIconButton}
          ariaLabel={
            unreadCount > 0
              ? `Notifications · ${unreadCount} unread`
              : "Notifications"
          }
          title="Notifications"
          onClick={() => setNotifsOpen((o) => !o)}
          aria-haspopup="dialog"
          aria-expanded={notifsOpen}
        />
        {unreadCount > 0 && (
          <span className={bellBadge} aria-hidden>
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </span>

      {notifsOpen && (
        <Callout
          target={bellRef.current}
          onDismiss={() => setNotifsOpen(false)}
          directionalHint={DirectionalHint.bottomRightEdge}
          gapSpace={0}
          isBeakVisible={false}
          setInitialFocus
          styles={{
            root: { borderRadius: 2 },
            calloutMain: {
              borderRadius: 2,
              boxShadow:
                "0 6.4px 14.4px rgba(0,0,0,0.18), 0 1.2px 3.6px rgba(0,0,0,0.12)",
            },
          }}
        >
          <div
            className={`${notifsRoot} ${AnimationClassNames.slideDownIn10}`}
            role="dialog"
            aria-label="Notifications"
          >
            <div className={notifsHeader}>
              <span className={notifsTitle}>
                Notifications
                {unreadCount > 0 && (
                  <span className={notifsCountPill}>{unreadCount}</span>
                )}
              </span>
              <div className={notifsHeaderActions}>
                <button
                  className={notifsMarkAll}
                  type="button"
                  onClick={markAllRead}
                  disabled={unreadCount === 0}
                >
                  Mark all as read
                </button>
                <IconButton
                  iconProps={{ iconName: "Settings" }}
                  title="Notification settings"
                  ariaLabel="Notification settings"
                  styles={{
                    root: { height: 28, width: 28 },
                    icon: { fontSize: 14, color: "#605e5c" },
                  }}
                />
              </div>
            </div>

            <div className={notifsTabs} role="tablist">
              {[
                { key: "all" as const, label: "All", count: notifications.length },
                { key: "unread" as const, label: "Unread", count: unreadCount },
                { key: "mentions" as const, label: "@Mentions", count: mentionCount },
                { key: "approvals" as const, label: "Approvals", count: approvalCount },
              ].map((t) => {
                const active = notifFilter === t.key;
                return (
                  <button
                    key={t.key}
                    className={notifTab(active)}
                    onClick={() => setNotifFilter(t.key)}
                    role="tab"
                    aria-selected={active}
                    type="button"
                  >
                    {t.label}
                    <span className={notifTabCount(active)}>{t.count}</span>
                  </button>
                );
              })}
            </div>

            <div className={notifsList}>
              {filteredNotifs.length === 0 ? (
                <div className={notifsEmpty}>
                  <span className={notifsEmptyIcon}>
                    <FontIcon iconName="CheckMark" />
                  </span>
                  <Text
                    styles={{
                      root: {
                        fontSize: 14,
                        fontWeight: 600,
                        color: "#201f1e",
                      },
                    }}
                  >
                    You&apos;re all caught up
                  </Text>
                  <Text styles={{ root: { fontSize: 12, color: "#605e5c" } }}>
                    {notifFilter === "unread"
                      ? "Nothing new since you last checked."
                      : notifFilter === "mentions"
                      ? "No new mentions."
                      : notifFilter === "approvals"
                      ? "No approvals waiting for you."
                      : "Nothing here."}
                  </Text>
                </div>
              ) : (
                (["today", "yesterday", "earlier"] as NotifGroup[]).map((g) => {
                  const items = groupedNotifs[g];
                  if (items.length === 0) return null;
                  return (
                    <div key={g}>
                      <div className={notifsSectionHeader}>{GROUP_LABEL[g]}</div>
                      {items.map((n) => {
                        const cat = CATEGORY_META[n.category];
                        return (
                          <button
                            key={n.id}
                            type="button"
                            className={notifRow(n.unread)}
                            onClick={() => markOneRead(n.id)}
                          >
                            <span className={notifAvatarWrap}>
                              {n.actor ? (
                                <Persona
                                  imageInitials={n.actor.initials}
                                  size={PersonaSize.size32}
                                  hidePersonaDetails
                                  initialsColor={n.actor.color}
                                />
                              ) : (
                                <span
                                  className={notifSystemIcon(
                                    n.systemColor || cat.color,
                                  )}
                                >
                                  <FontIcon
                                    iconName={n.systemIcon || cat.icon}
                                  />
                                </span>
                              )}
                              {n.actor && (
                                <span
                                  className={notifCategoryBadge(cat.color)}
                                  title={cat.label}
                                >
                                  <FontIcon iconName={cat.icon} />
                                </span>
                              )}
                            </span>
                            <span className={notifBody}>
                              <span
                                className={notifSubject}
                                style={{
                                  fontWeight: n.unread ? 500 : 400,
                                }}
                              >
                                {n.subject}
                              </span>
                              {n.preview && (
                                <span className={notifPreview}>
                                  &ldquo;{n.preview}&rdquo;
                                </span>
                              )}
                              <span className={notifMetaLine}>
                                {n.contextLabel && (
                                  <>
                                    <span
                                      style={{
                                        color: "#605e5c",
                                        whiteSpace: "nowrap",
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                        maxWidth: 220,
                                      }}
                                    >
                                      {n.contextLabel}
                                    </span>
                                    <span style={{ color: "#a19f9d" }}>·</span>
                                  </>
                                )}
                                <span>{n.time}</span>
                              </span>
                              {n.approval && (
                                <span style={{ display: "flex" }}>
                                  <button
                                    type="button"
                                    className={notifInlineCta}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      markOneRead(n.id);
                                    }}
                                  >
                                    <FontIcon
                                      iconName="CheckMark"
                                      style={{ fontSize: 10 }}
                                    />
                                    Approve
                                  </button>
                                  <button
                                    type="button"
                                    className={notifInlineCtaSecondary}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      markOneRead(n.id);
                                    }}
                                  >
                                    Decline
                                  </button>
                                </span>
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            <div className={notifsFooter}>
              <button className={notifsFooterBtn} type="button">
                <FontIcon iconName="Settings" style={{ fontSize: 13 }} />
                Notification settings
              </button>
              <span style={{ flex: 1 }} />
              <button
                className={notifsFooterBtn}
                type="button"
                onClick={() => {
                  setNotifsOpen(false);
                  if (typeof window !== "undefined") {
                    window.location.href = "/layouts/notifications";
                  }
                }}
              >
                View all notifications
                <FontIcon iconName="ChevronRight" style={{ fontSize: 10 }} />
              </button>
            </div>
          </div>
        </Callout>
      )}
      <IconButton
        iconProps={{ iconName: "Lightbulb" }}
        styles={headerIconButton}
        ariaLabel="Tips"
        title="Tips"
      />
      <span
        ref={(el) => {
          quickAnchorRef.current = el;
        }}
        style={{ display: "inline-flex" }}
      >
        <IconButton
          iconProps={{ iconName: "Add" }}
          styles={headerIconButton}
          ariaLabel="Quick create"
          title="Quick create"
          onClick={() => setQuickOpen((o) => !o)}
          aria-haspopup="dialog"
          aria-expanded={quickOpen}
        />
      </span>

      {quickOpen && (
        <Callout
          target={quickAnchorRef.current}
          onDismiss={() => {
            setQuickOpen(false);
            setQuickQuery("");
          }}
          directionalHint={DirectionalHint.bottomRightEdge}
          gapSpace={0}
          isBeakVisible={false}
          setInitialFocus
          styles={{
            root: { borderRadius: 2 },
            calloutMain: {
              borderRadius: 2,
              boxShadow:
                "0 6.4px 14.4px rgba(0,0,0,0.18), 0 1.2px 3.6px rgba(0,0,0,0.12)",
            },
          }}
        >
          <div
            className={`${quickRoot} ${AnimationClassNames.slideDownIn10}`}
            role="dialog"
            aria-label="Quick create"
          >
            <div className={quickHeader}>
              <span className={quickTitle}>Quick create</span>
              <IconButton
                iconProps={{ iconName: "Settings" }}
                title="Customize quick create"
                ariaLabel="Customize quick create"
                styles={{
                  root: { height: 24, width: 24 },
                  icon: { fontSize: 12, color: "#605e5c" },
                }}
              />
            </div>

            <div className={quickSearchWrap}>
              <SearchBox
                placeholder="Find a record type"
                value={quickQuery}
                onChange={(_, v) => setQuickQuery(v || "")}
                onClear={() => setQuickQuery("")}
                styles={{
                  root: { height: 30, borderRadius: 2 },
                  field: { fontSize: 13 },
                }}
              />
            </div>

            <div className={quickList}>
              {filteredQuick.length === 0 ? (
                <div className={quickEmpty}>
                  <FontIcon
                    iconName="SearchAndApps"
                    style={{ fontSize: 22, color: "#a19f9d" }}
                  />
                  <span>No record types match &ldquo;{quickQuery}&rdquo;</span>
                </div>
              ) : (
                <>
                  {quickRecent.length > 0 && !quickQuery.trim() && (
                    <>
                      <div className={quickSectionHeader}>Recent</div>
                      {quickRecent.map((e) => (
                        <button
                          key={e.key}
                          type="button"
                          className={quickRow}
                          onClick={openCreate}
                        >
                          <span className={quickRowIcon(e.color)}>
                            <FontIcon iconName={e.icon} />
                          </span>
                          <span className={quickRowLabel}>{e.name}</span>
                          {e.shortcut && (
                            <span className={quickShortcut}>{e.shortcut}</span>
                          )}
                        </button>
                      ))}
                    </>
                  )}

                  {(quickRecords.length > 0 ||
                    (quickQuery.trim() &&
                      quickRecent.some((e) => e.group === "records"))) && (
                    <>
                      <div className={quickSectionHeader}>
                        {QUICK_GROUP_LABEL.records}
                      </div>
                      {(quickQuery.trim()
                        ? filteredQuick.filter((e) => e.group === "records")
                        : quickRecords
                      ).map((e) => (
                        <button
                          key={e.key}
                          type="button"
                          className={quickRow}
                          onClick={openCreate}
                        >
                          <span className={quickRowIcon(e.color)}>
                            <FontIcon iconName={e.icon} />
                          </span>
                          <span className={quickRowLabel}>{e.name}</span>
                          {e.shortcut && (
                            <span className={quickShortcut}>{e.shortcut}</span>
                          )}
                        </button>
                      ))}
                    </>
                  )}

                  {quickActivities.length > 0 && (
                    <>
                      <div className={quickSectionHeader}>
                        {QUICK_GROUP_LABEL.activities}
                      </div>
                      {quickActivities.map((e) => (
                        <button
                          key={e.key}
                          type="button"
                          className={quickRow}
                          onClick={openCreate}
                        >
                          <span className={quickRowIcon(e.color)}>
                            <FontIcon iconName={e.icon} />
                          </span>
                          <span className={quickRowLabel}>{e.name}</span>
                        </button>
                      ))}
                    </>
                  )}
                </>
              )}
            </div>

            <div className={quickFooter}>
              <button
                className={notifsFooterBtn}
                type="button"
                onClick={openCreate}
              >
                <FontIcon iconName="OpenInNewWindow" style={{ fontSize: 12 }} />
                Advanced create
                <FontIcon
                  iconName="ChevronRight"
                  style={{ fontSize: 10, marginLeft: "auto" }}
                />
              </button>
            </div>
          </div>
        </Callout>
      )}
      <IconButton
        iconProps={{ iconName: "Filter" }}
        styles={headerIconButton}
        ariaLabel="Advanced find"
        title="Advanced find"
      />
      <IconButton
        iconProps={{ iconName: "Settings" }}
        styles={headerIconButton}
        ariaLabel="Settings"
        title="Settings"
      />
      <IconButton
        iconProps={{ iconName: "Unknown" }}
        styles={headerIconButton}
        ariaLabel="Help"
        title="Help"
      />

      <button
        ref={avatarRef}
        type="button"
        className={avatarButton}
        onClick={() => setAccountOpen((o) => !o)}
        aria-label={`Account · ${userName}`}
        aria-haspopup="dialog"
        aria-expanded={accountOpen}
      >
        <Persona
          text={userName}
          imageInitials={userInitials}
          size={PersonaSize.size32}
          presence={presence}
          hidePersonaDetails
          initialsColor={9}
        />
      </button>

      {accountOpen && (
        <Callout
          target={avatarRef.current}
          onDismiss={() => {
            setAccountOpen(false);
            setPresenceMenuOpen(false);
          }}
          directionalHint={DirectionalHint.bottomRightEdge}
          gapSpace={0}
          isBeakVisible={false}
          setInitialFocus
          styles={{
            root: { borderRadius: 2 },
            calloutMain: {
              borderRadius: 2,
              boxShadow:
                "0 6.4px 14.4px rgba(0,0,0,0.18), 0 1.2px 3.6px rgba(0,0,0,0.12)",
            },
          }}
        >
          <div
            className={`${flyoutRoot} ${AnimationClassNames.slideDownIn10}`}
            role="dialog"
            aria-label="Account"
          >
            {/* Tenant strip */}
            <div className={tenantStrip}>
              <span>{tenantName}</span>
              <button
                className={signOutLink}
                type="button"
                onClick={() => setAccountOpen(false)}
              >
                Sign out
              </button>
            </div>

            {/* Persona block */}
            <div className={personaBlock}>
              <Persona
                imageInitials={userInitials}
                size={PersonaSize.size72}
                presence={presence}
                hidePersonaDetails
                initialsColor={9}
              />
              <div className={personaText}>
                <div className={personaName}>{userName}</div>
                <div className={personaEmail}>{userEmail}</div>
                <div className={personaRole}>{userRole}</div>
              </div>
            </div>

            <div className={viewAccountWrap}>
              <DefaultButton
                text="View account"
                iconProps={{ iconName: "ContactCard" }}
                styles={{
                  root: {
                    width: "100%",
                    height: 32,
                    borderRadius: 2,
                    borderColor: "#d2d0ce",
                  },
                  label: { fontWeight: 600 },
                }}
                onClick={() => setAccountOpen(false)}
              />
            </div>

            <div className={sectionDivider} />

            {/* Presence row */}
            <button
              ref={presenceRowRef}
              className={menuRow}
              type="button"
              onClick={() => setPresenceMenuOpen((o) => !o)}
              aria-haspopup="menu"
              aria-expanded={presenceMenuOpen}
            >
              <span className={menuIconCell}>
                <span className={presenceDot(meta.color)} />
              </span>
              <span className={menuLabel}>{meta.label}</span>
              <FontIcon iconName="ChevronRight" className={menuCaret} />
            </button>

            {/* Set status message */}
            <button className={menuRow} type="button">
              <span className={menuIconCell}>
                <FontIcon iconName="Comment" />
              </span>
              <span className={menuLabel}>Set status message</span>
            </button>

            <div className={sectionDivider} />

            {/* Profile links */}
            <button className={menuRow} type="button">
              <span className={menuIconCell}>
                <FontIcon iconName="Globe" />
              </span>
              <span className={menuLabel}>My Microsoft 365 profile</span>
              <FontIcon iconName="OpenInNewWindow" className={menuCaret} />
            </button>
            <button className={menuRow} type="button">
              <span className={menuIconCell}>
                <FontIcon iconName="Contact" />
              </span>
              <span className={menuLabel}>My {appName} profile</span>
              <FontIcon iconName="ChevronRight" className={menuCaret} />
            </button>
            <button className={menuRow} type="button">
              <span className={menuIconCell}>
                <FontIcon iconName="Settings" />
              </span>
              <span className={menuLabel}>Personalization settings</span>
              <FontIcon iconName="ChevronRight" className={menuCaret} />
            </button>

            <div className={sectionDivider} />

            <div className={sectionHeader}>Other accounts</div>
            <div className={altAccountRow}>
              <Persona
                imageInitials="AL"
                size={PersonaSize.size32}
                hidePersonaDetails
                initialsColor={6}
                presence={PersonaPresence.online}
              />
              <div className={altAccountText}>
                <span className={altAccountName}>Annie Lindqvist</span>
                <span className={altAccountEmail}>annie.lindqvist@contoso.com</span>
              </div>
              <FontIcon iconName="ChevronRight" className={menuCaret} />
            </div>
            <button className={menuRow} type="button">
              <span className={menuIconCell}>
                <FontIcon iconName="AddFriend" />
              </span>
              <span className={menuLabel}>Sign in with a different account</span>
            </button>
          </div>

          {/* Nested presence picker */}
          {presenceMenuOpen && (
            <Callout
              target={presenceRowRef.current}
              onDismiss={() => setPresenceMenuOpen(false)}
              directionalHint={DirectionalHint.rightTopEdge}
              gapSpace={2}
              isBeakVisible={false}
              styles={{
                root: { borderRadius: 2 },
                calloutMain: {
                  borderRadius: 2,
                  boxShadow:
                    "0 6.4px 14.4px rgba(0,0,0,0.18), 0 1.2px 3.6px rgba(0,0,0,0.12)",
                },
              }}
            >
              <div
                className={`${presenceMenuRoot} ${AnimationClassNames.fadeIn100}`}
                role="menu"
              >
                {PRESENCE_OPTIONS.map((p) => {
                  const selected = p.value === presence && p.label === meta.label;
                  return (
                    <button
                      key={p.key}
                      className={presenceMenuItem(selected)}
                      role="menuitemradio"
                      aria-checked={selected}
                      type="button"
                      onClick={() => {
                        setPresence(p.value);
                        setPresenceMenuOpen(false);
                      }}
                    >
                      <span className={presenceDot(p.color)} />
                      <span style={{ flex: 1 }}>{p.label}</span>
                      {selected && (
                        <FontIcon
                          iconName="CheckMark"
                          style={{ color: "#0078d4", fontSize: 12 }}
                        />
                      )}
                    </button>
                  );
                })}
                <div className={sectionDivider} />
                <button className={presenceMenuItem(false)} type="button">
                  <FontIcon
                    iconName="DateTime"
                    style={{ fontSize: 12, color: "#605e5c", marginLeft: 1 }}
                  />
                  <span style={{ flex: 1 }}>Duration…</span>
                </button>
                <button className={presenceMenuItem(false)} type="button">
                  <FontIcon
                    iconName="Cancel"
                    style={{ fontSize: 11, color: "#605e5c", marginLeft: 1 }}
                  />
                  <span style={{ flex: 1 }}>Reset status</span>
                </button>
              </div>
            </Callout>
          )}
        </Callout>
      )}
    </header>
  );
}
