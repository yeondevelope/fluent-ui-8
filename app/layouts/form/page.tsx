"use client";

import { useMemo, useState } from "react";
import {
  Stack,
  Text,
  TextField,
  Dropdown,
  IDropdownOption,
  ChoiceGroup,
  IChoiceGroupOption,
  DatePicker,
  Toggle,
  Persona,
  PersonaSize,
  PrimaryButton,
  DefaultButton,
  IconButton,
  FontIcon,
  Label,
  mergeStyles,
  AnimationClassNames,
  MotionDurations,
  MotionTimings,
} from "@fluentui/react";
import { AppShell } from "../../_components/app-shell";

/* ─────────────────────────────────────────────────────────────────────────
 * Steps
 * ──────────────────────────────────────────────────────────────────────── */
type StepKey = "customer" | "service" | "schedule" | "review";
const steps: { key: StepKey; label: string; icon: string }[] = [
  { key: "customer", label: "Customer", icon: "Contact" },
  { key: "service", label: "Service", icon: "Repair" },
  { key: "schedule", label: "Schedule", icon: "Calendar" },
  { key: "review", label: "Review", icon: "CheckList" },
];

/* ─────────────────────────────────────────────────────────────────────────
 * Form data
 * ──────────────────────────────────────────────────────────────────────── */
type FormData = {
  customer: string;
  billing: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  contact: string;
  phone: string;
  email: string;

  type: string;
  priority: string;
  territory: string;
  substatus: string;
  description: string;
  reportedBy: string;
  reference: string;

  scheduledStart: Date | undefined;
  scheduledEnd: Date | undefined;
  duration: string;
  timezone: string;
  technician: string;
  allowReschedule: boolean;

  sendConfirmation: boolean;
};

const initial: FormData = {
  customer: "Contoso Ltd",
  billing: "Contoso Ltd",
  address: "1 Microsoft Way",
  city: "Redmond",
  state: "WA",
  zip: "98052",
  contact: "Annie Lindqvist",
  phone: "(425) 555-0142",
  email: "annie.lindqvist@contoso.com",
  type: "preventative",
  priority: "normal",
  territory: "north",
  substatus: "new",
  description:
    "Quarterly HVAC inspection. Replace filters on floors 3–5; verify thermostat calibration.",
  reportedBy: "site-manager",
  reference: "CONT-Q2-HVAC-0042",
  scheduledStart: new Date(2026, 4, 20, 9, 0),
  scheduledEnd: new Date(2026, 4, 20, 13, 0),
  duration: "4",
  timezone: "pt",
  technician: "annie",
  allowReschedule: true,
  sendConfirmation: true,
};

/* ─────────────────────────────────────────────────────────────────────────
 * Options
 * ──────────────────────────────────────────────────────────────────────── */
const customerOpts: IDropdownOption[] = [
  { key: "Contoso Ltd", text: "Contoso Ltd" },
  { key: "Adventure Works", text: "Adventure Works" },
  { key: "Litware, Inc.", text: "Litware, Inc." },
  { key: "Fabrikam, Inc.", text: "Fabrikam, Inc." },
  { key: "Northwind Traders", text: "Northwind Traders" },
];
const stateOpts: IDropdownOption[] = ["WA", "OR", "CA", "NY", "TX"].map((s) => ({ key: s, text: s }));
const typeOpts: IDropdownOption[] = [
  { key: "preventative", text: "Preventative Maintenance" },
  { key: "repair", text: "Diagnosis and Repair" },
  { key: "install", text: "Install or replace" },
  { key: "inspection", text: "Inspection" },
];
const priorityOpts: IChoiceGroupOption[] = [
  { key: "low", text: "Low" },
  { key: "normal", text: "Normal" },
  { key: "high", text: "High" },
  { key: "critical", text: "Critical" },
];
const territoryOpts: IDropdownOption[] = [
  { key: "north", text: "North" },
  { key: "central", text: "Central" },
  { key: "south", text: "South" },
];
const substatusOpts: IDropdownOption[] = [
  { key: "new", text: "NEW" },
  { key: "proposed", text: "Proposed" },
  { key: "in-progress", text: "In progress" },
];
const reportedByOpts: IDropdownOption[] = [
  { key: "customer", text: "Customer" },
  { key: "site-manager", text: "Site manager" },
  { key: "iot", text: "IoT alert" },
  { key: "technician", text: "Technician" },
];
const timezoneOpts: IDropdownOption[] = [
  { key: "pt", text: "(UTC−08:00) Pacific Time" },
  { key: "mt", text: "(UTC−07:00) Mountain Time" },
  { key: "ct", text: "(UTC−06:00) Central Time" },
  { key: "et", text: "(UTC−05:00) Eastern Time" },
];
const technicianOpts: IDropdownOption[] = [
  { key: "annie", text: "Annie Lindqvist" },
  { key: "ted", text: "Ted Randall" },
  { key: "daisy", text: "Daisy Phillips" },
  { key: "maor", text: "Maor Sharett" },
];

/* ─────────────────────────────────────────────────────────────────────────
 * Styles
 * ──────────────────────────────────────────────────────────────────────── */
const pageHeader = mergeStyles({
  background: "#ffffff",
  borderBottom: "1px solid #edebe9",
  padding: "12px 24px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 16,
  flexShrink: 0,
});

const breadcrumb = mergeStyles({
  display: "inline-flex",
  alignItems: "center",
  gap: 4,
  fontSize: 12,
  color: "#605e5c",
});

const breadcrumbLink = mergeStyles({
  color: "#605e5c",
  textDecoration: "none",
  selectors: { ":hover": { color: "#0078d4", textDecoration: "underline" } },
});

const titleText = mergeStyles({
  fontSize: 20,
  fontWeight: 600,
  color: "#201f1e",
  marginTop: 2,
});

const stepperBar = mergeStyles({
  background: "#ffffff",
  borderBottom: "1px solid #edebe9",
  padding: "12px 24px",
  flexShrink: 0,
});

const stepperRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  maxWidth: 880,
  margin: "0 auto",
});

const stepBtn = (status: "done" | "current" | "pending") =>
  mergeStyles({
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    background: "transparent",
    border: "none",
    padding: 0,
    cursor: status === "pending" ? "default" : "pointer",
    color: status === "current" ? "#201f1e" : "#605e5c",
    fontFamily: "inherit",
    fontSize: 13,
    fontWeight: status === "current" ? 600 : 400,
    transition: `color ${MotionDurations.duration1} ${MotionTimings.standard}`,
    outline: "none",
    selectors: {
      ":focus-visible": { outline: "2px solid #0078d4", outlineOffset: "4px", borderRadius: 2 },
    },
  });

const stepCircle = (status: "done" | "current" | "pending") =>
  mergeStyles({
    width: 28,
    height: 28,
    borderRadius: "50%",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 13,
    fontWeight: 600,
    transition: `background ${MotionDurations.duration2} ${MotionTimings.standard}, color ${MotionDurations.duration2} ${MotionTimings.standard}, border-color ${MotionDurations.duration2} ${MotionTimings.standard}`,
    border: "2px solid",
    borderColor:
      status === "current" ? "#0078d4" :
      status === "done" ? "#0078d4" :
      "#d2d0ce",
    background:
      status === "current" ? "#ffffff" :
      status === "done" ? "#0078d4" :
      "#ffffff",
    color:
      status === "current" ? "#0078d4" :
      status === "done" ? "#ffffff" :
      "#a19f9d",
  });

const stepConnector = (done: boolean) =>
  mergeStyles({
    flex: 1,
    height: 1,
    background: done ? "#0078d4" : "#d2d0ce",
    margin: "0 12px",
    transition: `background ${MotionDurations.duration2} ${MotionTimings.standard}`,
  });

const body = mergeStyles({
  display: "flex",
  flex: 1,
  minHeight: 0,
  background: "#faf9f8",
});

const formScroll = mergeStyles({
  flex: 1,
  minWidth: 0,
  overflow: "auto",
  padding: "20px 32px 24px",
});

const formInner = mergeStyles({
  maxWidth: 720,
  margin: "0 auto",
  display: "flex",
  flexDirection: "column",
  gap: 16,
});

const sectionCard = mergeStyles({
  background: "#ffffff",
  border: "1px solid #edebe9",
  borderRadius: 4,
  boxShadow:
    "0 1.6px 3.6px rgba(0,0,0,0.07), 0 0.3px 0.9px rgba(0,0,0,0.06)",
  padding: "16px 20px 20px",
  display: "flex",
  flexDirection: "column",
  gap: 14,
});

const sectionTitleCls = mergeStyles({
  fontSize: 13,
  fontWeight: 600,
  color: "#323130",
  marginBottom: 2,
});

const fieldGrid2 = mergeStyles({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: 12,
});

const summaryPane = mergeStyles({
  width: 320,
  flexShrink: 0,
  borderLeft: "1px solid #edebe9",
  background: "#ffffff",
  overflow: "auto",
  padding: "20px 20px 24px",
});

const summaryHeader = mergeStyles({
  fontSize: 13,
  fontWeight: 600,
  color: "#323130",
  marginBottom: 4,
});

const summarySub = mergeStyles({
  fontSize: 12,
  color: "#605e5c",
  marginBottom: 12,
});

const summaryRow = mergeStyles({
  display: "flex",
  flexDirection: "column",
  gap: 2,
  padding: "8px 0",
  borderTop: "1px solid #f3f2f1",
  selectors: { "&:first-of-type": { borderTop: "none", paddingTop: 0 } },
});

const summaryLabel = mergeStyles({ fontSize: 11, color: "#605e5c", textTransform: "uppercase", letterSpacing: "0.3px" });
const summaryValue = mergeStyles({ fontSize: 13, color: "#201f1e" });

const actionBar = mergeStyles({
  background: "#ffffff",
  borderTop: "1px solid #edebe9",
  padding: "10px 24px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 12,
  flexShrink: 0,
});

const reviewGrid = mergeStyles({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: 12,
});

const reviewField = mergeStyles({
  padding: "8px 0",
  borderTop: "1px solid #f3f2f1",
  display: "flex",
  flexDirection: "column",
  gap: 2,
  selectors: { "&:first-of-type": { borderTop: "none", paddingTop: 0 } },
});

const reviewLabel = mergeStyles({ fontSize: 11, color: "#605e5c", textTransform: "uppercase", letterSpacing: "0.3px" });
const reviewValue = mergeStyles({ fontSize: 14, color: "#201f1e" });

/* ─────────────────────────────────────────────────────────────────────────
 * Stepper
 * ──────────────────────────────────────────────────────────────────────── */
function Stepper({
  current,
  onSelect,
}: {
  current: StepKey;
  onSelect: (k: StepKey) => void;
}) {
  const currentIndex = steps.findIndex((s) => s.key === current);
  return (
    <div className={stepperBar}>
      <div className={stepperRow}>
        {steps.map((s, i) => {
          const status: "done" | "current" | "pending" =
            i < currentIndex ? "done" : i === currentIndex ? "current" : "pending";
          return (
            <span key={s.key} style={{ display: "contents" }}>
              <button
                type="button"
                className={stepBtn(status)}
                onClick={() => status !== "pending" && onSelect(s.key)}
                aria-current={status === "current" ? "step" : undefined}
              >
                <span className={stepCircle(status)}>
                  {status === "done" ? (
                    <FontIcon iconName="CheckMark" style={{ fontSize: 12 }} />
                  ) : (
                    i + 1
                  )}
                </span>
                <span>{s.label}</span>
              </button>
              {i < steps.length - 1 ? (
                <span className={stepConnector(i < currentIndex)} aria-hidden />
              ) : null}
            </span>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
 * Section card
 * ──────────────────────────────────────────────────────────────────────── */
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className={sectionCard}>
      <Text className={sectionTitleCls}>{title}</Text>
      {children}
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
 * Page
 * ──────────────────────────────────────────────────────────────────────── */
export default function FormLayoutPage() {
  const [step, setStep] = useState<StepKey>("customer");
  const [data, setData] = useState<FormData>(initial);

  const update = <K extends keyof FormData>(key: K, value: FormData[K]) =>
    setData((d) => ({ ...d, [key]: value }));

  const stepIndex = steps.findIndex((s) => s.key === step);
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === steps.length - 1;
  const next = () => !isLast && setStep(steps[stepIndex + 1].key);
  const back = () => !isFirst && setStep(steps[stepIndex - 1].key);

  const customerSummary = useMemo(
    () => ({
      customer: data.customer,
      address: `${data.address}, ${data.city} ${data.state} ${data.zip}`.trim(),
      contact: data.contact,
    }),
    [data.customer, data.address, data.city, data.state, data.zip, data.contact],
  );

  const dropdownStyles = { dropdown: { width: "100%" } };
  const fieldStyles = { root: { width: "100%" } };

  return (
    <AppShell appName="Dynamics 365" section="Field Service" activeNavKey="work-orders">
      <header className={pageHeader}>
        <Stack tokens={{ childrenGap: 0 }}>
          <span className={breadcrumb}>
            <a className={breadcrumbLink} href="/layouts/list-detail">Work orders</a>
            <FontIcon iconName="ChevronRight" style={{ fontSize: 10 }} />
            <span>New</span>
          </span>
          <Text className={titleText}>New work order</Text>
        </Stack>
        <Stack horizontal tokens={{ childrenGap: 8 }}>
          <DefaultButton iconProps={{ iconName: "Save" }} text="Save draft" />
          <IconButton iconProps={{ iconName: "More" }} ariaLabel="More" />
        </Stack>
      </header>

      <Stepper current={step} onSelect={setStep} />

      <div className={body}>
        {/* Re-key on step so the form swaps content with a subtle in-place fade.
            Fluent rule: fade for same-surface content swap, slide for new pages. */}
        <div key={step} className={`${formScroll} ${AnimationClassNames.fadeIn100}`}>
          <div className={formInner}>
            {step === "customer" && (
              <>
                <Section title="Account">
                  <div className={fieldGrid2}>
                    <Dropdown
                      label="Service account"
                      required
                      options={customerOpts}
                      selectedKey={data.customer}
                      onChange={(_, o) => o && update("customer", o.key as string)}
                      styles={dropdownStyles}
                    />
                    <Dropdown
                      label="Billing account"
                      options={customerOpts}
                      selectedKey={data.billing}
                      onChange={(_, o) => o && update("billing", o.key as string)}
                      styles={dropdownStyles}
                    />
                  </div>
                </Section>

                <Section title="Service address">
                  <TextField
                    label="Street address"
                    value={data.address}
                    onChange={(_, v) => update("address", v ?? "")}
                    styles={fieldStyles}
                  />
                  <div className={fieldGrid2}>
                    <TextField
                      label="City"
                      value={data.city}
                      onChange={(_, v) => update("city", v ?? "")}
                      styles={fieldStyles}
                    />
                    <Dropdown
                      label="State"
                      options={stateOpts}
                      selectedKey={data.state}
                      onChange={(_, o) => o && update("state", o.key as string)}
                      styles={dropdownStyles}
                    />
                    <TextField
                      label="ZIP"
                      value={data.zip}
                      onChange={(_, v) => update("zip", v ?? "")}
                      styles={fieldStyles}
                    />
                  </div>
                </Section>

                <Section title="Primary contact">
                  <div className={fieldGrid2}>
                    <TextField
                      label="Name"
                      value={data.contact}
                      onChange={(_, v) => update("contact", v ?? "")}
                      styles={fieldStyles}
                    />
                    <TextField
                      label="Phone"
                      value={data.phone}
                      onChange={(_, v) => update("phone", v ?? "")}
                      styles={fieldStyles}
                    />
                  </div>
                  <TextField
                    label="Email"
                    value={data.email}
                    onChange={(_, v) => update("email", v ?? "")}
                    styles={fieldStyles}
                  />
                </Section>
              </>
            )}

            {step === "service" && (
              <>
                <Section title="Work order">
                  <div className={fieldGrid2}>
                    <Dropdown
                      label="Work order type"
                      required
                      options={typeOpts}
                      selectedKey={data.type}
                      onChange={(_, o) => o && update("type", o.key as string)}
                      styles={dropdownStyles}
                    />
                    <Dropdown
                      label="Service territory"
                      options={territoryOpts}
                      selectedKey={data.territory}
                      onChange={(_, o) => o && update("territory", o.key as string)}
                      styles={dropdownStyles}
                    />
                  </div>
                  <ChoiceGroup
                    label="Priority"
                    options={priorityOpts}
                    selectedKey={data.priority}
                    onChange={(_, o) => o && update("priority", o.key)}
                    styles={{ flexContainer: { display: "flex", gap: 16, flexWrap: "wrap" } }}
                  />
                  <Dropdown
                    label="Substatus"
                    options={substatusOpts}
                    selectedKey={data.substatus}
                    onChange={(_, o) => o && update("substatus", o.key as string)}
                    styles={dropdownStyles}
                  />
                </Section>

                <Section title="Details">
                  <TextField
                    label="Description"
                    multiline
                    rows={4}
                    autoAdjustHeight={false}
                    value={data.description}
                    onChange={(_, v) => update("description", v ?? "")}
                    styles={fieldStyles}
                  />
                  <div className={fieldGrid2}>
                    <Dropdown
                      label="Reported by"
                      options={reportedByOpts}
                      selectedKey={data.reportedBy}
                      onChange={(_, o) => o && update("reportedBy", o.key as string)}
                      styles={dropdownStyles}
                    />
                    <TextField
                      label="Reference number"
                      value={data.reference}
                      onChange={(_, v) => update("reference", v ?? "")}
                      styles={fieldStyles}
                    />
                  </div>
                </Section>
              </>
            )}

            {step === "schedule" && (
              <>
                <Section title="When">
                  <div className={fieldGrid2}>
                    <DatePicker
                      label="Scheduled start"
                      value={data.scheduledStart}
                      onSelectDate={(d) => update("scheduledStart", d ?? undefined)}
                      styles={fieldStyles}
                    />
                    <DatePicker
                      label="Scheduled end"
                      value={data.scheduledEnd}
                      onSelectDate={(d) => update("scheduledEnd", d ?? undefined)}
                      styles={fieldStyles}
                    />
                    <TextField
                      label="Estimated duration (hours)"
                      value={data.duration}
                      onChange={(_, v) => update("duration", v ?? "")}
                      styles={fieldStyles}
                    />
                    <Dropdown
                      label="Time zone"
                      options={timezoneOpts}
                      selectedKey={data.timezone}
                      onChange={(_, o) => o && update("timezone", o.key as string)}
                      styles={dropdownStyles}
                    />
                  </div>
                </Section>

                <Section title="Who">
                  <Dropdown
                    label="Assigned technician"
                    options={technicianOpts}
                    selectedKey={data.technician}
                    onChange={(_, o) => o && update("technician", o.key as string)}
                    styles={dropdownStyles}
                  />
                  <Toggle
                    label="Allow customer to reschedule via portal"
                    checked={data.allowReschedule}
                    onChange={(_, v) => update("allowReschedule", !!v)}
                    onText="Yes"
                    offText="No"
                  />
                </Section>
              </>
            )}

            {step === "review" && (
              <>
                <Section title="Customer">
                  <div className={reviewGrid}>
                    <div className={reviewField}>
                      <Text className={reviewLabel}>Service account</Text>
                      <Text className={reviewValue}>{data.customer}</Text>
                    </div>
                    <div className={reviewField}>
                      <Text className={reviewLabel}>Contact</Text>
                      <Text className={reviewValue}>{data.contact} · {data.phone}</Text>
                    </div>
                    <div className={reviewField}>
                      <Text className={reviewLabel}>Address</Text>
                      <Text className={reviewValue}>{customerSummary.address}</Text>
                    </div>
                  </div>
                </Section>

                <Section title="Service">
                  <div className={reviewGrid}>
                    <div className={reviewField}>
                      <Text className={reviewLabel}>Type</Text>
                      <Text className={reviewValue}>{typeOpts.find(t => t.key === data.type)?.text}</Text>
                    </div>
                    <div className={reviewField}>
                      <Text className={reviewLabel}>Priority</Text>
                      <Text className={reviewValue}>{priorityOpts.find(p => p.key === data.priority)?.text}</Text>
                    </div>
                    <div className={reviewField}>
                      <Text className={reviewLabel}>Territory</Text>
                      <Text className={reviewValue}>{territoryOpts.find(t => t.key === data.territory)?.text}</Text>
                    </div>
                    <div className={reviewField}>
                      <Text className={reviewLabel}>Reference</Text>
                      <Text className={reviewValue}>{data.reference || "—"}</Text>
                    </div>
                  </div>
                  <div className={reviewField}>
                    <Text className={reviewLabel}>Description</Text>
                    <Text className={reviewValue}>{data.description}</Text>
                  </div>
                </Section>

                <Section title="Schedule">
                  <div className={reviewGrid}>
                    <div className={reviewField}>
                      <Text className={reviewLabel}>Start</Text>
                      <Text className={reviewValue}>
                        {data.scheduledStart?.toLocaleString() ?? "—"}
                      </Text>
                    </div>
                    <div className={reviewField}>
                      <Text className={reviewLabel}>End</Text>
                      <Text className={reviewValue}>
                        {data.scheduledEnd?.toLocaleString() ?? "—"}
                      </Text>
                    </div>
                    <div className={reviewField}>
                      <Text className={reviewLabel}>Technician</Text>
                      <Text className={reviewValue}>
                        {technicianOpts.find(t => t.key === data.technician)?.text}
                      </Text>
                    </div>
                  </div>
                </Section>

                <Section title="Notifications">
                  <Toggle
                    label="Send confirmation email to customer"
                    checked={data.sendConfirmation}
                    onChange={(_, v) => update("sendConfirmation", !!v)}
                    onText="Yes"
                    offText="No"
                  />
                </Section>
              </>
            )}
          </div>
        </div>

        {/* Right-side live summary */}
        <aside className={summaryPane} aria-label="Work order summary">
          <Text className={summaryHeader}>Summary</Text>
          <Text className={summarySub}>Updates as you go.</Text>

          <div className={summaryRow}>
            <Text className={summaryLabel}>Work order</Text>
            <Text className={summaryValue}>WO-1050 (preview)</Text>
          </div>
          <div className={summaryRow}>
            <Text className={summaryLabel}>Customer</Text>
            <Text className={summaryValue}>{customerSummary.customer || "—"}</Text>
          </div>
          <div className={summaryRow}>
            <Text className={summaryLabel}>Address</Text>
            <Text className={summaryValue}>{customerSummary.address || "—"}</Text>
          </div>
          <div className={summaryRow}>
            <Text className={summaryLabel}>Type</Text>
            <Text className={summaryValue}>
              {typeOpts.find(t => t.key === data.type)?.text ?? "—"}
            </Text>
          </div>
          <div className={summaryRow}>
            <Text className={summaryLabel}>Priority</Text>
            <Text className={summaryValue}>
              {priorityOpts.find(p => p.key === data.priority)?.text ?? "—"}
            </Text>
          </div>
          <div className={summaryRow}>
            <Text className={summaryLabel}>Scheduled</Text>
            <Text className={summaryValue}>
              {data.scheduledStart
                ? data.scheduledStart.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })
                : "—"}
              {data.duration ? ` · ${data.duration}h` : ""}
            </Text>
          </div>
          <div className={summaryRow}>
            <Text className={summaryLabel}>Technician</Text>
            <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 8 }} styles={{ root: { marginTop: 2 } }}>
              <Persona
                size={PersonaSize.size24}
                imageInitials={(technicianOpts.find(t => t.key === data.technician)?.text ?? "  ").split(" ").map(s => s[0]).slice(0, 2).join("")}
                hidePersonaDetails
              />
              <Text className={summaryValue}>
                {technicianOpts.find(t => t.key === data.technician)?.text ?? "Unassigned"}
              </Text>
            </Stack>
          </div>
        </aside>
      </div>

      <footer className={actionBar}>
        <DefaultButton iconProps={{ iconName: "Cancel" }} text="Cancel" />
        <Stack horizontal tokens={{ childrenGap: 8 }}>
          <DefaultButton
            text="Back"
            iconProps={{ iconName: "Back" }}
            disabled={isFirst}
            onClick={back}
          />
          {isLast ? (
            <PrimaryButton iconProps={{ iconName: "CheckMark" }} text="Create work order" />
          ) : (
            <PrimaryButton
              text="Next"
              iconProps={{ iconName: "Forward" }}
              onClick={next}
            />
          )}
        </Stack>
      </footer>
    </AppShell>
  );
}
