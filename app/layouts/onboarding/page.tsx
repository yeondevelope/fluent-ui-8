"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Stack,
  Text,
  TextField,
  PrimaryButton,
  DefaultButton,
  IconButton,
  Dropdown,
  IDropdownOption,
  FontIcon,
  Toggle,
  Persona,
  PersonaSize,
  PersonaPresence,
  Spinner,
  SpinnerSize,
  AnimationClassNames,
  MotionDurations,
  MotionTimings,
  mergeStyles,
} from "@fluentui/react";

type Step = "welcome" | "role" | "company" | "data" | "invite" | "done";
type Role = "technician" | "dispatcher" | "manager" | "admin";
type DataSource = "fresh" | "import" | "sync";

const STEPS: { key: Step; label: string; helper: string }[] = [
  { key: "welcome", label: "Welcome", helper: "What you'll set up" },
  { key: "role", label: "Your role", helper: "How you use Field Service" },
  { key: "company", label: "Company", helper: "Industry & currency" },
  { key: "data", label: "Connect data", helper: "Start fresh or import" },
  { key: "invite", label: "Invite team", helper: "Email & features" },
  { key: "done", label: "All set", helper: "You're ready" },
];

const ROLE_OPTIONS: { key: Role; icon: string; title: string; desc: string; color: string }[] = [
  {
    key: "technician",
    icon: "ConstructionCone",
    title: "Field technician",
    desc: "I respond to work orders, drive between sites, and close jobs from a mobile device.",
    color: "#0078d4",
  },
  {
    key: "dispatcher",
    icon: "Calendar",
    title: "Dispatcher",
    desc: "I assign jobs to technicians, balance routes, and reshuffle when something slips.",
    color: "#107c10",
  },
  {
    key: "manager",
    icon: "AnalyticsReport",
    title: "Service manager",
    desc: "I watch SLAs, monitor team performance, and report up to leadership.",
    color: "#ca5010",
  },
  {
    key: "admin",
    icon: "Settings",
    title: "Administrator",
    desc: "I configure security roles, customize forms, and connect external systems.",
    color: "#5c2d91",
  },
];

const DATA_OPTIONS: {
  key: DataSource;
  icon: string;
  title: string;
  desc: string;
  badge?: string;
  color: string;
}[] = [
  {
    key: "fresh",
    icon: "Sparkle",
    title: "Start fresh",
    desc: "Begin with a small set of sample work orders, customers, and resources so you can try things out.",
    badge: "Recommended",
    color: "#0078d4",
  },
  {
    key: "import",
    icon: "ExcelDocument",
    title: "Import from Excel or CSV",
    desc: "Upload a spreadsheet of existing work orders. We'll map columns and preview before importing.",
    color: "#107c10",
  },
  {
    key: "sync",
    icon: "PlugConnected",
    title: "Sync from another system",
    desc: "Connect Salesforce Service Cloud, ServiceNow, Zendesk, or HubSpot to keep records in sync.",
    color: "#5c2d91",
  },
];

const SYNC_PROVIDERS = [
  { key: "salesforce", label: "Salesforce Service Cloud", color: "#00a1e0" },
  { key: "servicenow", label: "ServiceNow", color: "#62d84e" },
  { key: "zendesk", label: "Zendesk", color: "#03363d" },
  { key: "hubspot", label: "HubSpot", color: "#ff7a59" },
];

const INDUSTRY_OPTIONS: IDropdownOption[] = [
  { key: "hvac", text: "HVAC & climate control" },
  { key: "security", text: "Security & fire safety" },
  { key: "telecom", text: "Telecom & networking" },
  { key: "utilities", text: "Utilities & energy" },
  { key: "healthcare", text: "Healthcare equipment" },
  { key: "manufacturing", text: "Industrial maintenance" },
  { key: "other", text: "Other" },
];

const SIZE_OPTIONS: IDropdownOption[] = [
  { key: "s", text: "1 – 10 people" },
  { key: "m", text: "11 – 50 people" },
  { key: "l", text: "51 – 200 people" },
  { key: "xl", text: "201 – 1000 people" },
  { key: "xxl", text: "1000+ people" },
];

const CURRENCY_OPTIONS: IDropdownOption[] = [
  { key: "usd", text: "USD — US Dollar" },
  { key: "eur", text: "EUR — Euro" },
  { key: "gbp", text: "GBP — British Pound" },
  { key: "cad", text: "CAD — Canadian Dollar" },
  { key: "jpy", text: "JPY — Japanese Yen" },
];

interface FormData {
  role: Role | null;
  companyName: string;
  industry: string;
  size: string;
  currency: string;
  dataSource: DataSource;
  syncProvider: string;
  invites: string[];
  defaultInviteRole: string;
  features: {
    mobile: boolean;
    iot: boolean;
    portal: boolean;
    scheduling: boolean;
    inventory: boolean;
  };
}

/* -------- styles -------- */

const page = mergeStyles({
  minHeight: "calc(100vh - 0px)",
  width: "100%",
  display: "flex",
  fontFamily: "'Segoe UI', system-ui, sans-serif",
  color: "#201f1e",
  background: "#ffffff",
  selectors: {
    "@media (max-width: 880px)": { flexDirection: "column" },
  },
});

const leftPane = mergeStyles({
  width: 360,
  flexShrink: 0,
  background:
    "radial-gradient(120% 80% at 100% 0%, rgba(177, 70, 194, 0.45) 0%, transparent 55%), linear-gradient(165deg, #002050 0%, #004578 45%, #0078d4 100%)",
  color: "#ffffff",
  padding: "32px 32px 32px",
  position: "relative",
  display: "flex",
  flexDirection: "column",
  gap: 32,
  selectors: {
    "@media (max-width: 880px)": {
      width: "auto",
      padding: "20px 24px",
      gap: 18,
    },
  },
});

const leftBrand = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 10,
});

const msLogo = mergeStyles({
  display: "inline-grid",
  gridTemplateColumns: "10px 10px",
  gridTemplateRows: "10px 10px",
  gap: 2,
});

const leftHeading = mergeStyles({
  fontSize: 22,
  fontWeight: 600,
  lineHeight: "26px",
});

const leftSubtitle = mergeStyles({
  fontSize: 13,
  color: "rgba(255, 255, 255, 0.78)",
  marginTop: 6,
});

const stepperWrap = mergeStyles({
  display: "flex",
  flexDirection: "column",
  gap: 0,
  flex: 1,
  selectors: {
    "@media (max-width: 880px)": {
      flexDirection: "row",
      overflow: "auto",
      gap: 12,
      padding: "8px 0",
    },
  },
});

const stepRow = (state: "done" | "current" | "upcoming") =>
  mergeStyles({
    display: "flex",
    alignItems: "stretch",
    gap: 12,
    minHeight: 48,
    opacity: state === "upcoming" ? 0.6 : 1,
    transition: `opacity ${MotionDurations.duration2} ${MotionTimings.standard}`,
    selectors: {
      "@media (max-width: 880px)": {
        alignItems: "center",
        minHeight: 0,
        flex: "0 0 auto",
      },
    },
  });

const stepBullet = (state: "done" | "current" | "upcoming") =>
  mergeStyles({
    width: 28,
    height: 28,
    flexShrink: 0,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 12,
    fontWeight: 600,
    transition: `background ${MotionDurations.duration2} ${MotionTimings.standard}, color ${MotionDurations.duration2} ${MotionTimings.standard}`,
    background: state === "upcoming" ? "transparent" : "#ffffff",
    color: state === "upcoming" ? "rgba(255, 255, 255, 0.7)" : "#0078d4",
    border: state === "upcoming" ? "1px solid rgba(255, 255, 255, 0.35)" : "none",
    boxShadow:
      state === "current" ? "0 0 0 4px rgba(255, 255, 255, 0.22)" : "none",
  });

const stepBulletCol = mergeStyles({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 0,
});

const stepConnector = (state: "done" | "rest") =>
  mergeStyles({
    flex: 1,
    width: 2,
    minHeight: 18,
    background: state === "done" ? "#ffffff" : "rgba(255, 255, 255, 0.25)",
    margin: "4px 0",
    selectors: {
      "@media (max-width: 880px)": { display: "none" },
    },
  });

const stepLabelCol = mergeStyles({
  paddingTop: 4,
  paddingBottom: 12,
  display: "flex",
  flexDirection: "column",
  gap: 2,
  selectors: {
    "@media (max-width: 880px)": { padding: 0 },
  },
});

const stepLabel = (state: "done" | "current" | "upcoming") =>
  mergeStyles({
    fontSize: 14,
    fontWeight: state === "current" ? 600 : 500,
    color: state === "upcoming" ? "rgba(255, 255, 255, 0.75)" : "#ffffff",
  });

const stepHelper = mergeStyles({
  fontSize: 12,
  color: "rgba(255, 255, 255, 0.65)",
  selectors: {
    "@media (max-width: 880px)": { display: "none" },
  },
});

const leftFootnote = mergeStyles({
  fontSize: 12,
  color: "rgba(255, 255, 255, 0.65)",
  selectors: {
    "@media (max-width: 880px)": { display: "none" },
  },
});

const rightPane = mergeStyles({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  minWidth: 0,
});

const rightHeader = mergeStyles({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "16px 32px",
  borderBottom: "1px solid #f3f2f1",
  fontSize: 13,
  color: "#605e5c",
});

const rightBody = mergeStyles({
  flex: 1,
  overflow: "auto",
  padding: "32px 48px 24px",
  selectors: {
    "@media (max-width: 600px)": { padding: "24px 20px 16px" },
  },
});

const bodyInner = mergeStyles({
  maxWidth: 640,
  margin: "0 auto",
  display: "flex",
  flexDirection: "column",
  gap: 20,
});

const stepHeading = mergeStyles({
  fontSize: 28,
  fontWeight: 600,
  color: "#201f1e",
  lineHeight: "32px",
});

const stepIntro = mergeStyles({
  fontSize: 14,
  color: "#605e5c",
  lineHeight: "20px",
});

const valueGrid = mergeStyles({
  display: "grid",
  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  gap: 12,
  marginTop: 8,
  selectors: {
    "@media (max-width: 720px)": { gridTemplateColumns: "minmax(0, 1fr)" },
  },
});

const valueCard = mergeStyles({
  background: "#faf9f8",
  border: "1px solid #edebe9",
  borderRadius: 4,
  padding: 16,
  display: "flex",
  flexDirection: "column",
  gap: 8,
});

const valueIcon = (color: string) =>
  mergeStyles({
    width: 32,
    height: 32,
    borderRadius: 6,
    background: `${color}1A`,
    color,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 16,
  });

const valueTitle = mergeStyles({
  fontSize: 13,
  fontWeight: 600,
  color: "#201f1e",
});

const valueDesc = mergeStyles({
  fontSize: 12,
  color: "#605e5c",
  lineHeight: "17px",
});

const optionGrid2 = mergeStyles({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: 12,
  selectors: {
    "@media (max-width: 720px)": { gridTemplateColumns: "minmax(0, 1fr)" },
  },
});

const optionGrid1 = mergeStyles({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: 12,
});

const optionCard = (selected: boolean, accent: string) =>
  mergeStyles({
    position: "relative",
    background: "#ffffff",
    border: `1px solid ${selected ? accent : "#d2d0ce"}`,
    boxShadow: selected
      ? `0 0 0 1px ${accent} inset, 0 2px 6px ${accent}20`
      : "0 1px 2px rgba(0,0,0,0.04)",
    borderRadius: 4,
    padding: 16,
    cursor: "pointer",
    display: "flex",
    gap: 12,
    transition: `border-color ${MotionDurations.duration2} ${MotionTimings.standard}, box-shadow ${MotionDurations.duration2} ${MotionTimings.standard}, transform ${MotionDurations.duration2} ${MotionTimings.standard}`,
    selectors: {
      ":hover": {
        borderColor: accent,
        transform: "translateY(-1px)",
      },
    },
  });

const optionIcon = (color: string) =>
  mergeStyles({
    width: 40,
    height: 40,
    borderRadius: 6,
    background: `${color}1A`,
    color,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 18,
    flexShrink: 0,
  });

const optionBody = mergeStyles({
  display: "flex",
  flexDirection: "column",
  gap: 4,
  flex: 1,
  minWidth: 0,
});

const optionTitleRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 8,
});

const optionTitle = mergeStyles({
  fontSize: 14,
  fontWeight: 600,
  color: "#201f1e",
});

const optionBadge = (color: string) =>
  mergeStyles({
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: "0.4px",
    textTransform: "uppercase",
    color,
    background: `${color}1A`,
    borderRadius: 999,
    padding: "2px 8px",
  });

const optionDesc = mergeStyles({
  fontSize: 12,
  color: "#605e5c",
  lineHeight: "17px",
});

const optionCheck = (color: string, visible: boolean) =>
  mergeStyles({
    width: 22,
    height: 22,
    borderRadius: "50%",
    background: visible ? color : "transparent",
    border: visible ? `1px solid ${color}` : "1px solid #d2d0ce",
    color: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 11,
    flexShrink: 0,
    transition: `background ${MotionDurations.duration2} ${MotionTimings.standard}`,
  });

const fieldGrid = mergeStyles({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: 16,
  selectors: {
    "@media (max-width: 600px)": { gridTemplateColumns: "minmax(0, 1fr)" },
  },
});

const fieldFull = mergeStyles({
  gridColumn: "1 / -1",
});

const inviteRow = mergeStyles({
  display: "flex",
  alignItems: "stretch",
  gap: 8,
});

const inviteInputBox = mergeStyles({
  flex: 1,
  display: "flex",
  flexWrap: "wrap",
  gap: 6,
  alignItems: "center",
  border: "1px solid #605e5c",
  borderRadius: 2,
  padding: "5px 8px",
  minHeight: 32,
  background: "#ffffff",
  selectors: {
    ":focus-within": {
      borderColor: "#0078d4",
      boxShadow: "inset 0 -2px 0 0 #0078d4",
    },
  },
});

const inviteChip = mergeStyles({
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  padding: "2px 4px 2px 8px",
  background: "#deecf9",
  color: "#003e72",
  borderRadius: 4,
  fontSize: 12,
});

const inviteChipRemove = mergeStyles({
  width: 16,
  height: 16,
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  fontSize: 9,
  color: "#003e72",
  selectors: {
    ":hover": { background: "rgba(0,62,114,0.15)" },
  },
});

const inviteInput = mergeStyles({
  border: "none",
  outline: "none",
  flex: 1,
  minWidth: 120,
  fontSize: 13,
  padding: "2px 4px",
  fontFamily: "inherit",
  color: "#201f1e",
  background: "transparent",
});

const featureCard = mergeStyles({
  background: "#faf9f8",
  border: "1px solid #edebe9",
  borderRadius: 4,
});

const featureRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 14,
  padding: "12px 16px",
  borderBottom: "1px solid #edebe9",
  selectors: {
    "&:last-of-type": { borderBottom: "none" },
  },
});

const featureIcon = (color: string) =>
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

const featureLabel = mergeStyles({
  display: "flex",
  flexDirection: "column",
  flex: 1,
  minWidth: 0,
});

const summaryCard = mergeStyles({
  background: "#faf9f8",
  border: "1px solid #edebe9",
  borderRadius: 4,
  padding: 20,
  display: "flex",
  flexDirection: "column",
  gap: 12,
});

const summaryRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 10,
  fontSize: 13,
  color: "#323130",
});

const summaryLabel = mergeStyles({
  color: "#605e5c",
  width: 110,
  flexShrink: 0,
});

const successCheck = mergeStyles({
  width: 72,
  height: 72,
  borderRadius: "50%",
  background: "linear-gradient(135deg, #2da44e, #107c10)",
  color: "#ffffff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 32,
  margin: "0 auto 8px",
  boxShadow: "0 4px 16px rgba(16, 124, 16, 0.25)",
});

const rightFooter = mergeStyles({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "16px 32px",
  borderTop: "1px solid #f3f2f1",
  background: "#fafafa",
  gap: 8,
});

const progressBar = mergeStyles({
  width: "100%",
  height: 4,
  background: "#f3f2f1",
  overflow: "hidden",
});

const progressFill = (pct: number) =>
  mergeStyles({
    width: `${pct}%`,
    height: "100%",
    background: "linear-gradient(90deg, #0078d4, #5c2d91)",
    transition: `width ${MotionDurations.duration3} ${MotionTimings.standard}`,
  });

const skipLink = mergeStyles({
  fontSize: 13,
  color: "#0067b8",
  cursor: "pointer",
  selectors: {
    ":hover": { textDecoration: "underline" },
  },
});

function MicrosoftLogo({ size = 12 }: { size?: number }) {
  return (
    <span
      className={mergeStyles({
        display: "inline-grid",
        gridTemplateColumns: `${size}px ${size}px`,
        gridTemplateRows: `${size}px ${size}px`,
        gap: 2,
      })}
    >
      <span style={{ width: size, height: size, background: "#f25022" }} />
      <span style={{ width: size, height: size, background: "#7fba00" }} />
      <span style={{ width: size, height: size, background: "#00a4ef" }} />
      <span style={{ width: size, height: size, background: "#ffb900" }} />
    </span>
  );
}

export default function OnboardingLayoutPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("welcome");
  const [finishing, setFinishing] = useState(false);
  const [pendingInvite, setPendingInvite] = useState("");
  const [form, setForm] = useState<FormData>({
    role: "dispatcher",
    companyName: "Contoso Field Services",
    industry: "security",
    size: "m",
    currency: "usd",
    dataSource: "fresh",
    syncProvider: "salesforce",
    invites: ["annie.lindqvist@contoso.com", "maor.sharett@contoso.com"],
    defaultInviteRole: "technician",
    features: {
      mobile: true,
      iot: false,
      portal: false,
      scheduling: true,
      inventory: true,
    },
  });

  const idx = STEPS.findIndex((s) => s.key === step);
  const progressPct = Math.round(((idx + 1) / STEPS.length) * 100);

  const canNext =
    step === "welcome"
      ? true
      : step === "role"
      ? !!form.role
      : step === "company"
      ? form.companyName.trim().length > 0
      : step === "data"
      ? !!form.dataSource
      : true;

  const goNext = () => {
    if (idx < STEPS.length - 1) setStep(STEPS[idx + 1].key);
  };
  const goBack = () => {
    if (idx > 0) setStep(STEPS[idx - 1].key);
  };
  const finish = () => {
    setFinishing(true);
    setTimeout(() => {
      router.push("/layouts/dashboard");
    }, 700);
  };

  const addInvite = () => {
    const v = pendingInvite.trim().replace(/,$/, "");
    if (!v) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return;
    if (form.invites.includes(v)) {
      setPendingInvite("");
      return;
    }
    setForm((f) => ({ ...f, invites: [...f.invites, v] }));
    setPendingInvite("");
  };

  const removeInvite = (email: string) =>
    setForm((f) => ({ ...f, invites: f.invites.filter((x) => x !== email) }));

  const stepState = (i: number): "done" | "current" | "upcoming" =>
    i < idx ? "done" : i === idx ? "current" : "upcoming";

  /* -------- step bodies -------- */

  const WelcomeStep = (
    <>
      <div className={stepHeading}>Welcome to Field Service</div>
      <div className={stepIntro}>
        Set things up the way your team works. We&apos;ll personalize Dynamics 365 in 5 quick
        steps — you can change anything later from Settings.
      </div>

      <div className={valueGrid}>
        <div className={valueCard}>
          <div className={valueIcon("#0078d4")}>
            <FontIcon iconName="WorkItem" />
          </div>
          <div className={valueTitle}>Track every job</div>
          <div className={valueDesc}>
            From request to invoice — every work order, every site visit, every part used.
          </div>
        </div>
        <div className={valueCard}>
          <div className={valueIcon("#107c10")}>
            <FontIcon iconName="Calendar" />
          </div>
          <div className={valueTitle}>Schedule smarter</div>
          <div className={valueDesc}>
            Match jobs to technicians by skills, location, and availability automatically.
          </div>
        </div>
        <div className={valueCard}>
          <div className={valueIcon("#5c2d91")}>
            <FontIcon iconName="CellPhone" />
          </div>
          <div className={valueTitle}>Mobile-first</div>
          <div className={valueDesc}>
            Technicians close work orders, capture signatures, and snap photos from the app.
          </div>
        </div>
      </div>

      <Stack
        horizontal
        verticalAlign="center"
        tokens={{ childrenGap: 8 }}
        styles={{ root: { marginTop: 12, fontSize: 13, color: "#605e5c" } }}
      >
        <FontIcon iconName="Clock" />
        <span>Setup takes about 2 minutes.</span>
      </Stack>
    </>
  );

  const RoleStep = (
    <>
      <div className={stepHeading}>Which role describes you best?</div>
      <div className={stepIntro}>
        We&apos;ll tailor what you see on first launch — the dashboard, suggested views, and the
        tour we run.
      </div>

      <div className={optionGrid2}>
        {ROLE_OPTIONS.map((r) => {
          const selected = form.role === r.key;
          return (
            <div
              key={r.key}
              className={optionCard(selected, r.color)}
              onClick={() => setForm((f) => ({ ...f, role: r.key }))}
              role="radio"
              aria-checked={selected}
            >
              <div className={optionIcon(r.color)}>
                <FontIcon iconName={r.icon} />
              </div>
              <div className={optionBody}>
                <div className={optionTitle}>{r.title}</div>
                <div className={optionDesc}>{r.desc}</div>
              </div>
              <div className={optionCheck(r.color, selected)}>
                {selected && <FontIcon iconName="CheckMark" />}
              </div>
            </div>
          );
        })}
      </div>

      <Stack
        horizontal
        verticalAlign="center"
        tokens={{ childrenGap: 6 }}
        styles={{ root: { color: "#605e5c", fontSize: 12 } }}
      >
        <FontIcon iconName="Info" />
        <span>You can switch roles or grant additional ones later from your profile.</span>
      </Stack>
    </>
  );

  const CompanyStep = (
    <>
      <div className={stepHeading}>Tell us about your company</div>
      <div className={stepIntro}>
        We&apos;ll use this to set defaults for currency, regional formats, and the data we
        suggest. Nothing leaves your tenant.
      </div>

      <div className={fieldGrid}>
        <div className={fieldFull}>
          <TextField
            label="Company name"
            value={form.companyName}
            onChange={(_, v) => setForm((f) => ({ ...f, companyName: v || "" }))}
            required
          />
        </div>
        <Dropdown
          label="Industry"
          options={INDUSTRY_OPTIONS}
          selectedKey={form.industry}
          onChange={(_, opt) =>
            opt && setForm((f) => ({ ...f, industry: opt.key as string }))
          }
        />
        <Dropdown
          label="Company size"
          options={SIZE_OPTIONS}
          selectedKey={form.size}
          onChange={(_, opt) => opt && setForm((f) => ({ ...f, size: opt.key as string }))}
        />
        <Dropdown
          label="Primary currency"
          options={CURRENCY_OPTIONS}
          selectedKey={form.currency}
          onChange={(_, opt) =>
            opt && setForm((f) => ({ ...f, currency: opt.key as string }))
          }
        />
        <TextField label="Country / region" defaultValue="United States" />
      </div>
    </>
  );

  const DataStep = (
    <>
      <div className={stepHeading}>Connect your data</div>
      <div className={stepIntro}>
        Start fresh and explore, bring in your existing records, or sync with the system you
        already use. You can add more sources later.
      </div>

      <div className={optionGrid1}>
        {DATA_OPTIONS.map((o) => {
          const selected = form.dataSource === o.key;
          return (
            <div
              key={o.key}
              className={optionCard(selected, o.color)}
              onClick={() => setForm((f) => ({ ...f, dataSource: o.key }))}
              role="radio"
              aria-checked={selected}
            >
              <div className={optionIcon(o.color)}>
                <FontIcon iconName={o.icon} />
              </div>
              <div className={optionBody}>
                <div className={optionTitleRow}>
                  <span className={optionTitle}>{o.title}</span>
                  {o.badge && <span className={optionBadge(o.color)}>{o.badge}</span>}
                </div>
                <div className={optionDesc}>{o.desc}</div>

                {o.key === "sync" && selected && (
                  <Stack
                    horizontal
                    wrap
                    tokens={{ childrenGap: 6 }}
                    styles={{ root: { marginTop: 10 } }}
                  >
                    {SYNC_PROVIDERS.map((p) => {
                      const active = form.syncProvider === p.key;
                      return (
                        <span
                          key={p.key}
                          onClick={(e) => {
                            e.stopPropagation();
                            setForm((f) => ({ ...f, syncProvider: p.key }));
                          }}
                          className={mergeStyles({
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 6,
                            padding: "4px 10px",
                            border: `1px solid ${active ? p.color : "#d2d0ce"}`,
                            background: active ? `${p.color}1A` : "#ffffff",
                            color: active ? p.color : "#201f1e",
                            borderRadius: 999,
                            fontSize: 12,
                            fontWeight: active ? 600 : 500,
                            cursor: "pointer",
                          })}
                        >
                          <span
                            className={mergeStyles({
                              width: 6,
                              height: 6,
                              borderRadius: "50%",
                              background: p.color,
                            })}
                          />
                          {p.label}
                        </span>
                      );
                    })}
                  </Stack>
                )}
              </div>
              <div className={optionCheck(o.color, selected)}>
                {selected && <FontIcon iconName="CheckMark" />}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );

  const InviteStep = (
    <>
      <div className={stepHeading}>Invite your team & pick features</div>
      <div className={stepIntro}>
        Add teammates by email and choose the features to turn on. Everything here is optional —
        the basics are ready as soon as you finish.
      </div>

      <Stack tokens={{ childrenGap: 6 }}>
        <Text styles={{ root: { fontWeight: 600, fontSize: 13, color: "#323130" } }}>
          Invite teammates
        </Text>
        <div className={inviteRow}>
          <div className={inviteInputBox}>
            {form.invites.map((email) => (
              <span key={email} className={inviteChip}>
                <FontIcon iconName="Mail" style={{ fontSize: 10 }} />
                {email}
                <span
                  className={inviteChipRemove}
                  role="button"
                  onClick={() => removeInvite(email)}
                >
                  <FontIcon iconName="Cancel" />
                </span>
              </span>
            ))}
            <input
              className={inviteInput}
              placeholder={form.invites.length ? "Add another email…" : "name@company.com"}
              value={pendingInvite}
              onChange={(e) => setPendingInvite(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === ",") {
                  e.preventDefault();
                  addInvite();
                } else if (e.key === "Backspace" && !pendingInvite && form.invites.length) {
                  removeInvite(form.invites[form.invites.length - 1]);
                }
              }}
              onBlur={addInvite}
            />
          </div>
          <Dropdown
            options={[
              { key: "technician", text: "As Technician" },
              { key: "dispatcher", text: "As Dispatcher" },
              { key: "manager", text: "As Service manager" },
              { key: "admin", text: "As Administrator" },
            ]}
            selectedKey={form.defaultInviteRole}
            onChange={(_, opt) =>
              opt && setForm((f) => ({ ...f, defaultInviteRole: opt.key as string }))
            }
            styles={{ root: { minWidth: 180 } }}
          />
        </div>
        <Text styles={{ root: { fontSize: 12, color: "#605e5c" } }}>
          Press Enter or comma to add. Invites are sent when setup finishes.
        </Text>
      </Stack>

      <Stack tokens={{ childrenGap: 8 }}>
        <Text styles={{ root: { fontWeight: 600, fontSize: 13, color: "#323130" } }}>
          Optional features
        </Text>
        <div className={featureCard}>
          {[
            {
              key: "mobile" as const,
              icon: "CellPhone",
              color: "#0078d4",
              title: "Field Service mobile app",
              desc: "Technicians can update jobs and capture signatures from iOS and Android.",
            },
            {
              key: "scheduling" as const,
              icon: "Calendar",
              color: "#107c10",
              title: "Schedule assistant",
              desc: "Suggests technicians based on skills, location, and current load.",
            },
            {
              key: "inventory" as const,
              icon: "Inventory",
              color: "#ca5010",
              title: "Inventory & parts",
              desc: "Track stock per warehouse and per service van.",
            },
            {
              key: "iot" as const,
              icon: "Streaming",
              color: "#5c2d91",
              title: "IoT alerts",
              desc: "Auto-create work orders when connected devices trigger alarms.",
            },
            {
              key: "portal" as const,
              icon: "Globe",
              color: "#038387",
              title: "Customer self-service portal",
              desc: "Let customers submit and track requests from a branded web portal.",
            },
          ].map((f) => (
            <div key={f.key} className={featureRow}>
              <div className={featureIcon(f.color)}>
                <FontIcon iconName={f.icon} />
              </div>
              <div className={featureLabel}>
                <Text styles={{ root: { fontSize: 13, fontWeight: 600, color: "#201f1e" } }}>
                  {f.title}
                </Text>
                <Text styles={{ root: { fontSize: 12, color: "#605e5c" } }}>{f.desc}</Text>
              </div>
              <Toggle
                checked={form.features[f.key]}
                onChange={(_, v) =>
                  setForm((prev) => ({
                    ...prev,
                    features: { ...prev.features, [f.key]: !!v },
                  }))
                }
                styles={{ root: { margin: 0 } }}
              />
            </div>
          ))}
        </div>
      </Stack>
    </>
  );

  const role = ROLE_OPTIONS.find((r) => r.key === form.role);
  const industry = INDUSTRY_OPTIONS.find((i) => i.key === form.industry);
  const currency = CURRENCY_OPTIONS.find((c) => c.key === form.currency);
  const dataChoice = DATA_OPTIONS.find((d) => d.key === form.dataSource);
  const featuresOn = (Object.keys(form.features) as Array<keyof typeof form.features>).filter(
    (k) => form.features[k],
  ).length;

  const DoneStep = (
    <>
      <div className={successCheck}>
        <FontIcon iconName="CheckMark" />
      </div>
      <div className={stepHeading} style={{ textAlign: "center" }}>
        You&apos;re all set
      </div>
      <div className={stepIntro} style={{ textAlign: "center" }}>
        Welcome to Dynamics 365 Field Service. Here&apos;s what we&apos;ve set up — you can change
        any of it later from Settings.
      </div>

      <div className={summaryCard}>
        <div className={summaryRow}>
          <span className={summaryLabel}>Role</span>
          <FontIcon iconName={role?.icon || "ContactCard"} style={{ color: role?.color }} />
          <span>{role?.title || "—"}</span>
        </div>
        <div className={summaryRow}>
          <span className={summaryLabel}>Company</span>
          <FontIcon iconName="CityNext" style={{ color: "#605e5c" }} />
          <span>
            {form.companyName} · {industry?.text} · {currency?.text}
          </span>
        </div>
        <div className={summaryRow}>
          <span className={summaryLabel}>Data</span>
          <FontIcon iconName={dataChoice?.icon || "Database"} style={{ color: dataChoice?.color }} />
          <span>
            {dataChoice?.title}
            {form.dataSource === "sync" &&
              ` · ${SYNC_PROVIDERS.find((p) => p.key === form.syncProvider)?.label}`}
          </span>
        </div>
        <div className={summaryRow}>
          <span className={summaryLabel}>Invites</span>
          <FontIcon iconName="AddFriend" style={{ color: "#605e5c" }} />
          <span>
            {form.invites.length} teammate{form.invites.length === 1 ? "" : "s"} will be invited
          </span>
        </div>
        <div className={summaryRow}>
          <span className={summaryLabel}>Features</span>
          <FontIcon iconName="Puzzle" style={{ color: "#605e5c" }} />
          <span>
            {featuresOn} of 5 enabled
          </span>
        </div>
      </div>

      <Stack
        horizontal
        horizontalAlign="center"
        verticalAlign="center"
        tokens={{ childrenGap: 12 }}
        styles={{ root: { marginTop: 8 } }}
      >
        <Persona
          text={form.companyName}
          secondaryText={role?.title}
          imageInitials={form.companyName
            .split(/\s+/)
            .map((s) => s[0])
            .slice(0, 2)
            .join("")}
          presence={PersonaPresence.online}
          size={PersonaSize.size40}
        />
      </Stack>
    </>
  );

  const content =
    step === "welcome"
      ? WelcomeStep
      : step === "role"
      ? RoleStep
      : step === "company"
      ? CompanyStep
      : step === "data"
      ? DataStep
      : step === "invite"
      ? InviteStep
      : DoneStep;

  return (
    <div className={page}>
      {/* Left brand + stepper */}
      <div className={leftPane}>
        <div className={leftBrand}>
          <MicrosoftLogo size={14} />
          <Text styles={{ root: { color: "#ffffff", fontWeight: 600, fontSize: 14 } }}>
            Microsoft
          </Text>
        </div>

        <div>
          <div className={leftHeading}>Dynamics 365 Field Service</div>
          <div className={leftSubtitle}>Setup · {progressPct}% complete</div>
        </div>

        <div className={stepperWrap}>
          {STEPS.map((s, i) => {
            const state = stepState(i);
            const isLast = i === STEPS.length - 1;
            return (
              <div key={s.key} className={stepRow(state)}>
                <div className={stepBulletCol}>
                  <div className={stepBullet(state)}>
                    {state === "done" ? <FontIcon iconName="CheckMark" /> : i + 1}
                  </div>
                  {!isLast && (
                    <div className={stepConnector(state === "done" ? "done" : "rest")} />
                  )}
                </div>
                <div className={stepLabelCol}>
                  <div className={stepLabel(state)}>{s.label}</div>
                  <div className={stepHelper}>{s.helper}</div>
                </div>
              </div>
            );
          })}
        </div>

        <div className={leftFootnote}>
          By continuing you agree to the{" "}
          <span style={{ textDecoration: "underline", cursor: "pointer" }}>terms of use</span>{" "}
          and{" "}
          <span style={{ textDecoration: "underline", cursor: "pointer" }}>privacy statement</span>.
        </div>
      </div>

      {/* Right pane */}
      <div className={rightPane}>
        <div className={rightHeader}>
          <span>
            Step {idx + 1} of {STEPS.length}
          </span>
          <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 16 }}>
            {step !== "done" && (
              <span className={skipLink} onClick={finish}>
                Skip setup
              </span>
            )}
            <IconButton
              iconProps={{ iconName: "Help" }}
              title="Help"
              styles={{ root: { height: 28, width: 28 } }}
            />
            <IconButton
              iconProps={{ iconName: "Cancel" }}
              title="Close"
              onClick={() => router.push("/layouts")}
              styles={{ root: { height: 28, width: 28 } }}
            />
          </Stack>
        </div>

        <div className={progressBar}>
          <div className={progressFill(progressPct)} />
        </div>

        <div className={rightBody}>
          <div key={step} className={`${bodyInner} ${AnimationClassNames.fadeIn100}`}>
            {content}
          </div>
        </div>

        <div className={rightFooter}>
          <DefaultButton
            text="Back"
            iconProps={{ iconName: "ChevronLeft" }}
            onClick={goBack}
            disabled={idx === 0}
          />
          <Stack horizontal tokens={{ childrenGap: 8 }} verticalAlign="center">
            {step !== "welcome" && step !== "done" && (
              <span className={skipLink} onClick={goNext}>
                Skip this step
              </span>
            )}
            {step !== "done" ? (
              <PrimaryButton
                text={
                  step === "welcome"
                    ? "Get started"
                    : step === "invite"
                    ? "Review"
                    : "Next"
                }
                iconProps={
                  step === "welcome"
                    ? { iconName: "Sparkle" }
                    : { iconName: "ChevronRight" }
                }
                onClick={goNext}
                disabled={!canNext}
                styles={{
                  root: { minWidth: 132 },
                  icon: { order: step === "welcome" ? 0 : 2, marginLeft: step === "welcome" ? 0 : 6 },
                }}
              />
            ) : (
              <PrimaryButton
                text={finishing ? "" : "Take me to my dashboard"}
                iconProps={finishing ? undefined : { iconName: "Forward" }}
                onClick={finish}
                disabled={finishing}
                onRenderText={
                  finishing
                    ? () => (
                        <Stack horizontal tokens={{ childrenGap: 8 }} verticalAlign="center">
                          <Spinner size={SpinnerSize.small} />
                          <span>Setting up…</span>
                        </Stack>
                      )
                    : undefined
                }
                styles={{ root: { minWidth: 220 } }}
              />
            )}
          </Stack>
        </div>
      </div>
    </div>
  );
}
