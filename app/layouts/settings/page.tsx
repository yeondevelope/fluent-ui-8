"use client";

import { useMemo, useState } from "react";
import {
  Stack,
  Text,
  SearchBox,
  Toggle,
  Dropdown,
  IDropdownOption,
  ChoiceGroup,
  IChoiceGroupOption,
  TextField,
  DefaultButton,
  PrimaryButton,
  IconButton,
  FontIcon,
  Persona,
  PersonaSize,
  Slider,
  mergeStyles,
  AnimationClassNames,
  MotionDurations,
  MotionTimings,
} from "@fluentui/react";
import { AppShell } from "../../_components/app-shell";

/* ─────────────────────────────────────────────────────────────────────────
 * Categories
 * ──────────────────────────────────────────────────────────────────────── */
type CategoryKey =
  | "general"
  | "notifications"
  | "personalization"
  | "connections"
  | "privacy"
  | "about";

const categories: { key: CategoryKey; icon: string; label: string }[] = [
  { key: "general", icon: "Settings", label: "General" },
  { key: "notifications", icon: "Ringer", label: "Notifications" },
  { key: "personalization", icon: "Color", label: "Personalization" },
  { key: "connections", icon: "PlugConnected", label: "Connections" },
  { key: "privacy", icon: "Lock", label: "Privacy & security" },
  { key: "about", icon: "Info", label: "About" },
];

/* ─────────────────────────────────────────────────────────────────────────
 * Styles
 * ──────────────────────────────────────────────────────────────────────── */
const pageHeader = mergeStyles({
  padding: "16px 24px 12px",
  background: "#ffffff",
  borderBottom: "1px solid #edebe9",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 16,
  flexShrink: 0,
});

const pageTitle = mergeStyles({
  fontSize: 22,
  fontWeight: 600,
  color: "#201f1e",
});

const twoPane = mergeStyles({
  display: "flex",
  flex: 1,
  minHeight: 0,
});

const categoryListClass = mergeStyles({
  width: 260,
  flexShrink: 0,
  borderRight: "1px solid #edebe9",
  background: "#ffffff",
  padding: "8px 0",
  overflowY: "auto",
});

const categoryItem = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 12,
  height: 36,
  padding: "0 16px",
  border: "none",
  borderLeft: "2px solid transparent",
  background: "transparent",
  cursor: "pointer",
  width: "100%",
  textAlign: "left",
  color: "#323130",
  fontFamily: "inherit",
  fontSize: 14,
  outline: "none",
  transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}, border-color ${MotionDurations.duration1} ${MotionTimings.standard}, color ${MotionDurations.duration1} ${MotionTimings.standard}`,
  selectors: {
    ":hover": { background: "#f3f2f1" },
    ":focus-visible": { outline: "2px solid #0078d4", outlineOffset: "-2px" },
  },
});

const categoryItemActive = mergeStyles({
  background: "#edebe9",
  borderLeftColor: "#0078d4",
  fontWeight: 600,
});

const contentPane = mergeStyles({
  flex: 1,
  minWidth: 0,
  overflow: "auto",
});

const contentInner = mergeStyles({
  maxWidth: 880,
  padding: "24px 32px 40px",
  display: "flex",
  flexDirection: "column",
  gap: 20,
});

const categoryTitle = mergeStyles({
  fontSize: 22,
  fontWeight: 600,
  color: "#201f1e",
  marginBottom: 2,
});

const categoryDesc = mergeStyles({
  fontSize: 13,
  color: "#605e5c",
});

const sectionCard = mergeStyles({
  background: "#ffffff",
  border: "1px solid #edebe9",
  borderRadius: 4,
  boxShadow:
    "0 1.6px 3.6px rgba(0,0,0,0.07), 0 0.3px 0.9px rgba(0,0,0,0.06)",
  padding: "12px 20px 4px",
});

const sectionTitle = mergeStyles({
  fontSize: 13,
  fontWeight: 600,
  color: "#323130",
  paddingBottom: 8,
});

const settingRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 16,
  padding: "12px 0",
  borderTop: "1px solid #f3f2f1",
  selectors: {
    "&:first-of-type": { borderTop: "none" },
  },
});

const settingMeta = mergeStyles({
  flex: 1,
  minWidth: 0,
  display: "flex",
  flexDirection: "column",
  gap: 2,
});

const settingLabel = mergeStyles({
  fontSize: 14,
  fontWeight: 500,
  color: "#201f1e",
});

const settingDesc = mergeStyles({
  fontSize: 12,
  color: "#605e5c",
});

const settingControl = mergeStyles({
  flexShrink: 0,
  minWidth: 0,
});

const connectionCard = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 16,
  padding: "12px 0",
  borderTop: "1px solid #f3f2f1",
  selectors: {
    "&:first-of-type": { borderTop: "none" },
  },
});

const connectionLogo = (bg: string, color: string) =>
  mergeStyles({
    width: 36,
    height: 36,
    borderRadius: 4,
    background: bg,
    color,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 18,
    flexShrink: 0,
  });

const statusChip = (bg: string, color: string) =>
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
  });

/* ─────────────────────────────────────────────────────────────────────────
 * Reusable pieces
 * ──────────────────────────────────────────────────────────────────────── */
function SettingRow({
  label,
  description,
  control,
}: {
  label: string;
  description?: string;
  control: React.ReactNode;
}) {
  return (
    <div className={settingRow}>
      <div className={settingMeta}>
        <Text className={settingLabel}>{label}</Text>
        {description ? <Text className={settingDesc}>{description}</Text> : null}
      </div>
      <div className={settingControl}>{control}</div>
    </div>
  );
}

function SettingSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className={sectionCard}>
      <Text className={sectionTitle}>{title}</Text>
      {children}
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
 * Panels
 * ──────────────────────────────────────────────────────────────────────── */
const timezoneOptions: IDropdownOption[] = [
  { key: "pt", text: "(UTC−08:00) Pacific Time (US & Canada)" },
  { key: "mt", text: "(UTC−07:00) Mountain Time (US & Canada)" },
  { key: "ct", text: "(UTC−06:00) Central Time (US & Canada)" },
  { key: "et", text: "(UTC−05:00) Eastern Time (US & Canada)" },
  { key: "utc", text: "(UTC+00:00) Coordinated Universal Time" },
];
const languageOptions: IDropdownOption[] = [
  { key: "en-us", text: "English (United States)" },
  { key: "en-gb", text: "English (United Kingdom)" },
  { key: "es", text: "Español" },
  { key: "fr", text: "Français" },
  { key: "de", text: "Deutsch" },
];
const weekStartOptions: IDropdownOption[] = [
  { key: "sun", text: "Sunday" },
  { key: "mon", text: "Monday" },
];
const dateFormatOptions: IChoiceGroupOption[] = [
  { key: "mdy", text: "5/14/2026" },
  { key: "dmy", text: "14/5/2026" },
  { key: "iso", text: "2026-05-14" },
];

function GeneralPanel() {
  const [org, setOrg] = useState("Contoso Field Services");
  const [tz, setTz] = useState<string | number>("pt");
  const [lang, setLang] = useState<string | number>("en-us");
  const [week, setWeek] = useState<string | number>("mon");
  const [date, setDate] = useState("mdy");

  return (
    <>
      <Stack tokens={{ childrenGap: 4 }}>
        <Text className={categoryTitle}>General</Text>
        <Text className={categoryDesc}>
          Organization, region, and time settings used across Field Service.
        </Text>
      </Stack>

      <SettingSection title="Organization">
        <SettingRow
          label="Organization name"
          description="Shown in invoices, customer-facing forms, and email signatures."
          control={
            <TextField
              value={org}
              onChange={(_, v) => setOrg(v ?? "")}
              styles={{ root: { width: 280 } }}
            />
          }
        />
        <SettingRow
          label="Default time zone"
          description="Used when scheduling work orders and rendering activity timestamps."
          control={
            <Dropdown
              options={timezoneOptions}
              selectedKey={tz}
              onChange={(_, o) => o && setTz(o.key)}
              styles={{ root: { width: 320 } }}
            />
          }
        />
        <SettingRow
          label="Week starts on"
          control={
            <Dropdown
              options={weekStartOptions}
              selectedKey={week}
              onChange={(_, o) => o && setWeek(o.key)}
              styles={{ root: { width: 160 } }}
            />
          }
        />
      </SettingSection>

      <SettingSection title="Region & format">
        <SettingRow
          label="Language"
          control={
            <Dropdown
              options={languageOptions}
              selectedKey={lang}
              onChange={(_, o) => o && setLang(o.key)}
              styles={{ root: { width: 260 } }}
            />
          }
        />
        <SettingRow
          label="Date format"
          description="How dates are displayed in lists and forms."
          control={
            <ChoiceGroup
              options={dateFormatOptions}
              selectedKey={date}
              onChange={(_, o) => o && setDate(o.key)}
              styles={{ flexContainer: { display: "flex", gap: 16 } }}
            />
          }
        />
      </SettingSection>
    </>
  );
}

const digestOptions: IDropdownOption[] = [
  { key: "off", text: "Off" },
  { key: "daily", text: "Daily at 8:00 AM" },
  { key: "weekly", text: "Weekly on Monday at 8:00 AM" },
];

function NotificationsPanel() {
  const [emailAssigned, setEmailAssigned] = useState(true);
  const [emailSla, setEmailSla] = useState(true);
  const [emailSchedule, setEmailSchedule] = useState(false);
  const [emailMention, setEmailMention] = useState(true);

  const [pushAssigned, setPushAssigned] = useState(true);
  const [pushSla, setPushSla] = useState(true);
  const [pushSchedule, setPushSchedule] = useState(true);

  const [digest, setDigest] = useState<string | number>("daily");
  const [quietStart, setQuietStart] = useState("22:00");
  const [quietEnd, setQuietEnd] = useState("07:00");

  return (
    <>
      <Stack tokens={{ childrenGap: 4 }}>
        <Text className={categoryTitle}>Notifications</Text>
        <Text className={categoryDesc}>
          Choose how Field Service notifies you about work orders and account
          activity.
        </Text>
      </Stack>

      <SettingSection title="Email">
        <SettingRow
          label="New work order assigned to me"
          description="Sent when a dispatcher assigns a work order to your queue."
          control={
            <Toggle
              checked={emailAssigned}
              onChange={(_, v) => setEmailAssigned(!!v)}
              onText="On"
              offText="Off"
            />
          }
        />
        <SettingRow
          label="SLA at risk"
          description="Alert when a work order's SLA timer falls below 15 minutes."
          control={
            <Toggle
              checked={emailSla}
              onChange={(_, v) => setEmailSla(!!v)}
              onText="On"
              offText="Off"
            />
          }
        />
        <SettingRow
          label="Schedule changes"
          description="When a dispatcher reschedules or reassigns one of your work orders."
          control={
            <Toggle
              checked={emailSchedule}
              onChange={(_, v) => setEmailSchedule(!!v)}
              onText="On"
              offText="Off"
            />
          }
        />
        <SettingRow
          label="@mentions in activity"
          description="When a teammate @mentions you on a work order's activity feed."
          control={
            <Toggle
              checked={emailMention}
              onChange={(_, v) => setEmailMention(!!v)}
              onText="On"
              offText="Off"
            />
          }
        />
      </SettingSection>

      <SettingSection title="Push">
        <SettingRow
          label="New work order assigned"
          control={
            <Toggle
              checked={pushAssigned}
              onChange={(_, v) => setPushAssigned(!!v)}
              onText="On"
              offText="Off"
            />
          }
        />
        <SettingRow
          label="SLA at risk"
          control={
            <Toggle
              checked={pushSla}
              onChange={(_, v) => setPushSla(!!v)}
              onText="On"
              offText="Off"
            />
          }
        />
        <SettingRow
          label="Schedule changes"
          control={
            <Toggle
              checked={pushSchedule}
              onChange={(_, v) => setPushSchedule(!!v)}
              onText="On"
              offText="Off"
            />
          }
        />
      </SettingSection>

      <SettingSection title="Digest & quiet hours">
        <SettingRow
          label="Email digest"
          description="A rolled-up email of activity since the last digest."
          control={
            <Dropdown
              options={digestOptions}
              selectedKey={digest}
              onChange={(_, o) => o && setDigest(o.key)}
              styles={{ root: { width: 260 } }}
            />
          }
        />
        <SettingRow
          label="Quiet hours"
          description="Push notifications are suppressed during this window."
          control={
            <Stack horizontal tokens={{ childrenGap: 8 }} verticalAlign="center">
              <TextField
                value={quietStart}
                onChange={(_, v) => setQuietStart(v ?? "")}
                styles={{ root: { width: 96 } }}
              />
              <Text styles={{ root: { fontSize: 13, color: "#605e5c" } }}>to</Text>
              <TextField
                value={quietEnd}
                onChange={(_, v) => setQuietEnd(v ?? "")}
                styles={{ root: { width: 96 } }}
              />
            </Stack>
          }
        />
      </SettingSection>
    </>
  );
}

const themeOptions: IChoiceGroupOption[] = [
  { key: "light", text: "Light", iconProps: { iconName: "Sunny" } },
  { key: "dark", text: "Dark", iconProps: { iconName: "ClearNight" } },
  { key: "system", text: "Match system", iconProps: { iconName: "System" } },
];

const densityOptions: IChoiceGroupOption[] = [
  { key: "comfortable", text: "Comfortable" },
  { key: "compact", text: "Compact" },
];

const defaultLandingOptions: IDropdownOption[] = [
  { key: "dashboard", text: "Work order summary dashboard" },
  { key: "schedule", text: "Schedule board" },
  { key: "queue", text: "My work order queue" },
];

function PersonalizationPanel() {
  const [theme, setTheme] = useState("light");
  const [density, setDensity] = useState("comfortable");
  const [landing, setLanding] = useState<string | number>("dashboard");
  const [showTips, setShowTips] = useState(true);
  const [fontSize, setFontSize] = useState(14);

  return (
    <>
      <Stack tokens={{ childrenGap: 4 }}>
        <Text className={categoryTitle}>Personalization</Text>
        <Text className={categoryDesc}>
          Tailor the Field Service interface to your preferences.
        </Text>
      </Stack>

      <SettingSection title="Appearance">
        <SettingRow
          label="Theme"
          control={
            <ChoiceGroup
              options={themeOptions}
              selectedKey={theme}
              onChange={(_, o) => o && setTheme(o.key)}
              styles={{ flexContainer: { display: "flex", gap: 12 } }}
            />
          }
        />
        <SettingRow
          label="Density"
          description="Compact reduces vertical spacing in lists and forms."
          control={
            <ChoiceGroup
              options={densityOptions}
              selectedKey={density}
              onChange={(_, o) => o && setDensity(o.key)}
              styles={{ flexContainer: { display: "flex", gap: 16 } }}
            />
          }
        />
        <SettingRow
          label="Base font size"
          description={`Currently ${fontSize}px — applies app-wide.`}
          control={
            <Slider
              min={12}
              max={18}
              step={1}
              value={fontSize}
              showValue={false}
              onChange={(v) => setFontSize(v)}
              styles={{ root: { width: 200 } }}
            />
          }
        />
      </SettingSection>

      <SettingSection title="Defaults">
        <SettingRow
          label="Landing page"
          description="The page that opens when you sign in."
          control={
            <Dropdown
              options={defaultLandingOptions}
              selectedKey={landing}
              onChange={(_, o) => o && setLanding(o.key)}
              styles={{ root: { width: 280 } }}
            />
          }
        />
        <SettingRow
          label="Show tips & inline help"
          control={
            <Toggle
              checked={showTips}
              onChange={(_, v) => setShowTips(!!v)}
              onText="On"
              offText="Off"
            />
          }
        />
      </SettingSection>
    </>
  );
}

type Connection = {
  key: string;
  label: string;
  desc: string;
  icon: string;
  bg: string;
  color: string;
  connected: boolean;
  account?: string;
};

const initialConnections: Connection[] = [
  { key: "outlook", label: "Outlook Calendar", desc: "Sync scheduled work orders to your Outlook calendar.", icon: "OutlookLogo", bg: "#dbe6f4", color: "#0078d4", connected: true, account: "ann.lindqvist@contoso.com" },
  { key: "teams", label: "Microsoft Teams", desc: "Open work order chats and customer call links in Teams.", icon: "TeamsLogo", bg: "#e1dfee", color: "#5059c9", connected: true, account: "Contoso · Service team" },
  { key: "powerbi", label: "Power BI", desc: "Embed Power BI tiles on your Field Service dashboard.", icon: "PowerBILogo", bg: "#fff4ce", color: "#e8a000", connected: false },
  { key: "sharepoint", label: "SharePoint", desc: "Attach documents from your team's SharePoint library.", icon: "SharePointLogo", bg: "#d6efe3", color: "#117865", connected: false },
];

function ConnectionsPanel() {
  const [conns, setConns] = useState(initialConnections);
  return (
    <>
      <Stack tokens={{ childrenGap: 4 }}>
        <Text className={categoryTitle}>Connections</Text>
        <Text className={categoryDesc}>
          Manage the apps and services connected to your Field Service account.
        </Text>
      </Stack>

      <SettingSection title="Microsoft apps">
        {conns.map((c) => (
          <div key={c.key} className={connectionCard}>
            <span className={connectionLogo(c.bg, c.color)}>
              <FontIcon iconName={c.icon} />
            </span>
            <Stack tokens={{ childrenGap: 2 }} grow styles={{ root: { minWidth: 0 } }}>
              <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 8 }}>
                <Text className={settingLabel}>{c.label}</Text>
                {c.connected ? (
                  <span className={statusChip("#dff6dd", "#0b6a0b")}>
                    <FontIcon iconName="CheckMark" style={{ fontSize: 10 }} />
                    Connected
                  </span>
                ) : (
                  <span className={statusChip("#f3f2f1", "#605e5c")}>Not connected</span>
                )}
              </Stack>
              <Text className={settingDesc}>
                {c.connected && c.account ? `Connected as ${c.account}` : c.desc}
              </Text>
            </Stack>
            <DefaultButton
              text={c.connected ? "Disconnect" : "Connect"}
              onClick={() =>
                setConns((prev) =>
                  prev.map((x) =>
                    x.key === c.key
                      ? { ...x, connected: !x.connected, account: x.connected ? undefined : x.account }
                      : x,
                  ),
                )
              }
            />
          </div>
        ))}
      </SettingSection>
    </>
  );
}

const sessionOptions: IDropdownOption[] = [
  { key: 30, text: "30 minutes" },
  { key: 60, text: "1 hour" },
  { key: 240, text: "4 hours" },
  { key: 480, text: "8 hours" },
  { key: -1, text: "Never (until I sign out)" },
];

function PrivacyPanel() {
  const [mfa, setMfa] = useState(true);
  const [bio, setBio] = useState(false);
  const [session, setSession] = useState<string | number>(240);
  const [usage, setUsage] = useState(true);
  return (
    <>
      <Stack tokens={{ childrenGap: 4 }}>
        <Text className={categoryTitle}>Privacy & security</Text>
        <Text className={categoryDesc}>
          Control how your account is protected and what data Field Service
          collects.
        </Text>
      </Stack>

      <SettingSection title="Sign-in">
        <SettingRow
          label="Two-factor authentication"
          description="Require a second factor when signing in from a new device."
          control={
            <Toggle
              checked={mfa}
              onChange={(_, v) => setMfa(!!v)}
              onText="On"
              offText="Off"
            />
          }
        />
        <SettingRow
          label="Biometric sign-in"
          description="Use Windows Hello or Face ID where available."
          control={
            <Toggle
              checked={bio}
              onChange={(_, v) => setBio(!!v)}
              onText="On"
              offText="Off"
            />
          }
        />
        <SettingRow
          label="Session length"
          description="How long you stay signed in before being prompted again."
          control={
            <Dropdown
              options={sessionOptions}
              selectedKey={session}
              onChange={(_, o) => o && setSession(o.key as number)}
              styles={{ root: { width: 240 } }}
            />
          }
        />
        <SettingRow
          label="Sign me out on all devices"
          description="Ends every active session except this one."
          control={<DefaultButton text="Sign out everywhere" iconProps={{ iconName: "SignOut" }} />}
        />
      </SettingSection>

      <SettingSection title="Data">
        <SettingRow
          label="Share usage data with Microsoft"
          description="Helps Microsoft improve Field Service. No personal data is shared."
          control={
            <Toggle
              checked={usage}
              onChange={(_, v) => setUsage(!!v)}
              onText="On"
              offText="Off"
            />
          }
        />
        <SettingRow
          label="Download your data"
          description="Export a copy of work orders, accounts, and activity you own."
          control={<DefaultButton text="Request export" iconProps={{ iconName: "Download" }} />}
        />
        <SettingRow
          label="Delete your account"
          description="Permanently removes your Field Service profile."
          control={<DefaultButton text="Delete account" iconProps={{ iconName: "Delete" }} />}
        />
      </SettingSection>
    </>
  );
}

function AboutPanel() {
  return (
    <>
      <Stack tokens={{ childrenGap: 4 }}>
        <Text className={categoryTitle}>About</Text>
        <Text className={categoryDesc}>Build and support information.</Text>
      </Stack>

      <SettingSection title="Field Service">
        <SettingRow label="Version" control={<Text className={settingDesc}>10.42.1206.0</Text>} />
        <SettingRow label="Environment" control={<Text className={settingDesc}>Production · West US 2</Text>} />
        <SettingRow label="Tenant" control={<Text className={settingDesc}>contoso.onmicrosoft.com</Text>} />
        <SettingRow
          label="Release notes"
          description="See what's new in the latest update."
          control={<DefaultButton text="View release notes" iconProps={{ iconName: "OpenInNewTab" }} />}
        />
      </SettingSection>

      <SettingSection title="Help & policies">
        <SettingRow
          label="Get support"
          description="Open a ticket with the Field Service support team."
          control={<PrimaryButton text="Contact support" iconProps={{ iconName: "Headset" }} />}
        />
        <SettingRow
          label="Privacy statement"
          control={<DefaultButton text="Open" iconProps={{ iconName: "OpenInNewTab" }} />}
        />
        <SettingRow
          label="Terms of service"
          control={<DefaultButton text="Open" iconProps={{ iconName: "OpenInNewTab" }} />}
        />
      </SettingSection>
    </>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
 * Page
 * ──────────────────────────────────────────────────────────────────────── */
export default function SettingsPage() {
  const [active, setActive] = useState<CategoryKey>("notifications");
  const [search, setSearch] = useState("");

  const filteredCategories = useMemo(() => {
    if (!search.trim()) return categories;
    const q = search.toLowerCase();
    return categories.filter((c) => c.label.toLowerCase().includes(q));
  }, [search]);

  const panel = (() => {
    switch (active) {
      case "general": return <GeneralPanel />;
      case "notifications": return <NotificationsPanel />;
      case "personalization": return <PersonalizationPanel />;
      case "connections": return <ConnectionsPanel />;
      case "privacy": return <PrivacyPanel />;
      case "about": return <AboutPanel />;
    }
  })();

  return (
    <AppShell appName="Dynamics 365" section="Field Service" activeNavKey="settings">
      <div className={pageHeader}>
        <Text className={pageTitle}>Settings</Text>
        <SearchBox
          placeholder="Search settings"
          value={search}
          onChange={(_, v) => setSearch(v ?? "")}
          styles={{ root: { width: 280 } }}
        />
      </div>

      <div className={twoPane}>
        <aside className={categoryListClass} aria-label="Settings categories">
          {filteredCategories.map((c) => {
            const isActive = c.key === active;
            return (
              <button
                key={c.key}
                type="button"
                className={`${categoryItem}${isActive ? ` ${categoryItemActive}` : ""}`}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setActive(c.key)}
              >
                <FontIcon
                  iconName={c.icon}
                  style={{ fontSize: 16, color: isActive ? "#0078d4" : "#605e5c", width: 16 }}
                />
                <span>{c.label}</span>
              </button>
            );
          })}
          {filteredCategories.length === 0 ? (
            <div style={{ padding: "12px 16px", color: "#a19f9d", fontSize: 12 }}>
              No matching settings
            </div>
          ) : null}
        </aside>

        {/* Outer pane fills full available width and owns the scroll.
            Inner wrapper caps content at a readable 880px (left-aligned).
            Content swap in place when category changes = fadeIn (per Fluent
            motion rule); re-keyed on `active` so it re-fires on each switch. */}
        <div key={active} className={contentPane}>
          <div className={`${contentInner} ${AnimationClassNames.fadeIn100}`}>
            {panel}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
