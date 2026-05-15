"use client";

import { useState } from "react";
import {
  CommandBar,
  ICommandBarItemProps,
  SearchBox,
  DetailsList,
  DetailsRow,
  IColumn,
  IDetailsRowProps,
  SelectionMode,
  Persona,
  PersonaSize,
  Pivot,
  PivotItem,
  Stack,
  Text,
  Label,
  TextField,
  Dropdown,
  IDropdownOption,
  PrimaryButton,
  DefaultButton,
  IconButton,
  FontIcon,
  mergeStyles,
  MotionDurations,
  MotionTimings,
} from "@fluentui/react";
import { AppShell } from "../../_components/app-shell";

/* ─────────────────────────────────────────────────────────────────────────
 * Data
 * ──────────────────────────────────────────────────────────────────────── */
type WorkOrder = {
  id: string;
  title: string;
  customer: string;
  status:
    | "Open - Unscheduled"
    | "Open - Scheduled"
    | "Open - In progress"
    | "Closed - Posted"
    | "Closed - Canceled";
  substatus: string;
  priority: "Low" | "Normal" | "High" | "Critical";
  scheduled: string;
  technician: string;
  technicianInitials: string;
  type: string;
  territory: string;
  address: string;
  description: string;
};

const workOrders: WorkOrder[] = [
  {
    id: "WO-1042",
    title: "HVAC maintenance — Contoso HQ",
    customer: "Contoso Ltd",
    status: "Open - Scheduled",
    substatus: "In progress",
    priority: "High",
    scheduled: "5/15/2026",
    technician: "Annie Lindqvist",
    technicianInitials: "AL",
    type: "Preventative Maintenance",
    territory: "North",
    address: "1 Microsoft Way, Redmond WA",
    description:
      "Quarterly HVAC inspection. Replace filters, verify refrigerant levels, test thermostat calibration on floors 3–5.",
  },
  {
    id: "WO-1043",
    title: "Boiler inspection — Adventure Works",
    customer: "Adventure Works",
    status: "Open - Unscheduled",
    substatus: "NEW",
    priority: "Normal",
    scheduled: "—",
    technician: "—",
    technicianInitials: "",
    type: "Inspection",
    territory: "Central",
    address: "200 Pike Pl, Seattle WA",
    description:
      "Annual boiler inspection per regulatory schedule. Customer is flexible on date — coordinate with site manager.",
  },
  {
    id: "WO-1044",
    title: "Fire safety system check — Litware",
    customer: "Litware, Inc.",
    status: "Open - In progress",
    substatus: "On site",
    priority: "Critical",
    scheduled: "5/14/2026",
    technician: "Ted Randall",
    technicianInitials: "TR",
    type: "Diagnosis and Repair",
    territory: "North",
    address: "500 Westlake Ave, Seattle WA",
    description:
      "Fire alarm fault reported. Panel showing trouble on zone 4. Investigate cabling and replace bad sensor if needed.",
  },
  {
    id: "WO-1045",
    title: "Install replacement compressor",
    customer: "Fabrikam, Inc.",
    status: "Open - Scheduled",
    substatus: "Scheduled",
    priority: "High",
    scheduled: "5/16/2026",
    technician: "Daisy Phillips",
    technicianInitials: "DP",
    type: "Install or replace",
    territory: "South",
    address: "1500 4th Ave, Tacoma WA",
    description:
      "Replacement compressor on order; install scheduled for Friday morning. Allow 4 hour window.",
  },
  {
    id: "WO-1046",
    title: "IoT sensor calibration",
    customer: "Northwind Traders",
    status: "Closed - Posted",
    substatus: "Completed",
    priority: "Low",
    scheduled: "5/10/2026",
    technician: "Maor Sharett",
    technicianInitials: "MS",
    type: "Inspection",
    territory: "Central",
    address: "85 Pine St, Bellevue WA",
    description: "Recalibrated IoT temperature sensors and verified telemetry against baseline.",
  },
  {
    id: "WO-1047",
    title: "Quarterly preventative — Contoso warehouse",
    customer: "Contoso Ltd",
    status: "Open - Scheduled",
    substatus: "Scheduled",
    priority: "Normal",
    scheduled: "5/20/2026",
    technician: "Annie Lindqvist",
    technicianInitials: "AL",
    type: "Preventative Maintenance",
    territory: "North",
    address: "1801 4th Ave, Renton WA",
    description: "Full preventative pass on warehouse cooling system; replace belts on units 2 and 4.",
  },
  {
    id: "WO-1048",
    title: "Power fluctuation diagnosis",
    customer: "Adventure Works",
    status: "Open - In progress",
    substatus: "Awaiting parts",
    priority: "High",
    scheduled: "5/14/2026",
    technician: "Ted Randall",
    technicianInitials: "TR",
    type: "Diagnosis and Repair",
    territory: "Central",
    address: "200 Pike Pl, Seattle WA",
    description: "Voltage drop intermittent on circuit 14. Logged readings; awaiting replacement breaker.",
  },
  {
    id: "WO-1049",
    title: "Annual safety audit",
    customer: "Litware, Inc.",
    status: "Closed - Canceled",
    substatus: "Customer cancelled",
    priority: "Low",
    scheduled: "5/12/2026",
    technician: "—",
    technicianInitials: "",
    type: "Inspection",
    territory: "North",
    address: "500 Westlake Ave, Seattle WA",
    description: "Customer requested cancellation; rescheduling pending budget approval.",
  },
];

/* ─────────────────────────────────────────────────────────────────────────
 * Styles
 * ──────────────────────────────────────────────────────────────────────── */
const commandBarWrap = mergeStyles({
  background: "#ffffff",
  borderBottom: "1px solid #edebe9",
  flexShrink: 0,
});

const twoPane = mergeStyles({
  display: "flex",
  flex: 1,
  minHeight: 0,
});

const listPane = mergeStyles({
  width: 420,
  flexShrink: 0,
  borderRight: "1px solid #edebe9",
  background: "#ffffff",
  display: "flex",
  flexDirection: "column",
  minHeight: 0,
});

const listToolbar = mergeStyles({
  padding: "8px 12px",
  borderBottom: "1px solid #edebe9",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 8,
  flexShrink: 0,
});

const listScroll = mergeStyles({
  flex: 1,
  overflow: "auto",
});

const detailPane = mergeStyles({
  flex: 1,
  minWidth: 0,
  display: "flex",
  flexDirection: "column",
  background: "#faf9f8",
});

const detailHeader = mergeStyles({
  padding: "12px 24px",
  background: "#ffffff",
  borderBottom: "1px solid #edebe9",
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: 24,
  flexShrink: 0,
});

const detailScroll = mergeStyles({
  flex: 1,
  overflow: "auto",
  padding: "16px 24px 32px",
});

const formGrid = mergeStyles({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
  gap: 16,
});

const fieldGroup = mergeStyles({
  background: "#ffffff",
  border: "1px solid #edebe9",
  borderRadius: 4,
  padding: "12px 16px 16px",
  boxShadow:
    "0 1.6px 3.6px rgba(0,0,0,0.07), 0 0.3px 0.9px rgba(0,0,0,0.06)",
  display: "flex",
  flexDirection: "column",
  gap: 12,
});

const fieldGroupTitle = mergeStyles({
  fontSize: 13,
  fontWeight: 600,
  color: "#323130",
  textTransform: "none",
  marginBottom: 4,
});

const readField = mergeStyles({
  display: "flex",
  flexDirection: "column",
  gap: 2,
  paddingBottom: 8,
  borderBottom: "1px solid #f3f2f1",
  selectors: {
    "&:last-child": { borderBottom: "none", paddingBottom: 0 },
  },
});

const readFieldLabel = mergeStyles({
  fontSize: 12,
  color: "#605e5c",
});

const readFieldValue = mergeStyles({
  fontSize: 14,
  color: "#201f1e",
});

const statusPill = (bg: string, color: string) =>
  mergeStyles({
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    padding: "1px 8px",
    borderRadius: 2,
    background: bg,
    color,
    fontSize: 12,
    fontWeight: 500,
    whiteSpace: "nowrap",
  });

const priorityDot = (color: string) =>
  mergeStyles({
    display: "inline-block",
    width: 8,
    height: 8,
    borderRadius: "50%",
    background: color,
    marginRight: 6,
    verticalAlign: "middle",
  });

const rowSelectedBg = "#deecf9";
const rowSelectedBorder = "#0078d4";

const detailIdLabel = mergeStyles({
  fontSize: 12,
  color: "#605e5c",
  textTransform: "uppercase",
  letterSpacing: "0.4px",
});

const detailTitleText = mergeStyles({
  fontSize: 20,
  fontWeight: 600,
  color: "#201f1e",
});

const headerChipsRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 12,
  marginTop: 4,
});

const emptyDetail = mergeStyles({
  flex: 1,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#a19f9d",
  flexDirection: "column",
  gap: 8,
});

const buttonRowTransition = `background ${MotionDurations.duration1} ${MotionTimings.standard}, color ${MotionDurations.duration1} ${MotionTimings.standard}`;

/* ─────────────────────────────────────────────────────────────────────────
 * Status + priority chips
 * ──────────────────────────────────────────────────────────────────────── */
const statusColors: Record<WorkOrder["status"], { bg: string; color: string; dot: string }> = {
  "Open - Unscheduled": { bg: "#fff4ce", color: "#8a6116", dot: "#ffb900" },
  "Open - Scheduled":   { bg: "#deecf9", color: "#005a9e", dot: "#0078d4" },
  "Open - In progress": { bg: "#d2eaf2", color: "#0b6a8b", dot: "#038387" },
  "Closed - Posted":    { bg: "#dff6dd", color: "#0b6a0b", dot: "#107c10" },
  "Closed - Canceled":  { bg: "#f3f2f1", color: "#605e5c", dot: "#a19f9d" },
};

const priorityColors: Record<WorkOrder["priority"], string> = {
  Low: "#a19f9d",
  Normal: "#0078d4",
  High: "#ea8c0c",
  Critical: "#a4373a",
};

function StatusChip({ status }: { status: WorkOrder["status"] }) {
  const c = statusColors[status];
  return (
    <span className={statusPill(c.bg, c.color)}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: c.dot }} />
      {status}
    </span>
  );
}

function PriorityCell({ priority }: { priority: WorkOrder["priority"] }) {
  return (
    <span style={{ fontSize: 13, color: "#323130" }}>
      <span className={priorityDot(priorityColors[priority])} />
      {priority}
    </span>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
 * CommandBar
 * ──────────────────────────────────────────────────────────────────────── */
const commandItems: ICommandBarItemProps[] = [
  { key: "new", text: "New", iconProps: { iconName: "Add" } },
  { key: "edit", text: "Edit", iconProps: { iconName: "Edit" } },
  { key: "delete", text: "Delete", iconProps: { iconName: "Delete" } },
  { key: "refresh", text: "Refresh", iconProps: { iconName: "Refresh" } },
  { key: "export", text: "Export to Excel", iconProps: { iconName: "ExcelDocument" } },
  { key: "flow", text: "Flow", iconProps: { iconName: "Flow" }, subMenuProps: { items: [
    { key: "run", text: "Run a flow" },
    { key: "create", text: "Create a flow" },
  ] } },
];

const farItems: ICommandBarItemProps[] = [
  {
    key: "search",
    onRender: () => (
      <div style={{ display: "flex", alignItems: "center", height: 40 }}>
        <SearchBox
          placeholder="Search work orders"
          styles={{ root: { width: 240 } }}
        />
      </div>
    ),
  },
];

/* ─────────────────────────────────────────────────────────────────────────
 * View selector
 * ──────────────────────────────────────────────────────────────────────── */
const viewOptions: IDropdownOption[] = [
  { key: "active", text: "Active work orders" },
  { key: "open", text: "My open work orders" },
  { key: "today", text: "Scheduled today" },
  { key: "high", text: "High priority" },
];

/* ─────────────────────────────────────────────────────────────────────────
 * Form pieces
 * ──────────────────────────────────────────────────────────────────────── */
function FieldGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className={fieldGroup}>
      <Text className={fieldGroupTitle}>{title}</Text>
      {children}
    </div>
  );
}

function ReadField({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className={readField}>
      <Text className={readFieldLabel}>{label}</Text>
      <Text className={readFieldValue}>{value}</Text>
    </div>
  );
}

function DetailForm({ item }: { item: WorkOrder }) {
  return (
    <div className={formGrid}>
      <FieldGroup title="Summary">
        <ReadField label="Work order" value={item.id} />
        <ReadField label="Title" value={item.title} />
        <ReadField label="System status" value={<StatusChip status={item.status} />} />
        <ReadField label="Substatus" value={item.substatus} />
        <ReadField label="Priority" value={<PriorityCell priority={item.priority} />} />
      </FieldGroup>

      <FieldGroup title="Customer">
        <ReadField label="Service account" value={item.customer} />
        <ReadField label="Billing account" value={item.customer} />
        <ReadField label="Address" value={item.address} />
      </FieldGroup>

      <FieldGroup title="Service">
        <ReadField label="Work order type" value={item.type} />
        <ReadField label="Service territory" value={item.territory} />
        <ReadField label="Scheduled" value={item.scheduled} />
      </FieldGroup>

      <FieldGroup title="Assignment">
        <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 12 }}>
          {item.technicianInitials ? (
            <Persona
              text={item.technician}
              imageInitials={item.technicianInitials}
              size={PersonaSize.size40}
              hidePersonaDetails
            />
          ) : (
            <div
              style={{
                width: 40, height: 40, borderRadius: "50%",
                background: "#f3f2f1", color: "#a19f9d",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}
            >
              <FontIcon iconName="Contact" />
            </div>
          )}
          <Stack tokens={{ childrenGap: 0 }}>
            <Text styles={{ root: { fontSize: 14, fontWeight: 600 } }}>
              {item.technician === "—" ? "Unassigned" : item.technician}
            </Text>
            <Text styles={{ root: { fontSize: 12, color: "#605e5c" } }}>
              {item.territory} territory
            </Text>
          </Stack>
        </Stack>
        <ReadField
          label="Description"
          value={
            <TextField
              multiline
              autoAdjustHeight
              resizable={false}
              defaultValue={item.description}
              styles={{
                fieldGroup: { background: "#faf9f8" },
                field: { fontSize: 13 },
              }}
            />
          }
        />
      </FieldGroup>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
 * Page
 * ──────────────────────────────────────────────────────────────────────── */
export default function ListDetailPage() {
  const [selectedId, setSelectedId] = useState<string>(workOrders[0].id);
  const [view, setView] = useState<string | number>("active");

  const selected = workOrders.find((w) => w.id === selectedId);

  const columns: IColumn[] = [
    {
      key: "id",
      name: "Work order",
      fieldName: "id",
      minWidth: 80,
      maxWidth: 100,
      isResizable: true,
      onRender: (item: WorkOrder) => (
        <Text styles={{ root: { fontWeight: 600, color: "#0078d4", fontSize: 13 } }}>
          {item.id}
        </Text>
      ),
    },
    {
      key: "title",
      name: "Title",
      fieldName: "title",
      minWidth: 140,
      isResizable: true,
      onRender: (item: WorkOrder) => (
        <Stack tokens={{ childrenGap: 0 }} styles={{ root: { minWidth: 0 } }}>
          <Text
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
            {item.title}
          </Text>
          <Text
            styles={{
              root: {
                fontSize: 12,
                color: "#605e5c",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              },
            }}
          >
            {item.customer}
          </Text>
        </Stack>
      ),
    },
    {
      key: "status",
      name: "Status",
      fieldName: "status",
      minWidth: 130,
      isResizable: true,
      onRender: (item: WorkOrder) => <StatusChip status={item.status} />,
    },
    {
      key: "priority",
      name: "Priority",
      fieldName: "priority",
      minWidth: 80,
      onRender: (item: WorkOrder) => <PriorityCell priority={item.priority} />,
    },
  ];

  const onRenderRow = (props?: IDetailsRowProps) => {
    if (!props) return null;
    const isSelected = (props.item as WorkOrder).id === selectedId;
    return (
      <DetailsRow
        {...props}
        styles={{
          root: {
            background: isSelected ? rowSelectedBg : undefined,
            borderLeft: `2px solid ${isSelected ? rowSelectedBorder : "transparent"}`,
            transition: buttonRowTransition,
            cursor: "pointer",
            selectors: {
              ":hover": { background: isSelected ? rowSelectedBg : "#f3f2f1" },
            },
          },
        }}
      />
    );
  };

  return (
    <AppShell appName="Dynamics 365" section="Field Service" activeNavKey="work-orders">
      <div className={commandBarWrap}>
        <CommandBar items={commandItems} farItems={farItems} ariaLabel="Work order actions" />
      </div>

      <div className={twoPane}>
        {/* List pane */}
        <div className={listPane}>
          <div className={listToolbar}>
            <Dropdown
              ariaLabel="View"
              options={viewOptions}
              selectedKey={view}
              onChange={(_, o) => o && setView(o.key as string)}
              styles={{
                root: { minWidth: 200 },
                title: { border: "none", paddingLeft: 0, fontWeight: 600, fontSize: 14, height: 24, lineHeight: "24px" },
                caretDownWrapper: { height: 24, lineHeight: "24px" },
              }}
            />
            <Text styles={{ root: { fontSize: 12, color: "#605e5c" } }}>
              {workOrders.length} records
            </Text>
          </div>

          <div className={listScroll}>
            <DetailsList
              items={workOrders}
              columns={columns}
              selectionMode={SelectionMode.single}
              getKey={(item: WorkOrder) => item.id}
              setKey="work-orders-list"
              onActiveItemChanged={(item: WorkOrder) => setSelectedId(item.id)}
              onRenderRow={onRenderRow}
              compact
              isHeaderVisible
              styles={{
                root: { background: "transparent" },
                headerWrapper: { selectors: { ".ms-DetailsHeader": { paddingTop: 0 } } },
              }}
            />
          </div>
        </div>

        {/* Detail pane */}
        <div className={detailPane}>
          {selected ? (
            <>
              <div className={detailHeader}>
                <Stack tokens={{ childrenGap: 2 }}>
                  <Text className={detailIdLabel}>Work order · {selected.id}</Text>
                  <Text className={detailTitleText}>{selected.title}</Text>
                  <div className={headerChipsRow}>
                    <StatusChip status={selected.status} />
                    <PriorityCell priority={selected.priority} />
                    <Text styles={{ root: { fontSize: 12, color: "#605e5c" } }}>
                      <FontIcon iconName="Calendar" style={{ marginRight: 4, verticalAlign: "middle" }} />
                      {selected.scheduled}
                    </Text>
                  </div>
                </Stack>
                <Stack horizontal tokens={{ childrenGap: 8 }} verticalAlign="start">
                  <DefaultButton iconProps={{ iconName: "Save" }} text="Save" />
                  <DefaultButton iconProps={{ iconName: "SaveAndClose" }} text="Save & Close" />
                  <PrimaryButton iconProps={{ iconName: "CheckMark" }} text="Mark complete" />
                  <IconButton iconProps={{ iconName: "More" }} ariaLabel="More" />
                </Stack>
              </div>

              <Pivot
                styles={{
                  root: {
                    background: "#ffffff",
                    borderBottom: "1px solid #edebe9",
                    padding: "0 24px",
                    flexShrink: 0,
                  },
                  link: { height: 40, lineHeight: "40px", fontSize: 13 },
                  linkIsSelected: { height: 40, lineHeight: "40px", fontSize: 13 },
                }}
              >
                <PivotItem headerText="General" itemKey="general" />
                <PivotItem headerText="Schedule" itemKey="schedule" />
                <PivotItem headerText="Products & services" itemKey="products" />
                <PivotItem headerText="Activity" itemKey="activity" />
                <PivotItem headerText="Related" itemKey="related" />
              </Pivot>

              <div className={detailScroll}>
                <DetailForm item={selected} />
              </div>
            </>
          ) : (
            <div className={emptyDetail}>
              <FontIcon iconName="WorkforceManagement" style={{ fontSize: 32 }} />
              <Text>Select a work order to see its details.</Text>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
