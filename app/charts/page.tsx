"use client";

import { Stack, Text, Separator } from "@fluentui/react";
import {
  LineChart,
  VerticalBarChart,
  HorizontalBarChart,
  DonutChart,
  AreaChart,
  GroupedVerticalBarChart,
  type IChartProps,
  type IVerticalBarChartDataPoint,
  type IGroupedVerticalBarChartData,
} from "@fluentui/react-charting";

// ── Sample data ───────────────────────────────────────────────────────

const revenueLine: IChartProps = {
  chartTitle: "Monthly revenue",
  lineChartData: [
    {
      legend: "Subscriptions",
      color: "#0078d4",
      data: [
        { x: new Date(2026, 0, 1), y: 142_000 },
        { x: new Date(2026, 1, 1), y: 158_000 },
        { x: new Date(2026, 2, 1), y: 171_000 },
        { x: new Date(2026, 3, 1), y: 166_000 },
        { x: new Date(2026, 4, 1), y: 189_000 },
      ],
    },
    {
      legend: "Services",
      color: "#107c10",
      data: [
        { x: new Date(2026, 0, 1), y: 64_000 },
        { x: new Date(2026, 1, 1), y: 71_000 },
        { x: new Date(2026, 2, 1), y: 82_000 },
        { x: new Date(2026, 3, 1), y: 78_000 },
        { x: new Date(2026, 4, 1), y: 95_000 },
      ],
    },
  ],
};

const tasksByDay: IVerticalBarChartDataPoint[] = [
  { x: "Mon", y: 12, legend: "Tasks" },
  { x: "Tue", y: 19, legend: "Tasks" },
  { x: "Wed", y: 15, legend: "Tasks" },
  { x: "Thu", y: 24, legend: "Tasks" },
  { x: "Fri", y: 21, legend: "Tasks" },
  { x: "Sat", y: 8, legend: "Tasks" },
  { x: "Sun", y: 5, legend: "Tasks" },
];

const statusDonut: IChartProps = {
  chartTitle: "Project status",
  chartData: [
    { legend: "Done", data: 45, color: "#107c10" },
    { legend: "In progress", data: 28, color: "#0078d4" },
    { legend: "Blocked", data: 9, color: "#a4373a" },
    { legend: "Backlog", data: 18, color: "#605e5c" },
  ],
};

const teamWorkload: IChartProps[] = [
  {
    chartTitle: "Annie Lindqvist",
    chartData: [
      {
        legend: "Completed",
        horizontalBarChartdata: { x: 42, y: 50 },
        color: "#0078d4",
      },
    ],
  },
  {
    chartTitle: "Ted Randall",
    chartData: [
      {
        legend: "Completed",
        horizontalBarChartdata: { x: 31, y: 50 },
        color: "#107c10",
      },
    ],
  },
  {
    chartTitle: "Daisy Phillips",
    chartData: [
      {
        legend: "Completed",
        horizontalBarChartdata: { x: 48, y: 50 },
        color: "#5c2d91",
      },
    ],
  },
  {
    chartTitle: "Maor Sharett",
    chartData: [
      {
        legend: "Completed",
        horizontalBarChartdata: { x: 22, y: 50 },
        color: "#ca5010",
      },
    ],
  },
];

const activeUsersArea: IChartProps = {
  chartTitle: "Active users (cumulative)",
  lineChartData: [
    {
      legend: "Daily",
      color: "#0078d4",
      data: [
        { x: 1, y: 120 },
        { x: 2, y: 180 },
        { x: 3, y: 240 },
        { x: 4, y: 290 },
        { x: 5, y: 380 },
        { x: 6, y: 460 },
        { x: 7, y: 540 },
        { x: 8, y: 615 },
        { x: 9, y: 690 },
        { x: 10, y: 780 },
      ],
    },
  ],
};

const quarterlyGrouped: IGroupedVerticalBarChartData[] = [
  {
    name: "Q1",
    series: [
      { key: "plan", data: 120, color: "#a19f9d", legend: "Plan" },
      { key: "actual", data: 142, color: "#0078d4", legend: "Actual" },
    ],
  },
  {
    name: "Q2",
    series: [
      { key: "plan", data: 150, color: "#a19f9d", legend: "Plan" },
      { key: "actual", data: 168, color: "#0078d4", legend: "Actual" },
    ],
  },
  {
    name: "Q3",
    series: [
      { key: "plan", data: 180, color: "#a19f9d", legend: "Plan" },
      { key: "actual", data: 171, color: "#0078d4", legend: "Actual" },
    ],
  },
  {
    name: "Q4",
    series: [
      { key: "plan", data: 200, color: "#a19f9d", legend: "Plan" },
      { key: "actual", data: 215, color: "#0078d4", legend: "Actual" },
    ],
  },
];

// ── Card wrapper ──────────────────────────────────────────────────────

function ChartCard({
  title,
  subtitle,
  children,
  full,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <div
      style={{
        gridColumn: full ? "1 / -1" : undefined,
        background: "#fff",
        border: "1px solid #edebe9",
        borderRadius: 6,
        padding: 16,
        display: "flex",
        flexDirection: "column",
        gap: 8,
        minWidth: 0,
      }}
    >
      <Stack tokens={{ childrenGap: 2 }}>
        <Text variant="mediumPlus" styles={{ root: { fontWeight: 600 } }}>
          {title}
        </Text>
        {subtitle && (
          <Text variant="small" styles={{ root: { color: "#605e5c" } }}>
            {subtitle}
          </Text>
        )}
      </Stack>
      <div style={{ width: "100%", minWidth: 0 }}>{children}</div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────

export default function ChartsPage() {
  return (
    <Stack tokens={{ childrenGap: 16 }} styles={{ root: { paddingTop: 16 } }}>
      <Text variant="small" styles={{ root: { color: "#605e5c" } }}>
        Six chart types from{" "}
        <code>@fluentui/react-charting</code> — the v8-aligned chart package.
      </Text>

      <Separator>Trends</Separator>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: 16,
        }}
      >
        <ChartCard
          title="Monthly revenue"
          subtitle="Subscriptions vs services, year-to-date"
          full
        >
          <LineChart data={revenueLine} height={320} yAxisTickCount={6} />
        </ChartCard>

        <ChartCard
          title="Active users (cumulative)"
          subtitle="Last 10 days"
        >
          <AreaChart data={activeUsersArea} height={260} />
        </ChartCard>

        <ChartCard
          title="Tasks completed per day"
          subtitle="This week"
        >
          <VerticalBarChart
            data={tasksByDay}
            height={260}
            yAxisTickCount={5}
            barWidth={28}
          />
        </ChartCard>
      </div>

      <Separator>Distribution & comparison</Separator>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: 16,
        }}
      >
        <ChartCard title="Project status" subtitle="100 active projects">
          <DonutChart
            data={statusDonut}
            innerRadius={55}
            height={260}
            valueInsideDonut="100"
          />
        </ChartCard>

        <ChartCard
          title="Team workload"
          subtitle="Tasks completed out of assigned"
        >
          <HorizontalBarChart data={teamWorkload} />
        </ChartCard>

        <ChartCard
          title="Plan vs actual"
          subtitle="Quarterly delivery"
          full
        >
          <GroupedVerticalBarChart
            data={quarterlyGrouped}
            height={300}
            barwidth={28}
          />
        </ChartCard>
      </div>
    </Stack>
  );
}
