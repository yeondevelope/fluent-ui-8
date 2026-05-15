"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Stack,
  Text,
  PrimaryButton,
  DefaultButton,
  IconButton,
  FontIcon,
  CommandBar,
  ICommandBarItemProps,
  SearchBox,
  Dropdown,
  IDropdownOption,
  Persona,
  PersonaSize,
  AnimationClassNames,
  MotionDurations,
  MotionTimings,
  mergeStyles,
} from "@fluentui/react";
import { AppShell } from "../../_components/app-shell";

type Variant = "zero" | "filtered" | "caught-up" | "no-results";

const variantsList: { key: Variant; label: string; accent: string }[] = [
  { key: "zero", label: "First-run (no data)", accent: "#0078d4" },
  { key: "filtered", label: "No filter matches", accent: "#ca5010" },
  { key: "caught-up", label: "All caught up", accent: "#107c10" },
  { key: "no-results", label: "No search results", accent: "#5c2d91" },
];

const pageWrap = mergeStyles({
  flex: 1,
  minHeight: 0,
  overflow: "auto",
  background: "#faf9f8",
  display: "flex",
  flexDirection: "column",
});

const pageHeader = mergeStyles({
  padding: "20px 28px 0",
  background: "#ffffff",
  borderBottom: "1px solid #edebe9",
});

const titleRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 10,
  marginBottom: 6,
});

const subTitle = mergeStyles({
  fontSize: 13,
  color: "#605e5c",
  marginBottom: 12,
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
  gap: 8,
  padding: "10px 28px",
  background: "#ffffff",
  borderBottom: "1px solid #edebe9",
  alignItems: "center",
  flexWrap: "wrap",
});

const filterChip = (active: boolean, hasValue?: boolean) =>
  mergeStyles({
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    padding: "4px 10px",
    border: `1px solid ${hasValue ? "#0078d4" : "#d2d0ce"}`,
    background: hasValue ? "#deecf9" : "#ffffff",
    color: hasValue ? "#0078d4" : "#201f1e",
    borderRadius: 4,
    fontSize: 12,
    fontWeight: hasValue ? 600 : 500,
    cursor: "pointer",
    transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}, border-color ${MotionDurations.duration1} ${MotionTimings.standard}`,
    selectors: {
      ":hover": { borderColor: "#0078d4" },
    },
  });

const variantRow = mergeStyles({
  display: "flex",
  gap: 8,
  padding: "10px 28px 12px",
  borderBottom: "1px solid #edebe9",
  background: "#ffffff",
  alignItems: "center",
  flexWrap: "wrap",
  fontSize: 12,
  color: "#605e5c",
});

const variantPill = (active: boolean, accent: string) =>
  mergeStyles({
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    padding: "5px 12px",
    border: `1px solid ${active ? accent : "#d2d0ce"}`,
    background: active ? `${accent}1A` : "#ffffff",
    color: active ? accent : "#201f1e",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: active ? 600 : 500,
    cursor: "pointer",
    transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}, border-color ${MotionDurations.duration1} ${MotionTimings.standard}`,
    selectors: {
      ":hover": { borderColor: accent },
    },
  });

const dot = (color: string) =>
  mergeStyles({
    width: 8,
    height: 8,
    borderRadius: "50%",
    background: color,
    flexShrink: 0,
  });

const contentWrap = mergeStyles({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  alignItems: "stretch",
  padding: 24,
  boxSizing: "border-box",
});

const emptyCard = mergeStyles({
  background: "#ffffff",
  border: "1px solid #edebe9",
  borderRadius: 4,
  boxShadow: "0 1.6px 3.6px rgba(0,0,0,0.07), 0 0.3px 0.9px rgba(0,0,0,0.06)",
  flex: 1,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: "56px 32px",
  minHeight: 460,
});

const illoWrap = mergeStyles({
  position: "relative",
  width: 200,
  height: 160,
  marginBottom: 24,
});

const blob = (color: string) =>
  mergeStyles({
    position: "absolute",
    inset: 0,
    margin: "auto",
    width: 156,
    height: 156,
    borderRadius: "50%",
    background: color,
  });

const decorCircle = (size: number, color: string, top: number, left: number) =>
  mergeStyles({
    position: "absolute",
    width: size,
    height: size,
    borderRadius: "50%",
    background: color,
    top,
    left,
  });

const decorSparkle = (top: number, left: number, color: string, size: number) =>
  mergeStyles({
    position: "absolute",
    top,
    left,
    color,
    fontSize: size,
  });

const illoCenter = (color: string) =>
  mergeStyles({
    position: "absolute",
    inset: 0,
    margin: "auto",
    width: 84,
    height: 84,
    borderRadius: 12,
    background: "#ffffff",
    boxShadow: "0 4px 12px rgba(0,0,0,0.12), 0 0 0 1px #edebe9",
    color,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 38,
  });

const emptyTitle = mergeStyles({
  fontSize: 22,
  fontWeight: 600,
  color: "#201f1e",
  marginBottom: 8,
  textAlign: "center",
});

const emptyDesc = mergeStyles({
  fontSize: 14,
  color: "#605e5c",
  textAlign: "center",
  maxWidth: 460,
  lineHeight: "20px",
});

const actionRow = mergeStyles({
  display: "flex",
  gap: 8,
  marginTop: 24,
  flexWrap: "wrap",
  justifyContent: "center",
});

const tertiaryLink = mergeStyles({
  marginTop: 12,
  fontSize: 13,
  color: "#0078d4",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  gap: 4,
  selectors: {
    ":hover": { textDecoration: "underline" },
  },
});

const stepsRow = mergeStyles({
  display: "grid",
  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  gap: 12,
  width: "100%",
  maxWidth: 760,
  marginTop: 36,
  selectors: {
    "@media (max-width: 760px)": {
      gridTemplateColumns: "minmax(0, 1fr)",
    },
  },
});

const stepCard = mergeStyles({
  background: "#ffffff",
  border: "1px solid #edebe9",
  borderRadius: 4,
  padding: 16,
  display: "flex",
  flexDirection: "column",
  gap: 6,
  textAlign: "left",
  cursor: "pointer",
  transition: `border-color ${MotionDurations.duration2} ${MotionTimings.standard}, box-shadow ${MotionDurations.duration2} ${MotionTimings.standard}, transform ${MotionDurations.duration2} ${MotionTimings.standard}`,
  selectors: {
    ":hover": {
      borderColor: "#c7e0f4",
      boxShadow: "0 3.2px 7.2px rgba(0,0,0,0.10), 0 0.6px 1.8px rgba(0,0,0,0.10)",
      transform: "translateY(-1px)",
    },
  },
});

const stepBadge = (color: string) =>
  mergeStyles({
    width: 28,
    height: 28,
    borderRadius: 6,
    background: `${color}1A`,
    color,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 14,
    marginBottom: 4,
  });

const stepNum = mergeStyles({
  fontSize: 10,
  fontWeight: 700,
  color: "#a19f9d",
  letterSpacing: "0.6px",
  textTransform: "uppercase",
});

const stepTitle = mergeStyles({
  fontSize: 13,
  fontWeight: 600,
  color: "#201f1e",
});

const stepDesc = mergeStyles({
  fontSize: 12,
  color: "#605e5c",
  lineHeight: "16px",
});

const stepCta = mergeStyles({
  fontSize: 12,
  color: "#0078d4",
  marginTop: 6,
  display: "flex",
  alignItems: "center",
  gap: 4,
  fontWeight: 600,
});

const activeFilterRow = mergeStyles({
  display: "flex",
  gap: 6,
  flexWrap: "wrap",
  justifyContent: "center",
  marginTop: 16,
});

const activeFilterChip = mergeStyles({
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  padding: "4px 4px 4px 10px",
  background: "#f3f2f1",
  border: "1px solid #edebe9",
  borderRadius: 999,
  fontSize: 12,
  color: "#323130",
});

const filterRemove = mergeStyles({
  width: 18,
  height: 18,
  borderRadius: "50%",
  background: "transparent",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  color: "#605e5c",
  fontSize: 10,
  selectors: {
    ":hover": { background: "#edebe9", color: "#201f1e" },
  },
});

const suggestionRow = mergeStyles({
  display: "flex",
  gap: 6,
  marginTop: 18,
  flexWrap: "wrap",
  justifyContent: "center",
});

const suggestion = mergeStyles({
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  padding: "5px 12px",
  background: "#f3f2f1",
  borderRadius: 999,
  fontSize: 12,
  color: "#323130",
  cursor: "pointer",
  border: "1px solid transparent",
  selectors: {
    ":hover": {
      background: "#edebe9",
      borderColor: "#d2d0ce",
    },
  },
});

const peopleRow = mergeStyles({
  display: "flex",
  gap: 8,
  marginTop: 20,
  alignItems: "center",
});

function Illustration({
  icon,
  accent,
  blobColor,
}: {
  icon: string;
  accent: string;
  blobColor: string;
}) {
  return (
    <div className={illoWrap}>
      <div className={blob(blobColor)} />
      <div className={decorCircle(14, `${accent}40`, 18, 22)} />
      <div className={decorCircle(10, `${accent}33`, 130, 36)} />
      <div className={decorCircle(20, `${accent}26`, 26, 158)} />
      <div className={decorCircle(8, `${accent}59`, 120, 168)} />
      <div className={decorSparkle(2, 92, accent, 14)}>
        <FontIcon iconName="Sparkle" />
      </div>
      <div className={decorSparkle(140, 140, accent, 12)}>
        <FontIcon iconName="Sparkle" />
      </div>
      <div className={illoCenter(accent)}>
        <FontIcon iconName={icon} />
      </div>
    </div>
  );
}

export default function EmptyLayoutPage() {
  const router = useRouter();
  const [variant, setVariant] = useState<Variant>("zero");
  const [search, setSearch] = useState("firebase panel");
  const [filters, setFilters] = useState<{ priority: boolean; status: boolean; date: boolean }>({
    priority: true,
    status: true,
    date: true,
  });

  const viewOptions: IDropdownOption[] = [
    { key: "active", text: "Active work orders" },
    { key: "mine", text: "My work orders" },
    { key: "team", text: "My team's work orders" },
    { key: "all", text: "All work orders" },
  ];

  const farItems: ICommandBarItemProps[] = [
    {
      key: "search",
      onRender: () => (
        <SearchBox
          placeholder="Search work orders"
          underlined
          styles={{ root: { width: 220, marginRight: 8, alignSelf: "center" } }}
        />
      ),
    },
  ];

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
    { key: "import", text: "Import from Excel", iconProps: { iconName: "ExcelDocument" } },
    { key: "export", text: "Export to Excel", iconProps: { iconName: "Download" } },
    { key: "flow", text: "Flow", iconProps: { iconName: "Flow" } },
    { key: "share", text: "Share", iconProps: { iconName: "Share" } },
  ];

  const clearFilters = () =>
    setFilters({ priority: false, status: false, date: false });

  const Empty = () => {
    if (variant === "zero") {
      return (
        <>
          <Illustration icon="ClipboardList" accent="#0078d4" blobColor="#eef6fc" />
          <div className={emptyTitle}>No work orders yet</div>
          <div className={emptyDesc}>
            Create your first work order to start tracking field service requests for your
            customers. Each work order captures the customer, location, scheduled time, and the
            technicians assigned to it.
          </div>
          <div className={actionRow}>
            <PrimaryButton
              iconProps={{ iconName: "Add" }}
              text="New work order"
              styles={{ root: { minWidth: 148 } }}
            />
            <DefaultButton iconProps={{ iconName: "ExcelDocument" }} text="Import from Excel" />
            <DefaultButton iconProps={{ iconName: "Video" }} text="Watch tutorial" />
          </div>
          <div className={tertiaryLink}>
            Learn how work orders flow through Field Service
            <FontIcon iconName="ChevronRight" style={{ fontSize: 10 }} />
          </div>

          <div className={stepsRow}>
            <div className={stepCard}>
              <div className={stepBadge("#0078d4")}>
                <FontIcon iconName="ContactCard" />
              </div>
              <span className={stepNum}>Step 1</span>
              <span className={stepTitle}>Add a customer</span>
              <span className={stepDesc}>
                Bring in an account or contact so the work order has a billable owner.
              </span>
              <span className={stepCta}>
                Add customer
                <FontIcon iconName="ChevronRight" style={{ fontSize: 10 }} />
              </span>
            </div>
            <div className={stepCard}>
              <div className={stepBadge("#107c10")}>
                <FontIcon iconName="Calendar" />
              </div>
              <span className={stepNum}>Step 2</span>
              <span className={stepTitle}>Configure schedules</span>
              <span className={stepDesc}>
                Set up resource availability so the scheduling board can suggest the right technician.
              </span>
              <span className={stepCta}>
                Open schedule board
                <FontIcon iconName="ChevronRight" style={{ fontSize: 10 }} />
              </span>
            </div>
            <div className={stepCard}>
              <div className={stepBadge("#5c2d91")}>
                <FontIcon iconName="CellPhone" />
              </div>
              <span className={stepNum}>Step 3</span>
              <span className={stepTitle}>Install the mobile app</span>
              <span className={stepDesc}>
                Get the Field Service mobile app on your technicians&apos; phones so they can update
                jobs from the field.
              </span>
              <span className={stepCta}>
                Get the app
                <FontIcon iconName="ChevronRight" style={{ fontSize: 10 }} />
              </span>
            </div>
          </div>
        </>
      );
    }

    if (variant === "filtered") {
      return (
        <>
          <Illustration icon="FilterSolid" accent="#ca5010" blobColor="#fff4e6" />
          <div className={emptyTitle}>No work orders match these filters</div>
          <div className={emptyDesc}>
            Try removing one of your filters or widening the date range. You have{" "}
            {Object.values(filters).filter(Boolean).length} active filters.
          </div>

          <div className={activeFilterRow}>
            {filters.priority && (
              <span className={activeFilterChip}>
                <strong style={{ fontWeight: 600 }}>Priority:</strong>&nbsp;Critical
                <span
                  className={filterRemove}
                  onClick={() => setFilters((f) => ({ ...f, priority: false }))}
                  role="button"
                >
                  <FontIcon iconName="Cancel" />
                </span>
              </span>
            )}
            {filters.status && (
              <span className={activeFilterChip}>
                <strong style={{ fontWeight: 600 }}>Status:</strong>&nbsp;In progress
                <span
                  className={filterRemove}
                  onClick={() => setFilters((f) => ({ ...f, status: false }))}
                  role="button"
                >
                  <FontIcon iconName="Cancel" />
                </span>
              </span>
            )}
            {filters.date && (
              <span className={activeFilterChip}>
                <strong style={{ fontWeight: 600 }}>Modified:</strong>&nbsp;Past 24 hours
                <span
                  className={filterRemove}
                  onClick={() => setFilters((f) => ({ ...f, date: false }))}
                  role="button"
                >
                  <FontIcon iconName="Cancel" />
                </span>
              </span>
            )}
          </div>

          <div className={actionRow}>
            <PrimaryButton
              iconProps={{ iconName: "ClearFilter" }}
              text="Clear all filters"
              onClick={clearFilters}
              disabled={!Object.values(filters).some(Boolean)}
            />
            <DefaultButton iconProps={{ iconName: "Settings" }} text="Edit columns" />
          </div>
          <div className={tertiaryLink}>
            Save current filter set as a personal view
            <FontIcon iconName="ChevronRight" style={{ fontSize: 10 }} />
          </div>
        </>
      );
    }

    if (variant === "caught-up") {
      return (
        <>
          <Illustration icon="Trophy" accent="#107c10" blobColor="#f3faec" />
          <div className={emptyTitle}>You&apos;re all caught up</div>
          <div className={emptyDesc}>
            No open work orders need your attention right now. Nice work — your team closed 12 jobs
            today.
          </div>

          <div className={peopleRow}>
            <Persona size={PersonaSize.size32} imageInitials="AL" text="Annie" hidePersonaDetails />
            <Persona size={PersonaSize.size32} imageInitials="MS" text="Maor" hidePersonaDetails />
            <Persona size={PersonaSize.size32} imageInitials="TH" text="Ted" hidePersonaDetails />
            <Persona size={PersonaSize.size32} imageInitials="DA" text="Daisy" hidePersonaDetails />
            <Text variant="small" styles={{ root: { color: "#605e5c", marginLeft: 4 } }}>
              4 teammates also clear
            </Text>
          </div>

          <div className={actionRow}>
            <PrimaryButton
              iconProps={{ iconName: "Calendar" }}
              text="Open schedule board"
            />
            <DefaultButton
              iconProps={{ iconName: "Completed" }}
              text="View completed today"
            />
            <DefaultButton iconProps={{ iconName: "Team" }} text="Team queue" />
          </div>
          <div className={tertiaryLink}>
            Set up notifications for new work orders
            <FontIcon iconName="ChevronRight" style={{ fontSize: 10 }} />
          </div>
        </>
      );
    }

    return (
      <>
        <Illustration icon="SearchAndApps" accent="#5c2d91" blobColor="#efeaf5" />
        <div className={emptyTitle}>
          We couldn&apos;t find anything for &quot;{search}&quot;
        </div>
        <div className={emptyDesc}>
          Check for typos, try fewer keywords, or remove filters to broaden your search. You can
          also search across all entities, not just work orders.
        </div>

        <div style={{ marginTop: 18, width: "100%", maxWidth: 460 }}>
          <SearchBox
            placeholder="Search work orders"
            value={search}
            onChange={(_, v) => setSearch(v || "")}
            styles={{
              root: { height: 36 },
              field: { fontSize: 14 },
            }}
          />
        </div>

        <div className={suggestionRow}>
          <Text variant="small" styles={{ root: { color: "#605e5c", marginRight: 4, alignSelf: "center" } }}>
            Try:
          </Text>
          {["fire panel", "smoke detector", "Contoso HQ", "alarm install", "WO-1044"].map((s) => (
            <span
              key={s}
              className={suggestion}
              onClick={() => setSearch(s)}
            >
              <FontIcon iconName="Search" style={{ fontSize: 10, color: "#605e5c" }} />
              {s}
            </span>
          ))}
        </div>

        <div className={actionRow}>
          <DefaultButton
            iconProps={{ iconName: "Search" }}
            text="Search across all entities"
            onClick={() => router.push("/layouts/search")}
          />
          <DefaultButton iconProps={{ iconName: "ClearFilter" }} text="Clear filters" />
        </div>
      </>
    );
  };

  return (
    <AppShell appName="Dynamics 365" section="Field Service" activeNavKey="work-orders">
      <div className={pageWrap}>
        <div className={pageHeader}>
          <div className={titleRow}>
            <FontIcon
              iconName="WorkItem"
              style={{ fontSize: 18, color: "#0078d4" }}
            />
            <Text variant="xxLarge" styles={{ root: { fontWeight: 600, color: "#201f1e" } }}>
              Work orders
            </Text>
            <Text styles={{ root: { fontSize: 13, color: "#a19f9d", marginLeft: 2 } }}>
              (0)
            </Text>
          </div>
          <div className={subTitle}>
            Track field service requests, dispatch resources, and follow jobs from open to close.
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
            options={viewOptions}
            defaultSelectedKey="active"
            styles={{
              root: { minWidth: 220 },
              title: { borderColor: "transparent", fontWeight: 600, fontSize: 13 },
              caretDown: { color: "#0078d4" },
            }}
          />
          <span style={{ width: 1, height: 20, background: "#edebe9" }} />
          <span className={filterChip(false, variant === "filtered" && filters.priority)}>
            <FontIcon iconName="Important" style={{ fontSize: 10 }} />
            Priority{variant === "filtered" && filters.priority ? ": Critical" : ""}
            <FontIcon iconName="ChevronDown" style={{ fontSize: 8 }} />
          </span>
          <span className={filterChip(false, variant === "filtered" && filters.status)}>
            <FontIcon iconName="StatusCircleRing" style={{ fontSize: 10 }} />
            Status{variant === "filtered" && filters.status ? ": In progress" : ""}
            <FontIcon iconName="ChevronDown" style={{ fontSize: 8 }} />
          </span>
          <span className={filterChip(false, variant === "filtered" && filters.date)}>
            <FontIcon iconName="Calendar" style={{ fontSize: 10 }} />
            Modified{variant === "filtered" && filters.date ? ": Past 24h" : ""}
            <FontIcon iconName="ChevronDown" style={{ fontSize: 8 }} />
          </span>
          <span className={filterChip(false)}>
            <FontIcon iconName="People" style={{ fontSize: 10 }} />
            Owner
            <FontIcon iconName="ChevronDown" style={{ fontSize: 8 }} />
          </span>
          <span style={{ flex: 1 }} />
          <IconButton
            iconProps={{ iconName: "GroupedList" }}
            title="List view"
            styles={{ root: { height: 28 } }}
          />
          <IconButton
            iconProps={{ iconName: "Tiles" }}
            title="Tile view"
            styles={{ root: { height: 28 } }}
          />
        </div>

        <div className={variantRow}>
          <Text styles={{ root: { fontSize: 12, color: "#605e5c", marginRight: 4 } }}>
            Preview as:
          </Text>
          {variantsList.map((vv) => (
            <button
              key={vv.key}
              className={variantPill(variant === vv.key, vv.accent)}
              onClick={() => setVariant(vv.key)}
              type="button"
            >
              <span className={dot(vv.accent)} />
              {vv.label}
            </button>
          ))}
        </div>

        <div className={contentWrap}>
          <div
            key={variant}
            className={`${emptyCard} ${AnimationClassNames.fadeIn100}`}
          >
            <Empty />
          </div>
        </div>
      </div>
    </AppShell>
  );
}
