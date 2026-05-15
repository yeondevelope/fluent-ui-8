"use client";

import { useMemo, useState } from "react";
import {
  Stack,
  Text,
  Breadcrumb,
  IBreadcrumbItem,
  CommandBar,
  ICommandBarItemProps,
  SearchBox,
  Persona,
  PersonaSize,
  Pivot,
  PivotItem,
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
type FileKind = "folder" | "word" | "excel" | "powerpoint" | "pdf" | "image" | "text" | "video";
type Sharing = "private" | "shared" | "anyone-link";

type FileItem = {
  id: string;
  kind: FileKind;
  name: string;
  modified: string;
  modifiedBy: { name: string; initials: string };
  size?: string;
  sharing: Sharing;
  sharedWith?: { name: string; initials: string }[];
};

const itemsInRoot: FileItem[] = [
  { id: "f1", kind: "folder", name: "Contracts", modified: "May 12, 2026", modifiedBy: { name: "Maor Sharett", initials: "MS" }, sharing: "shared", sharedWith: [{ name: "MS", initials: "MS" }, { name: "TR", initials: "TR" }] },
  { id: "f2", kind: "folder", name: "Customer reports", modified: "May 10, 2026", modifiedBy: { name: "Annie Lindqvist", initials: "AL" }, sharing: "shared" },
  { id: "f3", kind: "folder", name: "Photos", modified: "Yesterday", modifiedBy: { name: "Annie Lindqvist", initials: "AL" }, sharing: "private" },
  { id: "f4", kind: "folder", name: "Site manuals", modified: "Apr 28, 2026", modifiedBy: { name: "Maor Sharett", initials: "MS" }, sharing: "anyone-link" },
  { id: "f5", kind: "folder", name: "Receipts", modified: "Apr 22, 2026", modifiedBy: { name: "Ted Randall", initials: "TR" }, sharing: "private" },

  { id: "d1", kind: "word", name: "WO-1044 Fire Panel Report.docx", modified: "9:42 AM today", modifiedBy: { name: "Annie Lindqvist", initials: "AL" }, size: "284 KB", sharing: "shared" },
  { id: "d2", kind: "excel", name: "Q1 2026 KPIs.xlsx", modified: "Yesterday · 3:14 PM", modifiedBy: { name: "Maor Sharett", initials: "MS" }, size: "1.2 MB", sharing: "shared" },
  { id: "d3", kind: "image", name: "fire-panel-zone4.jpg", modified: "8:36 AM today", modifiedBy: { name: "Annie Lindqvist", initials: "AL" }, size: "2.1 MB", sharing: "private" },
  { id: "d4", kind: "pdf", name: "HVAC Maintenance Guide.pdf", modified: "May 8, 2026", modifiedBy: { name: "Daisy Phillips", initials: "DP" }, size: "5.4 MB", sharing: "anyone-link" },
  { id: "d5", kind: "powerpoint", name: "Site Survey — Litware.pptx", modified: "May 7, 2026", modifiedBy: { name: "Ted Randall", initials: "TR" }, size: "8.7 MB", sharing: "shared" },
  { id: "d6", kind: "pdf", name: "Contoso SLA agreement.pdf", modified: "May 4, 2026", modifiedBy: { name: "Maor Sharett", initials: "MS" }, size: "412 KB", sharing: "private" },
  { id: "d7", kind: "image", name: "service-truck-inspection-5-12.jpg", modified: "May 12, 2026", modifiedBy: { name: "Ted Randall", initials: "TR" }, size: "3.2 MB", sharing: "private" },
  { id: "d8", kind: "word", name: "Refrigerant calibration notes.docx", modified: "May 11, 2026", modifiedBy: { name: "Annie Lindqvist", initials: "AL" }, size: "92 KB", sharing: "shared" },
  { id: "d9", kind: "excel", name: "Annie — schedule May 2026.xlsx", modified: "May 1, 2026", modifiedBy: { name: "Maor Sharett", initials: "MS" }, size: "210 KB", sharing: "shared" },
  { id: "d10", kind: "text", name: "On-call rota.txt", modified: "Apr 30, 2026", modifiedBy: { name: "Maor Sharett", initials: "MS" }, size: "4 KB", sharing: "shared" },
];

const recentActivity = [
  { time: "9:42 AM today", icon: "Edit", color: "#0078d4", title: "Annie Lindqvist edited", desc: "Added zone 4 fault summary and customer notes" },
  { time: "8:36 AM today", icon: "Attach", color: "#605e5c", title: "Annie Lindqvist attached photo", desc: "fire-panel-zone4.jpg" },
  { time: "Yesterday", icon: "Comment", color: "#605e5c", title: "Maor Sharett commented", desc: "\"Make sure we get a screenshot of the panel before swap.\"" },
  { time: "May 12", icon: "Share", color: "#107c10", title: "Annie Lindqvist shared with team", desc: "Now visible to Field Service team" },
  { time: "May 12", icon: "Add", color: "#107c10", title: "Annie Lindqvist created", desc: "WO-1044 Fire Panel Report.docx" },
];

/* ─────────────────────────────────────────────────────────────────────────
 * Style atoms
 * ──────────────────────────────────────────────────────────────────────── */
const fileIconColors: Record<FileKind, { bg: string; color: string; icon: string; label: string }> = {
  folder:     { bg: "transparent",  color: "#ffb900", icon: "FabricFolderFill", label: "Folder" },
  word:       { bg: "#dbe6f4",      color: "#185abd", icon: "WordDocument",     label: "Word document" },
  excel:      { bg: "#d2efd9",      color: "#107c41", icon: "ExcelDocument",    label: "Excel workbook" },
  powerpoint: { bg: "#fce0d6",      color: "#c43e1c", icon: "PowerPointDocument", label: "PowerPoint" },
  pdf:        { bg: "#fad5d5",      color: "#b1242b", icon: "PDF",              label: "PDF" },
  image:      { bg: "#e6e0f1",      color: "#5c2d91", icon: "FileImage",        label: "Image" },
  text:       { bg: "#f3f2f1",      color: "#605e5c", icon: "TextDocument",     label: "Text" },
  video:      { bg: "#fde7e9",      color: "#a4373a", icon: "Video",            label: "Video" },
};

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

const pageTitleCls = mergeStyles({
  fontSize: 20,
  fontWeight: 600,
  color: "#201f1e",
});

const commandBarWrap = mergeStyles({
  background: "#ffffff",
  borderBottom: "1px solid #edebe9",
  flexShrink: 0,
});

const subBar = mergeStyles({
  background: "#ffffff",
  borderBottom: "1px solid #edebe9",
  padding: "8px 24px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 12,
  flexShrink: 0,
  flexWrap: "wrap",
});

const breadcrumbWrap = mergeStyles({
  display: "flex",
  alignItems: "center",
});

const filterChips = mergeStyles({
  display: "flex",
  gap: 6,
  flexWrap: "wrap",
});

const chipBtn = (active: boolean) =>
  mergeStyles({
    padding: "3px 12px",
    borderRadius: 14,
    fontSize: 12,
    fontWeight: 500,
    border: active ? "1px solid #0078d4" : "1px solid #d2d0ce",
    background: active ? "#deecf9" : "transparent",
    color: active ? "#005a9e" : "#605e5c",
    cursor: "pointer",
    transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}, color ${MotionDurations.duration1} ${MotionTimings.standard}, border-color ${MotionDurations.duration1} ${MotionTimings.standard}`,
    fontFamily: "inherit",
    selectors: {
      ":hover": { background: active ? "#deecf9" : "#f3f2f1" },
      ":focus-visible": { outline: "2px solid #0078d4", outlineOffset: "2px" },
    },
  });

const viewToggle = mergeStyles({
  display: "inline-flex",
  border: "1px solid #d2d0ce",
  borderRadius: 4,
  overflow: "hidden",
});

const viewBtn = (active: boolean) =>
  mergeStyles({
    width: 32,
    height: 28,
    border: "none",
    background: active ? "#deecf9" : "transparent",
    color: active ? "#005a9e" : "#605e5c",
    cursor: "pointer",
    transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}`,
    selectors: {
      ":hover": { background: active ? "#deecf9" : "#f3f2f1" },
    },
  });

const twoPane = mergeStyles({
  display: "flex",
  flex: 1,
  minHeight: 0,
});

const listPane = mergeStyles({
  flex: 1,
  minWidth: 0,
  display: "flex",
  flexDirection: "column",
  background: "#ffffff",
  minHeight: 0,
});

const listHeader = mergeStyles({
  display: "grid",
  gridTemplateColumns: "minmax(220px, 2fr) 160px 200px 100px 110px 40px",
  alignItems: "center",
  gap: 12,
  padding: "8px 24px",
  borderBottom: "1px solid #edebe9",
  background: "#ffffff",
  fontSize: 11,
  fontWeight: 600,
  color: "#605e5c",
  textTransform: "uppercase",
  letterSpacing: "0.4px",
  flexShrink: 0,
});

const listScroll = mergeStyles({
  flex: 1,
  overflow: "auto",
});

const fileRow = (active: boolean) =>
  mergeStyles({
    display: "grid",
    gridTemplateColumns: "minmax(220px, 2fr) 160px 200px 100px 110px 40px",
    alignItems: "center",
    gap: 12,
    padding: "8px 24px",
    minHeight: 44,
    borderTop: "1px solid #f3f2f1",
    background: active ? "#deecf9" : "transparent",
    borderLeft: `3px solid ${active ? "#0078d4" : "transparent"}`,
    cursor: "pointer",
    transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}`,
    selectors: {
      ":hover": { background: active ? "#deecf9" : "#f3f2f1" },
      "&:first-of-type": { borderTop: "none" },
    },
  });

const fileNameCell = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 12,
  minWidth: 0,
});

const fileIconBox = (kind: FileKind) => {
  const k = fileIconColors[kind];
  return mergeStyles({
    width: 28,
    height: 28,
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

const fileNameText = mergeStyles({
  fontSize: 14,
  color: "#201f1e",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

const cellText = mergeStyles({
  fontSize: 13,
  color: "#605e5c",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

const sharingChip = (kind: Sharing) => {
  const map: Record<Sharing, { bg: string; color: string; icon: string; label: string }> = {
    private:      { bg: "#f3f2f1", color: "#605e5c", icon: "Lock",   label: "Private" },
    shared:       { bg: "#deecf9", color: "#005a9e", icon: "People", label: "Shared" },
    "anyone-link":{ bg: "#dff6dd", color: "#0b6a0b", icon: "Link",   label: "Anyone with link" },
  };
  const c = map[kind];
  return { c };
};

const sharingCell = mergeStyles({
  display: "inline-flex",
  alignItems: "center",
  gap: 4,
  fontSize: 12,
  padding: "1px 8px",
  borderRadius: 2,
});

const gridScroll = mergeStyles({
  flex: 1,
  overflow: "auto",
  padding: "16px 24px 24px",
});

const grid = mergeStyles({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
  gap: 12,
});

const gridCard = (active: boolean) =>
  mergeStyles({
    background: active ? "#deecf9" : "#ffffff",
    border: `1px solid ${active ? "#0078d4" : "#edebe9"}`,
    borderRadius: 4,
    padding: 12,
    boxShadow:
      "0 1.6px 3.6px rgba(0,0,0,0.05), 0 0.3px 0.9px rgba(0,0,0,0.04)",
    cursor: "pointer",
    transition: `box-shadow ${MotionDurations.duration2} ${MotionTimings.standard}, transform ${MotionDurations.duration2} ${MotionTimings.standard}, border-color ${MotionDurations.duration1} ${MotionTimings.standard}`,
    display: "flex",
    flexDirection: "column",
    gap: 8,
    selectors: {
      ":hover": {
        boxShadow:
          "0 3.2px 7.2px rgba(0,0,0,0.10), 0 0.6px 1.8px rgba(0,0,0,0.10)",
        transform: "translateY(-1px)",
      },
    },
  });

const gridPreview = (kind: FileKind) => {
  const k = fileIconColors[kind];
  return mergeStyles({
    height: 80,
    background: k.bg,
    color: k.color,
    borderRadius: 4,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 36,
  });
};

const detailsPane = mergeStyles({
  width: 340,
  flexShrink: 0,
  borderLeft: "1px solid #edebe9",
  background: "#ffffff",
  display: "flex",
  flexDirection: "column",
  minHeight: 0,
});

const detailsHeader = mergeStyles({
  padding: "12px 16px",
  borderBottom: "1px solid #edebe9",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 8,
  flexShrink: 0,
});

const detailsScroll = mergeStyles({
  flex: 1,
  overflowY: "auto",
  padding: 16,
  display: "flex",
  flexDirection: "column",
  gap: 16,
});

const detailsPreview = (kind: FileKind) => {
  const k = fileIconColors[kind];
  return mergeStyles({
    background: k.bg,
    color: k.color,
    height: 140,
    borderRadius: 4,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 56,
  });
};

const detailsName = mergeStyles({
  fontSize: 15,
  fontWeight: 600,
  color: "#201f1e",
});

const detailsSub = mergeStyles({
  fontSize: 12,
  color: "#605e5c",
});

const propRow = mergeStyles({
  display: "flex",
  flexDirection: "column",
  gap: 2,
  padding: "8px 0",
  borderTop: "1px solid #f3f2f1",
  selectors: { "&:first-of-type": { borderTop: "none", paddingTop: 0 } },
});

const propLabel = mergeStyles({
  fontSize: 11,
  color: "#605e5c",
  textTransform: "uppercase",
  letterSpacing: "0.3px",
});

const propValue = mergeStyles({
  fontSize: 13,
  color: "#201f1e",
});

const timelineList = mergeStyles({
  display: "flex",
  flexDirection: "column",
});

const timelineItem = mergeStyles({
  display: "flex",
  gap: 10,
  paddingBottom: 14,
  position: "relative",
  selectors: {
    ":not(:last-child)::after": {
      content: '""',
      position: "absolute",
      left: 11,
      top: 24,
      bottom: 0,
      width: 1,
      background: "#edebe9",
    },
  },
});

const timelineDot = (color: string) =>
  mergeStyles({
    width: 24,
    height: 24,
    borderRadius: "50%",
    background: "#ffffff",
    border: `2px solid ${color}`,
    color,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    fontSize: 10,
    zIndex: 1,
  });

/* ─────────────────────────────────────────────────────────────────────────
 * Helpers
 * ──────────────────────────────────────────────────────────────────────── */
function FileIcon({ kind }: { kind: FileKind }) {
  const k = fileIconColors[kind];
  return (
    <span className={fileIconBox(kind)} aria-label={k.label}>
      <FontIcon iconName={k.icon} />
    </span>
  );
}

function SharingPill({ kind }: { kind: Sharing }) {
  const { c } = sharingChip(kind);
  return (
    <span className={sharingCell} style={{ background: c.bg, color: c.color }}>
      <FontIcon iconName={c.icon} style={{ fontSize: 12 }} />
      {c.label}
    </span>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
 * Command bar config
 * ──────────────────────────────────────────────────────────────────────── */
const buildCommandItems = (hasSelection: boolean): ICommandBarItemProps[] => [
  {
    key: "new",
    text: "New",
    iconProps: { iconName: "Add" },
    split: true,
    subMenuProps: {
      items: [
        { key: "folder", text: "Folder", iconProps: { iconName: "FabricNewFolder" } },
        { key: "word", text: "Word document", iconProps: { iconName: "WordDocument" } },
        { key: "excel", text: "Excel workbook", iconProps: { iconName: "ExcelDocument" } },
        { key: "ppt", text: "PowerPoint presentation", iconProps: { iconName: "PowerPointDocument" } },
        { key: "link", text: "Link", iconProps: { iconName: "Link" } },
      ],
    },
  },
  { key: "upload", text: "Upload", iconProps: { iconName: "Upload" }, subMenuProps: {
    items: [
      { key: "files", text: "Files", iconProps: { iconName: "Document" } },
      { key: "folder", text: "Folder", iconProps: { iconName: "FabricFolder" } },
    ],
  }},
  { key: "share", text: "Share", iconProps: { iconName: "Share" }, disabled: !hasSelection },
  { key: "download", text: "Download", iconProps: { iconName: "Download" }, disabled: !hasSelection },
  { key: "delete", text: "Delete", iconProps: { iconName: "Delete" }, disabled: !hasSelection },
  { key: "rename", text: "Rename", iconProps: { iconName: "Edit" }, disabled: !hasSelection },
  { key: "move", text: "Move", iconProps: { iconName: "MoveToFolder" }, disabled: !hasSelection },
  { key: "sync", text: "Sync", iconProps: { iconName: "Sync" } },
];

const farItems: ICommandBarItemProps[] = [
  {
    key: "search",
    onRender: () => (
      <div style={{ display: "flex", alignItems: "center", height: 40 }}>
        <SearchBox placeholder="Search files" styles={{ root: { width: 240 } }} />
      </div>
    ),
  },
];

const breadcrumbItems: IBreadcrumbItem[] = [
  { text: "Field Service", key: "fs" },
  { text: "Documents", key: "docs" },
  { text: "Work orders", key: "wo" },
  { text: "WO-1044", key: "wo1044", isCurrentItem: true },
];

/* ─────────────────────────────────────────────────────────────────────────
 * Page
 * ──────────────────────────────────────────────────────────────────────── */
type ViewMode = "list" | "grid";
type FilterKey = "all" | "documents" | "images" | "shared" | "recent";

export default function FilesPage() {
  const [view, setView] = useState<ViewMode>("list");
  const [filter, setFilter] = useState<FilterKey>("all");
  const [selectedId, setSelectedId] = useState<string | null>("d1");
  const [detailsOpen, setDetailsOpen] = useState(true);

  const filtered = useMemo(() => {
    return itemsInRoot.filter((it) => {
      if (filter === "documents") return ["word", "excel", "powerpoint", "pdf", "text"].includes(it.kind);
      if (filter === "images") return it.kind === "image" || it.kind === "video";
      if (filter === "shared") return it.sharing !== "private";
      if (filter === "recent") return it.modified.includes("today") || it.modified === "Yesterday";
      return true;
    });
  }, [filter]);

  const selected = filtered.find((f) => f.id === selectedId) ?? null;

  return (
    <AppShell appName="Dynamics 365" section="Field Service" activeNavKey="work-orders">
      <header className={pageHeader}>
        <Stack tokens={{ childrenGap: 4 }}>
          <Text className={pageTitleCls}>WO-1044 · Files</Text>
          <Text styles={{ root: { fontSize: 12, color: "#605e5c" } }}>
            10 items · last activity 9:42 AM today
          </Text>
        </Stack>
        <Stack horizontal tokens={{ childrenGap: 8 }}>
          <DefaultButton iconProps={{ iconName: "OpenInNewWindow" }} text="Open in OneDrive" />
          <IconButton iconProps={{ iconName: "Info" }} ariaLabel="Toggle details" onClick={() => setDetailsOpen((v) => !v)} />
        </Stack>
      </header>

      <div className={commandBarWrap}>
        <CommandBar
          items={buildCommandItems(!!selected)}
          farItems={farItems}
          ariaLabel="File actions"
        />
      </div>

      <div className={subBar}>
        <div className={breadcrumbWrap}>
          <Breadcrumb
            items={breadcrumbItems}
            maxDisplayedItems={5}
            styles={{
              root: { margin: 0 },
              item: { fontSize: 13 },
              itemLink: { fontSize: 13 },
            }}
          />
        </div>
        <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 12 }} wrap>
          <div className={filterChips}>
            {([
              { key: "all", label: "All" },
              { key: "documents", label: "Documents" },
              { key: "images", label: "Images & video" },
              { key: "shared", label: "Shared" },
              { key: "recent", label: "Recent" },
            ] as { key: FilterKey; label: string }[]).map((f) => (
              <button
                key={f.key}
                type="button"
                className={chipBtn(filter === f.key)}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className={viewToggle}>
            <button
              type="button"
              className={viewBtn(view === "list")}
              onClick={() => setView("list")}
              aria-label="List view"
              title="List view"
            >
              <FontIcon iconName="GroupedList" />
            </button>
            <button
              type="button"
              className={viewBtn(view === "grid")}
              onClick={() => setView("grid")}
              aria-label="Tile view"
              title="Tile view"
            >
              <FontIcon iconName="GridViewSmall" />
            </button>
          </div>
        </Stack>
      </div>

      <div className={twoPane}>
        <section className={listPane} aria-label="File list">
          {view === "list" ? (
            <>
              <div className={listHeader}>
                <span>Name</span>
                <span>Modified</span>
                <span>Modified by</span>
                <span>Size</span>
                <span>Sharing</span>
                <span />
              </div>
              {/* Re-key on filter+view so list swaps in place (fade). */}
              <div
                key={`list-${filter}`}
                className={`${listScroll} ${AnimationClassNames.fadeIn100}`}
              >
                {filtered.map((it) => (
                  <div
                    key={it.id}
                    className={fileRow(it.id === selectedId)}
                    onClick={() => setSelectedId(it.id)}
                    role="button"
                    tabIndex={0}
                  >
                    <div className={fileNameCell}>
                      <FileIcon kind={it.kind} />
                      <Text className={fileNameText}>{it.name}</Text>
                    </div>
                    <Text className={cellText}>{it.modified}</Text>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
                      <Persona
                        text={it.modifiedBy.name}
                        imageInitials={it.modifiedBy.initials}
                        size={PersonaSize.size24}
                        hidePersonaDetails
                      />
                      <Text className={cellText}>{it.modifiedBy.name}</Text>
                    </div>
                    <Text className={cellText}>{it.size ?? "—"}</Text>
                    <SharingPill kind={it.sharing} />
                    <IconButton
                      iconProps={{ iconName: "More" }}
                      ariaLabel="More actions"
                      styles={{ root: { width: 28, height: 28, padding: 0 } }}
                      onClick={(e) => { e.stopPropagation(); }}
                    />
                  </div>
                ))}
                {filtered.length === 0 ? (
                  <div style={{ padding: 32, textAlign: "center", color: "#a19f9d" }}>
                    No files match this filter.
                  </div>
                ) : null}
              </div>
            </>
          ) : (
            <div
              key={`grid-${filter}`}
              className={`${gridScroll} ${AnimationClassNames.fadeIn100}`}
            >
              <div className={grid}>
                {filtered.map((it) => (
                  <div
                    key={it.id}
                    className={gridCard(it.id === selectedId)}
                    onClick={() => setSelectedId(it.id)}
                    role="button"
                    tabIndex={0}
                  >
                    <div className={gridPreview(it.kind)}>
                      <FontIcon iconName={fileIconColors[it.kind].icon} />
                    </div>
                    <Stack tokens={{ childrenGap: 2 }} styles={{ root: { minWidth: 0 } }}>
                      <Text
                        block
                        styles={{
                          root: {
                            fontSize: 13,
                            fontWeight: 600,
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          },
                        }}
                      >
                        {it.name}
                      </Text>
                      <Text
                        block
                        styles={{
                          root: {
                            fontSize: 11,
                            color: "#605e5c",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          },
                        }}
                      >
                        {it.modified}
                      </Text>
                    </Stack>
                  </div>
                ))}
              </div>
              {filtered.length === 0 ? (
                <div style={{ padding: 32, textAlign: "center", color: "#a19f9d" }}>
                  No files match this filter.
                </div>
              ) : null}
            </div>
          )}
        </section>

        {detailsOpen ? (
          <aside className={detailsPane} aria-label="File details">
            <div className={detailsHeader}>
              <Text styles={{ root: { fontSize: 13, fontWeight: 600 } }}>Details</Text>
              <IconButton
                iconProps={{ iconName: "Cancel" }}
                ariaLabel="Close details"
                onClick={() => setDetailsOpen(false)}
                styles={{ root: { width: 28, height: 28, padding: 0 } }}
              />
            </div>

            {selected ? (
              <div className={detailsScroll}>
                <div className={detailsPreview(selected.kind)}>
                  <FontIcon iconName={fileIconColors[selected.kind].icon} />
                </div>

                <Stack tokens={{ childrenGap: 2 }}>
                  <Text className={detailsName}>{selected.name}</Text>
                  <Text className={detailsSub}>
                    {fileIconColors[selected.kind].label}
                    {selected.size ? ` · ${selected.size}` : ""}
                  </Text>
                </Stack>

                <Stack horizontal tokens={{ childrenGap: 8 }} wrap>
                  <DefaultButton iconProps={{ iconName: "OpenInNewWindow" }} text="Open" />
                  <DefaultButton iconProps={{ iconName: "Share" }} text="Share" />
                  <DefaultButton iconProps={{ iconName: "Download" }} text="Download" />
                </Stack>

                <Pivot
                  styles={{
                    link: { height: 36, lineHeight: "36px", fontSize: 13 },
                    linkIsSelected: { height: 36, lineHeight: "36px", fontSize: 13 },
                  }}
                >
                  <PivotItem headerText="Details" itemKey="details">
                    <Stack tokens={{ childrenGap: 0 }} styles={{ root: { marginTop: 12 } }}>
                      <div className={propRow}>
                        <Text className={propLabel}>Modified</Text>
                        <Text className={propValue}>{selected.modified}</Text>
                      </div>
                      <div className={propRow}>
                        <Text className={propLabel}>Modified by</Text>
                        <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 8 }} styles={{ root: { marginTop: 4 } }}>
                          <Persona
                            text={selected.modifiedBy.name}
                            imageInitials={selected.modifiedBy.initials}
                            size={PersonaSize.size24}
                            hidePersonaDetails
                          />
                          <Text className={propValue}>{selected.modifiedBy.name}</Text>
                        </Stack>
                      </div>
                      <div className={propRow}>
                        <Text className={propLabel}>Location</Text>
                        <Text className={propValue}>Field Service / Documents / Work orders / WO-1044</Text>
                      </div>
                      <div className={propRow}>
                        <Text className={propLabel}>Sharing</Text>
                        <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 6 }} styles={{ root: { marginTop: 4 } }}>
                          <SharingPill kind={selected.sharing} />
                          {selected.sharedWith?.length ? (
                            <Stack horizontal tokens={{ childrenGap: 0 }}>
                              {selected.sharedWith.slice(0, 4).map((p, i) => (
                                <div key={i} style={{ marginLeft: i === 0 ? 0 : -6, border: "2px solid #fff", borderRadius: "50%" }}>
                                  <Persona text={p.name} imageInitials={p.initials} size={PersonaSize.size24} hidePersonaDetails />
                                </div>
                              ))}
                            </Stack>
                          ) : null}
                        </Stack>
                      </div>
                      <div className={propRow}>
                        <Text className={propLabel}>Type</Text>
                        <Text className={propValue}>{fileIconColors[selected.kind].label}</Text>
                      </div>
                    </Stack>
                  </PivotItem>
                  <PivotItem headerText="Activity" itemKey="activity">
                    <div className={timelineList} style={{ marginTop: 12 }}>
                      {recentActivity.map((a, i) => (
                        <div key={i} className={timelineItem}>
                          <span className={timelineDot(a.color)}>
                            <FontIcon iconName={a.icon} />
                          </span>
                          <Stack tokens={{ childrenGap: 2 }} styles={{ root: { minWidth: 0 } }}>
                            <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 6 }} wrap>
                              <Text styles={{ root: { fontSize: 13, fontWeight: 500 } }}>{a.title}</Text>
                              <Text styles={{ root: { fontSize: 11, color: "#605e5c" } }}>· {a.time}</Text>
                            </Stack>
                            <Text styles={{ root: { fontSize: 12, color: "#605e5c" } }}>{a.desc}</Text>
                          </Stack>
                        </div>
                      ))}
                    </div>
                  </PivotItem>
                </Pivot>
              </div>
            ) : (
              <div style={{ padding: 24, color: "#a19f9d", textAlign: "center" }}>
                <FontIcon iconName="OpenFile" style={{ fontSize: 32, marginBottom: 8 }} />
                <Text block>Select a file to see its details.</Text>
              </div>
            )}
          </aside>
        ) : null}
      </div>
    </AppShell>
  );
}
