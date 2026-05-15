"use client";

import { useState } from "react";
import {
  Pivot,
  PivotItem,
  PrimaryButton,
  Dropdown,
  IDropdownOption,
  Stack,
  Text,
  FontIcon,
  IconButton,
  IButtonStyles,
  IDropdownStyles,
  mergeStyles,
  MotionDurations,
  MotionTimings,
} from "@fluentui/react";
import {
  DonutChart,
  VerticalStackedBarChart,
  HorizontalBarChart,
  HorizontalBarChartVariant,
  type IChartProps,
  type IVerticalStackedChartProps,
} from "@fluentui/react-charting";
import { AppShell } from "../../_components/app-shell";

/* ─────────────────────────────────────────────────────────────────────────
 * Color palette – Dynamics 365 style categorical scale
 * ──────────────────────────────────────────────────────────────────────── */
const PALETTE = {
  blue: "#0078d4",
  green: "#107c10",
  teal: "#038387",
  purple: "#5c2d91",
  red: "#a4373a",
  orange: "#ea8c0c",
  pink: "#e3008c",
  gray: "#605e5c",
};

/* ─────────────────────────────────────────────────────────────────────────
 * Filter options
 * ──────────────────────────────────────────────────────────────────────── */
const dateRangeMode: IDropdownOption[] = [
  { key: "Last", text: "Last" },
  { key: "Next", text: "Next" },
  { key: "This", text: "This" },
];
const dateRangeCount: IDropdownOption[] = [3, 6, 12, 24].map((n) => ({
  key: n,
  text: String(n),
}));
const dateRangeUnit: IDropdownOption[] = [
  { key: "months-cal", text: "Months (Calendar)" },
  { key: "weeks", text: "Weeks" },
  { key: "days", text: "Days" },
];
const allList = (...labels: string[]): IDropdownOption[] => [
  { key: "all", text: "All" },
  ...labels.map((l) => ({ key: l, text: l })),
];

/* ─────────────────────────────────────────────────────────────────────────
 * KPI tiles
 * ──────────────────────────────────────────────────────────────────────── */
const KPIS = [
  { label: "Work orders", value: "57" },
  { label: "Open work orders", value: "51" },
  { label: "Broken promise (%)", value: "2" },
  { label: "Mean time to schedul…", value: "37.89K" },
  { label: "Mean time to travel (h…", value: "16" },
  { label: "Mean time to complet…", value: "115" },
  { label: "Avg. CSAT", value: "13" },
];

/* ─────────────────────────────────────────────────────────────────────────
 * Chart data
 * ──────────────────────────────────────────────────────────────────────── */
const systemStatusDonut: IChartProps = {
  chartTitle: "Work orders by system status",
  chartData: [
    { legend: "Open - Unscheduled", data: 31, color: PALETTE.blue },
    { legend: "Open - Scheduled", data: 20, color: PALETTE.green },
    { legend: "Closed - Posted", data: 4, color: PALETTE.purple },
    { legend: "Open - Completed", data: 2, color: PALETTE.teal },
  ],
};

const trendsByStatus: IVerticalStackedChartProps[] = [
  { xAxisPoint: "Aug 2019",
    chartData: [
      { legend: "Closed - Posted", data: 1, color: PALETTE.purple },
      { legend: "Open - Completed", data: 2, color: PALETTE.teal },
      { legend: "Open - Scheduled", data: 3, color: PALETTE.green },
      { legend: "Open - Unscheduled", data: 4, color: PALETTE.blue },
    ] },
  { xAxisPoint: "Oct 2019",
    chartData: [
      { legend: "Closed - Posted", data: 2, color: PALETTE.purple },
      { legend: "Open - Completed", data: 3, color: PALETTE.teal },
      { legend: "Open - Scheduled", data: 4, color: PALETTE.green },
      { legend: "Open - Unscheduled", data: 5, color: PALETTE.blue },
    ] },
  { xAxisPoint: "Dec 2019",
    chartData: [
      { legend: "Closed - Posted", data: 1, color: PALETTE.purple },
      { legend: "Open - Completed", data: 2, color: PALETTE.teal },
      { legend: "Open - Scheduled", data: 2, color: PALETTE.green },
      { legend: "Open - Unscheduled", data: 3, color: PALETTE.blue },
    ] },
  { xAxisPoint: "Jan 2020",
    chartData: [
      { legend: "Open - Scheduled", data: 1, color: PALETTE.green },
      { legend: "Open - Unscheduled", data: 1, color: PALETTE.blue },
    ] },
  { xAxisPoint: "Apr 2020",
    chartData: [
      { legend: "Open - Completed", data: 1, color: PALETTE.teal },
      { legend: "Open - Scheduled", data: 2, color: PALETTE.green },
      { legend: "Open - Unscheduled", data: 2, color: PALETTE.blue },
    ] },
];

const bySubstatus: IChartProps[] = [
  { chartTitle: "NEW",
    chartData: [{ legend: "NEW", horizontalBarChartdata: { x: 28, y: 30 }, color: PALETTE.blue }] },
  { chartTitle: "Proposed",
    chartData: [{ legend: "Proposed", horizontalBarChartdata: { x: 18, y: 30 }, color: PALETTE.blue }] },
  { chartTitle: "In progress",
    chartData: [{ legend: "In progress", horizontalBarChartdata: { x: 11, y: 30 }, color: PALETTE.blue }] },
];

const trendsByType: IVerticalStackedChartProps[] = [
  { xAxisPoint: "Aug 2019",
    chartData: [
      { legend: "Inspection", data: 4, color: PALETTE.green },
      { legend: "Install or replace", data: 6, color: PALETTE.blue },
      { legend: "Diagnosis and Repair", data: 5, color: PALETTE.red },
      { legend: "Preventative Maint…", data: 1, color: PALETTE.purple },
    ] },
  { xAxisPoint: "Oct 2019",
    chartData: [
      { legend: "Inspection", data: 5, color: PALETTE.green },
      { legend: "Install or replace", data: 4, color: PALETTE.blue },
      { legend: "Diagnosis and Repair", data: 6, color: PALETTE.red },
    ] },
  { xAxisPoint: "Jan 2020",
    chartData: [
      { legend: "Inspection", data: 2, color: PALETTE.green },
      { legend: "Diagnosis and Repair", data: 1, color: PALETTE.red },
    ] },
  { xAxisPoint: "Apr 2020",
    chartData: [
      { legend: "Inspection", data: 3, color: PALETTE.green },
      { legend: "Install or replace", data: 2, color: PALETTE.blue },
      { legend: "Diagnosis and Repair", data: 1, color: PALETTE.red },
    ] },
];

const byIncidentType: IChartProps[] = [
  { chartTitle: "Standard Inspec…",
    chartData: [{ legend: "Standard", horizontalBarChartdata: { x: 18, y: 20 }, color: PALETTE.blue }] },
  { chartTitle: "Error code 0048",
    chartData: [{ legend: "Error 0048", horizontalBarChartdata: { x: 14, y: 20 }, color: PALETTE.blue }] },
  { chartTitle: "Power Fluctuati…",
    chartData: [{ legend: "Power", horizontalBarChartdata: { x: 12, y: 20 }, color: PALETTE.blue }] },
  { chartTitle: "Line Connection…",
    chartData: [{ legend: "Line", horizontalBarChartdata: { x: 9, y: 20 }, color: PALETTE.blue }] },
  { chartTitle: "Fire safety syste…",
    chartData: [{ legend: "Fire", horizontalBarChartdata: { x: 6, y: 20 }, color: PALETTE.blue }] },
  { chartTitle: "IoT System Inst…",
    chartData: [{ legend: "IoT", horizontalBarChartdata: { x: 4, y: 20 }, color: PALETTE.blue }] },
];

/* ─────────────────────────────────────────────────────────────────────────
 * Styles
 * ──────────────────────────────────────────────────────────────────────── */
const tabBar = mergeStyles({
  display: "flex",
  alignItems: "center",
  background: "#ffffff",
  borderBottom: "1px solid #edebe9",
  padding: "0 24px",
  height: 44,
  flexShrink: 0,
});

const scrollArea = mergeStyles({
  flex: 1,
  minHeight: 0,
  overflow: "auto",
  padding: "16px 24px 32px",
  display: "flex",
  flexDirection: "column",
  gap: 16,
});

const filterRow = mergeStyles({
  display: "grid",
  gridTemplateColumns:
    "minmax(280px, 1.6fr) repeat(6, minmax(140px, 1fr))",
  gap: 12,
  alignItems: "end",
});

const dateRangeRow = mergeStyles({
  display: "grid",
  gridTemplateColumns: "minmax(72px, 0.9fr) minmax(48px, 0.5fr) minmax(140px, 1.2fr)",
  gap: 8,
});

const dateDisplay = mergeStyles({
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  color: "#605e5c",
  fontSize: 12,
});

const kpiGrid = mergeStyles({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
  gap: 12,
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

const kpiCard = mergeStyles(cardSurface, {
  padding: "12px 16px 14px",
  display: "flex",
  flexDirection: "column",
  gap: 4,
  minHeight: 92,
});

const kpiLabel = mergeStyles({
  fontSize: 13,
  color: "#605e5c",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
});

const kpiValue = mergeStyles({
  fontSize: 32,
  fontWeight: 600,
  color: "#201f1e",
  lineHeight: 1.1,
  marginTop: 4,
});

const chartGrid = mergeStyles({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
  gap: 16,
});

const chartCard = mergeStyles(cardSurface, {
  padding: "12px 16px 16px",
  display: "flex",
  flexDirection: "column",
  minHeight: 280,
});

const chartHeader = mergeStyles({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: 8,
});

const chartTitle = mergeStyles({
  fontSize: 13,
  fontWeight: 600,
  color: "#323130",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
});

const chartBody = mergeStyles({
  flex: 1,
  minHeight: 220,
  display: "flex",
  alignItems: "stretch",
});

const mapPanel = mergeStyles({
  flex: 1,
  borderRadius: 2,
  background:
    "linear-gradient(135deg, #d6e4f0 0%, #c0d4e6 40%, #a8c0d4 70%, #97b1c8 100%)",
  position: "relative",
  overflow: "hidden",
});

const mapBlob = (top: number, left: number, size: number, color: string) =>
  mergeStyles({
    position: "absolute",
    top: `${top}%`,
    left: `${left}%`,
    width: size,
    height: size,
    borderRadius: "50%",
    background: color,
    opacity: 0.6,
    filter: "blur(8px)",
  });

const mapLabel = (top: number, left: number) =>
  mergeStyles({
    position: "absolute",
    top: `${top}%`,
    left: `${left}%`,
    color: "#323130",
    fontSize: 11,
    fontWeight: 500,
    textShadow: "0 0 4px rgba(255,255,255,0.8)",
  });

const toolbarBtn: IButtonStyles = {
  root: { width: 28, height: 28, padding: 0 },
  icon: { fontSize: 12, color: "#605e5c" },
};

const dropdownStyles: Partial<IDropdownStyles> = {
  root: { minWidth: 0 },
  title: { height: 28, lineHeight: "26px", fontSize: 13 },
  caretDownWrapper: { height: 28, lineHeight: "28px" },
  dropdownItem: { fontSize: 13 },
  dropdownItemSelected: { fontSize: 13 },
};

/* ─────────────────────────────────────────────────────────────────────────
 * Pieces
 * ──────────────────────────────────────────────────────────────────────── */
function ChartCard({
  title,
  children,
  showToolbar,
}: {
  title: string;
  children: React.ReactNode;
  showToolbar?: boolean;
}) {
  return (
    <div className={chartCard}>
      <div className={chartHeader}>
        <Text className={chartTitle}>{title}</Text>
        {showToolbar && (
          <Stack horizontal tokens={{ childrenGap: 0 }}>
            <IconButton
              iconProps={{ iconName: "Filter" }}
              ariaLabel="Filter"
              styles={toolbarBtn}
            />
            <IconButton
              iconProps={{ iconName: "FullScreen" }}
              ariaLabel="Expand"
              styles={toolbarBtn}
            />
            <IconButton
              iconProps={{ iconName: "More" }}
              ariaLabel="More"
              styles={toolbarBtn}
            />
          </Stack>
        )}
      </div>
      <div className={chartBody}>{children}</div>
    </div>
  );
}

function KpiTile({ label, value }: { label: string; value: string }) {
  return (
    <div className={kpiCard}>
      <Text className={kpiLabel}>{label}</Text>
      <Text className={kpiValue}>{value}</Text>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
 * Page
 * ──────────────────────────────────────────────────────────────────────── */
export default function DashboardPage() {
  const [tab, setTab] = useState("summary");

  const [dateMode, setDateMode] = useState<string | number>("Last");
  const [dateCount, setDateCount] = useState<string | number>(12);
  const [dateUnit, setDateUnit] = useState<string | number>("months-cal");
  const [customer, setCustomer] = useState<string | number>("all");
  const [status, setStatus] = useState<string | number>("all");
  const [type, setType] = useState<string | number>("all");
  const [substatus, setSubstatus] = useState<string | number>("all");
  const [territory, setTerritory] = useState<string | number>("all");
  const [technician, setTechnician] = useState<string | number>("all");

  return (
    <AppShell
      appName="Dynamics 365"
      section="Field Service"
      activeNavKey="dashboards"
    >
      {/* Tab strip + Share button (sticky) */}
      <div className={tabBar}>
        <Stack horizontal verticalAlign="center" grow>
          <Pivot
            selectedKey={tab}
            onLinkClick={(item) => item && setTab(item.props.itemKey as string)}
            styles={{
              root: { height: 44 },
              link: { height: 44, lineHeight: "44px", fontSize: 13 },
              linkIsSelected: { height: 44, lineHeight: "44px", fontSize: 13 },
            }}
          >
            <PivotItem itemKey="summary" headerText="Work order summary" />
            <PivotItem itemKey="schedule" headerText="Schedule board" />
            <PivotItem itemKey="metrics" headerText="Service performance" />
          </Pivot>
        </Stack>
        <PrimaryButton
          iconProps={{ iconName: "Share" }}
          text="Share"
          styles={{
            root: { height: 28, minWidth: 80, fontSize: 13 },
            icon: { fontSize: 12 },
          }}
        />
      </div>

      <div className={scrollArea}>
        {/* Filter strip */}
        <div className={filterRow}>
          <Stack tokens={{ childrenGap: 4 }}>
            <Text styles={{ root: { fontSize: 12, color: "#605e5c" } }}>
              Date range
            </Text>
            <div className={dateRangeRow}>
              <Dropdown
                options={dateRangeMode}
                selectedKey={dateMode}
                onChange={(_, o) => o && setDateMode(o.key as string)}
                styles={dropdownStyles}
              />
              <Dropdown
                options={dateRangeCount}
                selectedKey={dateCount}
                onChange={(_, o) => o && setDateCount(o.key as number)}
                styles={dropdownStyles}
              />
              <Dropdown
                options={dateRangeUnit}
                selectedKey={dateUnit}
                onChange={(_, o) => o && setDateUnit(o.key as string)}
                styles={dropdownStyles}
              />
            </div>
            <div className={dateDisplay}>
              <FontIcon iconName="Calendar" style={{ fontSize: 12 }} />
              <span>8/1/2019 - 7/31/2020</span>
            </div>
          </Stack>
          <Dropdown
            label="Customer"
            options={allList("Adventure Works", "Contoso", "Litware")}
            selectedKey={customer}
            onChange={(_, o) => o && setCustomer(o.key as string)}
            styles={dropdownStyles}
          />
          <Dropdown
            label="System status"
            options={allList("Open", "Closed")}
            selectedKey={status}
            onChange={(_, o) => o && setStatus(o.key as string)}
            styles={dropdownStyles}
          />
          <Dropdown
            label="Work order type"
            options={allList("Install", "Repair", "Inspection")}
            selectedKey={type}
            onChange={(_, o) => o && setType(o.key as string)}
            styles={dropdownStyles}
          />
          <Dropdown
            label="Substatus"
            options={allList("NEW", "Proposed", "In progress")}
            selectedKey={substatus}
            onChange={(_, o) => o && setSubstatus(o.key as string)}
            styles={dropdownStyles}
          />
          <Dropdown
            label="Service territory"
            options={allList("North", "Central", "South")}
            selectedKey={territory}
            onChange={(_, o) => o && setTerritory(o.key as string)}
            styles={dropdownStyles}
          />
          <Dropdown
            label="Technician"
            options={allList("Annie Lindqvist", "Ted Randall", "Daisy Phillips")}
            selectedKey={technician}
            onChange={(_, o) => o && setTechnician(o.key as string)}
            styles={dropdownStyles}
          />
        </div>

        {/* KPI tiles */}
        <div className={kpiGrid}>
          {KPIS.map((k) => (
            <KpiTile key={k.label} label={k.label} value={k.value} />
          ))}
        </div>

        {/* Chart grid row 1 */}
        <div className={chartGrid}>
          <ChartCard title="Work orders by system status">
            <DonutChart
              data={systemStatusDonut}
              innerRadius={45}
              hideLegend={false}
              legendProps={{ overflowText: "More" }}
              valueInsideDonut={57}
              height={240}
            />
          </ChartCard>

          <ChartCard title="Work order trends by system status">
            <VerticalStackedBarChart
              data={trendsByStatus}
              hideLegend={false}
              barWidth={26}
              yAxisTickCount={5}
              height={240}
            />
          </ChartCard>

          <ChartCard title="Work orders by substatus">
            <HorizontalBarChart
              data={bySubstatus}
              variant={HorizontalBarChartVariant.AbsoluteScale}
            />
          </ChartCard>
        </div>

        {/* Chart grid row 2 */}
        <div className={chartGrid}>
          <ChartCard title="Work order trends by work order type">
            <VerticalStackedBarChart
              data={trendsByType}
              hideLegend={false}
              barWidth={26}
              yAxisTickCount={5}
              height={240}
            />
          </ChartCard>

          <ChartCard title="Territory analysis">
            <div className={mapPanel}>
              <span className={mapBlob(35, 30, 80, "#0078d4")} />
              <span className={mapBlob(50, 55, 60, "#107c10")} />
              <span className={mapBlob(20, 65, 40, "#a4373a")} />
              <span className={mapLabel(25, 18)}>WASHINGTON</span>
              <span className={mapLabel(48, 22)}>Seattle</span>
              <span className={mapLabel(38, 50)}>Bellevue</span>
              <span className={mapLabel(60, 70)}>Tacoma</span>
            </div>
          </ChartCard>

          <ChartCard title="Work orders by primary incident type" showToolbar>
            <HorizontalBarChart
              data={byIncidentType}
              variant={HorizontalBarChartVariant.AbsoluteScale}
            />
          </ChartCard>
        </div>
      </div>
    </AppShell>
  );
}
