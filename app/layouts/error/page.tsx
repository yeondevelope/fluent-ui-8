"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Stack,
  Text,
  PrimaryButton,
  DefaultButton,
  IconButton,
  FontIcon,
  Breadcrumb,
  IBreadcrumbItem,
  Persona,
  PersonaSize,
  PersonaPresence,
  Spinner,
  SpinnerSize,
  MessageBar,
  MessageBarType,
  AnimationClassNames,
  MotionDurations,
  MotionTimings,
  mergeStyles,
} from "@fluentui/react";
import { AppShell } from "../../_components/app-shell";

type Variant = "500" | "404" | "403" | "network";

type VariantConfig = {
  badge: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  iconBg: string;
  tips: { icon: string; text: string }[];
  primary: { label: string; icon: string };
  canRetry: boolean;
};

const variants: Record<Variant, VariantConfig> = {
  "500": {
    badge: "Server error · 500",
    title: "Something went wrong",
    description:
      "An unexpected error occurred while processing your request. Our engineers have been notified. You can try again, or come back in a few minutes.",
    icon: "ErrorBadge",
    color: "#d13438",
    iconBg: "#fde7e9",
    tips: [
      { icon: "Refresh", text: "Retry the action — the issue may be transient." },
      { icon: "History", text: "Check whether you have unsaved work in a draft before reloading." },
      { icon: "Health", text: "Visit the service health page to see if there's a known incident." },
      { icon: "Mail", text: "If the error persists, send the correlation ID below to support." },
    ],
    primary: { label: "Try again", icon: "Refresh" },
    canRetry: true,
  },
  "404": {
    badge: "Not found · 404",
    title: "We can't find that page",
    description:
      "The page you were looking for doesn't exist, or you no longer have access to it. It may have been moved, renamed, or deleted by another user.",
    icon: "PageRemove",
    color: "#ca5010",
    iconBg: "#fff4e6",
    tips: [
      { icon: "Search", text: "Search for the record — it may have been renamed." },
      { icon: "Recent", text: "Check your recent items in case the page was bookmarked under an older URL." },
      { icon: "Home", text: "Return to the dashboard and navigate from there." },
      { icon: "Permissions", text: "Ask the record owner if access was revoked." },
    ],
    primary: { label: "Back to home", icon: "Home" },
    canRetry: false,
  },
  "403": {
    badge: "Access denied · 403",
    title: "You don't have permission to view this",
    description:
      "Your security role doesn't include access to this work order. If you think this is a mistake, request access from the record owner or your system administrator.",
    icon: "BlockedSiteSolid12",
    color: "#0078d4",
    iconBg: "#deecf9",
    tips: [
      { icon: "Permissions", text: "Confirm your security role includes the \"Work order — read\" privilege." },
      { icon: "Group", text: "Check your team assignment — record sharing is scoped per team." },
      { icon: "Mail", text: "Send an access request to the record owner with a one-line reason." },
      { icon: "ContactCard", text: "Your administrator can grant a temporary elevated role." },
    ],
    primary: { label: "Request access", icon: "Mail" },
    canRetry: false,
  },
  network: {
    badge: "Offline",
    title: "You're offline",
    description:
      "We can't reach the Dynamics 365 service. Check your internet connection. Any changes you make while offline will be queued and synced when the connection is restored.",
    icon: "PlugDisconnected",
    color: "#5c2d91",
    iconBg: "#efeaf5",
    tips: [
      { icon: "Globe", text: "Check that your network connection is active." },
      { icon: "Shield", text: "If you're on a VPN, try disconnecting and reconnecting." },
      { icon: "CloudUpload", text: "Drafts created offline will sync automatically." },
      { icon: "Settings", text: "Open the diagnostics pane to test connectivity." },
    ],
    primary: { label: "Reconnect", icon: "PlugConnected" },
    canRetry: true,
  },
};

const pageWrap = mergeStyles({
  flex: 1,
  minHeight: 0,
  overflow: "auto",
  background: "#faf9f8",
});

const headerStrip = mergeStyles({
  padding: "16px 32px 0",
  background: "#ffffff",
  borderBottom: "1px solid #edebe9",
});

const variantRow = mergeStyles({
  display: "flex",
  gap: 8,
  padding: "12px 32px 14px",
  borderBottom: "1px solid #edebe9",
  background: "#ffffff",
  alignItems: "center",
  flexWrap: "wrap",
  fontSize: 13,
  color: "#605e5c",
});

const chip = (active: boolean, accent: string) =>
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

const body = mergeStyles({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) 340px",
  gap: 20,
  padding: 24,
  maxWidth: 1240,
  margin: "0 auto",
  alignItems: "start",
  selectors: {
    "@media (max-width: 980px)": {
      gridTemplateColumns: "minmax(0, 1fr)",
    },
  },
});

const heroCard = mergeStyles({
  background: "#ffffff",
  border: "1px solid #edebe9",
  borderRadius: 4,
  padding: "40px 40px 32px",
  boxShadow: "0 1.6px 3.6px rgba(0,0,0,0.07), 0 0.3px 0.9px rgba(0,0,0,0.06)",
});

const tile = (bg: string, fg: string) =>
  mergeStyles({
    width: 88,
    height: 88,
    borderRadius: 8,
    background: bg,
    color: fg,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 40,
    marginBottom: 18,
  });

const heroBadge = (color: string) =>
  mergeStyles({
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    padding: "3px 10px",
    background: `${color}1A`,
    color: color,
    borderRadius: 999,
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: "0.4px",
    textTransform: "uppercase",
  });

const heroTitle = mergeStyles({
  fontSize: 28,
  fontWeight: 600,
  color: "#201f1e",
  margin: "10px 0 8px",
  lineHeight: "32px",
});

const heroDesc = mergeStyles({
  fontSize: 14,
  color: "#605e5c",
  lineHeight: "20px",
  maxWidth: 560,
});

const metaRow = mergeStyles({
  display: "flex",
  flexWrap: "wrap",
  gap: 8,
  marginTop: 18,
});

const metaPill = mergeStyles({
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  padding: "4px 10px",
  background: "#f3f2f1",
  border: "1px solid #edebe9",
  borderRadius: 4,
  fontSize: 12,
  color: "#323130",
  fontFamily:
    "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace",
});

const actionRow = mergeStyles({
  display: "flex",
  gap: 8,
  marginTop: 24,
  flexWrap: "wrap",
});

const card = mergeStyles({
  background: "#ffffff",
  border: "1px solid #edebe9",
  borderRadius: 4,
  padding: 20,
  boxShadow: "0 1.6px 3.6px rgba(0,0,0,0.07), 0 0.3px 0.9px rgba(0,0,0,0.06)",
});

const cardTitle = mergeStyles({
  fontSize: 14,
  fontWeight: 600,
  color: "#201f1e",
  marginBottom: 10,
  display: "flex",
  alignItems: "center",
  gap: 8,
});

const tipsList = mergeStyles({
  display: "flex",
  flexDirection: "column",
  gap: 12,
});

const tipRow = mergeStyles({
  display: "flex",
  gap: 12,
  fontSize: 13,
  color: "#323130",
  lineHeight: "18px",
  alignItems: "flex-start",
});

const tipIcon = mergeStyles({
  width: 28,
  height: 28,
  borderRadius: 4,
  background: "#f3f2f1",
  color: "#605e5c",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 14,
  flexShrink: 0,
});

const detailsToggle = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 6,
  marginTop: 20,
  padding: "6px 0",
  fontSize: 13,
  color: "#0078d4",
  cursor: "pointer",
  fontWeight: 600,
  userSelect: "none",
  selectors: {
    ":hover": { textDecoration: "underline" },
  },
});

const detailsBody = mergeStyles({
  marginTop: 10,
  background: "#1f1f1f",
  color: "#cfd6dc",
  borderRadius: 4,
  padding: 16,
  fontSize: 12,
  fontFamily:
    "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace",
  lineHeight: "18px",
  maxHeight: 220,
  overflow: "auto",
  whiteSpace: "pre",
  border: "1px solid #1b1b1b",
});

const sidebarSection = mergeStyles({
  display: "flex",
  flexDirection: "column",
  gap: 16,
});

const statusRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 10,
  padding: "10px 12px",
  background: "#f3f9f3",
  border: "1px solid #c4e7b5",
  borderRadius: 4,
  fontSize: 13,
  color: "#0b6a0b",
});

const statusDot = (color: string) =>
  mergeStyles({
    width: 8,
    height: 8,
    borderRadius: "50%",
    background: color,
    flexShrink: 0,
  });

const incidentRow = mergeStyles({
  display: "flex",
  alignItems: "flex-start",
  gap: 10,
  padding: "10px 0",
  borderBottom: "1px solid #f3f2f1",
  fontSize: 13,
  color: "#323130",
  selectors: {
    "&:last-of-type": { borderBottom: "none" },
  },
});

const quickLink = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 10,
  padding: "8px 10px",
  borderRadius: 4,
  fontSize: 13,
  color: "#201f1e",
  cursor: "pointer",
  transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}`,
  selectors: {
    ":hover": { background: "#f3f2f1" },
  },
});

const recentItem = mergeStyles({
  display: "flex",
  alignItems: "flex-start",
  gap: 10,
  padding: "8px 0",
  borderBottom: "1px solid #f3f2f1",
  selectors: {
    "&:last-of-type": { borderBottom: "none" },
  },
});

const recentBadge = (color: string) =>
  mergeStyles({
    fontSize: 10,
    fontWeight: 700,
    color: color,
    background: `${color}1A`,
    borderRadius: 2,
    padding: "1px 5px",
    letterSpacing: "0.4px",
  });

function randomCorrelationId(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h << 5) - h + seed.charCodeAt(i);
    h |= 0;
  }
  const hex = (n: number, len: number) =>
    Math.abs(n).toString(16).padStart(len, "0").slice(0, len);
  return `${hex(h, 8)}-${hex(h >> 4, 4)}-${hex(h >> 8, 4)}-${hex(h >> 12, 4)}-${hex(h >> 16, 12)}`;
}

function stackForVariant(v: Variant, correlationId: string) {
  if (v === "500") {
    return `System.NullReferenceException: Object reference not set to an instance of an object.
   at Dyn365.WorkOrder.Services.WorkOrderRouter.ResolveResource(Guid workOrderId)
   at Dyn365.WorkOrder.Api.WorkOrderController.GetSummary(Guid id)
   at lambda_method(Closure, Object, Object[])
   at Microsoft.AspNetCore.Mvc.Infrastructure.ActionMethodExecutor.SyncActionResultExecutor.Execute()
   at Microsoft.AspNetCore.Mvc.Infrastructure.ControllerActionInvoker.<InvokeNextActionFilterAsync>g__Awaited|10_0()

Correlation ID:    ${correlationId}
Request ID:        00-${correlationId.replace(/-/g, "").slice(0, 32)}-${correlationId.slice(0, 16)}-01
Region:            eastus
Build:             10.0.2026.5.124
Endpoint:          POST /api/data/v9.2/workorders(0a1b...)/summary`;
  }
  if (v === "404") {
    return `404 Not Found
GET /api/data/v9.2/workorders(0a1b2c3d-4e5f-6789-abcd-ef0123456789)
→ Entity instance does not exist or has been deleted

Correlation ID:    ${correlationId}
Tenant:            contoso.crm.dynamics.com
Build:             10.0.2026.5.124`;
  }
  if (v === "403") {
    return `403 Forbidden
GET /api/data/v9.2/workorders(0a1b2c3d-4e5f-6789-abcd-ef0123456789)
→ Principal user 'emmanuel@tools.yeon.dev' does not have prvRead privilege on entity 'msdyn_workorder'.

Required role:     Field Service - Resource
Granted roles:     ["System Customizer", "Salesperson"]
Correlation ID:    ${correlationId}`;
  }
  return `ECONNRESET
Failed to reach https://contoso.crm.dynamics.com/api/data/v9.2/

Last successful sync: 14:08:42 (3 min ago)
Pending offline writes: 2
Outbox queue:          /local/outbox/contoso.crm
Diagnostics:           navigator.onLine === false`;
}

export default function ErrorLayoutPage() {
  const router = useRouter();
  const [variant, setVariant] = useState<Variant>("500");
  const [showDetails, setShowDetails] = useState(false);
  const [retrying, setRetrying] = useState(false);

  const v = variants[variant];

  const correlationId = useMemo(
    () => randomCorrelationId(`fluent-error-${variant}`),
    [variant],
  );

  const timestamp = "2026-05-14 14:11:32 UTC";
  const requestPath =
    variant === "500"
      ? "POST /api/data/v9.2/workorders/summary"
      : variant === "404"
      ? "GET /workorders/0a1b...6789"
      : variant === "403"
      ? "GET /workorders/0a1b...6789"
      : "—";

  const breadcrumb: IBreadcrumbItem[] = [
    { text: "Home", key: "home" },
    { text: "Work orders", key: "wo" },
    { text: "Error", key: "err", isCurrentItem: true },
  ];

  const onPrimary = () => {
    if (v.canRetry) {
      setRetrying(true);
      setTimeout(() => setRetrying(false), 1100);
      return;
    }
    if (variant === "404") router.push("/layouts");
  };

  const variantsList: { key: Variant; label: string; accent: string }[] = [
    { key: "500", label: "Server error (500)", accent: "#d13438" },
    { key: "404", label: "Not found (404)", accent: "#ca5010" },
    { key: "403", label: "Access denied (403)", accent: "#0078d4" },
    { key: "network", label: "Offline", accent: "#5c2d91" },
  ];

  return (
    <AppShell appName="Dynamics 365" section="Field Service" activeNavKey="work-orders">
      <div className={pageWrap}>
        <div className={headerStrip}>
          <Breadcrumb
            items={breadcrumb}
            styles={{
              root: { margin: 0 },
              listItem: { fontSize: 13 },
            }}
          />
          <Text
            variant="xxLarge"
            styles={{ root: { fontWeight: 600, color: "#201f1e", display: "block", paddingBottom: 12, paddingTop: 4 } }}
          >
            Error
          </Text>
        </div>

        <div className={variantRow}>
          <Text styles={{ root: { fontSize: 12, color: "#605e5c", marginRight: 4 } }}>
            Preview as:
          </Text>
          {variantsList.map((vv) => (
            <button
              key={vv.key}
              className={chip(variant === vv.key, vv.accent)}
              onClick={() => {
                setVariant(vv.key);
                setShowDetails(false);
              }}
              type="button"
            >
              <span className={statusDot(vv.accent)} />
              {vv.label}
            </button>
          ))}
        </div>

        {variant === "500" && (
          <div style={{ padding: "16px 32px 0", maxWidth: 1240, margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
            <MessageBar
              messageBarType={MessageBarType.warning}
              styles={{ root: { borderRadius: 4 } }}
            >
              <strong>Service health:</strong> We&apos;re investigating an issue affecting some
              Field Service users in the East US region. <span style={{ textDecoration: "underline", cursor: "pointer" }}>View incident</span>
            </MessageBar>
          </div>
        )}

        <div key={variant} className={`${body} ${AnimationClassNames.fadeIn100}`}>
          {/* Primary error card */}
          <div className={heroCard}>
            <div className={tile(v.iconBg, v.color)}>
              <FontIcon iconName={v.icon} />
            </div>
            <span className={heroBadge(v.color)}>{v.badge}</span>
            <div className={heroTitle}>{v.title}</div>
            <div className={heroDesc}>{v.description}</div>

            <div className={metaRow}>
              <span className={metaPill}>
                <FontIcon iconName="Tag" style={{ fontSize: 11, color: "#605e5c" }} />
                ID&nbsp;{correlationId}
                <FontIcon
                  iconName="Copy"
                  style={{ fontSize: 12, color: "#605e5c", cursor: "pointer", marginLeft: 4 }}
                />
              </span>
              <span className={metaPill}>
                <FontIcon iconName="DateTime" style={{ fontSize: 11, color: "#605e5c" }} />
                {timestamp}
              </span>
              <span className={metaPill}>
                <FontIcon iconName="World" style={{ fontSize: 11, color: "#605e5c" }} />
                {requestPath}
              </span>
            </div>

            <div className={actionRow}>
              <PrimaryButton
                iconProps={retrying ? undefined : { iconName: v.primary.icon }}
                text={retrying ? "" : v.primary.label}
                onRenderText={
                  retrying
                    ? () => (
                        <Stack horizontal tokens={{ childrenGap: 8 }} verticalAlign="center">
                          <Spinner size={SpinnerSize.small} />
                          <span>Retrying…</span>
                        </Stack>
                      )
                    : undefined
                }
                disabled={retrying}
                onClick={onPrimary}
                styles={{ root: { minWidth: 132 } }}
              />
              <DefaultButton
                iconProps={{ iconName: "Home" }}
                text="Go to home"
                onClick={() => router.push("/layouts")}
              />
              <DefaultButton iconProps={{ iconName: "Mail" }} text="Contact support" />
              {variant === "500" && (
                <DefaultButton
                  iconProps={{ iconName: "Health" }}
                  text="Service health"
                  href="#"
                />
              )}
            </div>

            <div
              className={detailsToggle}
              onClick={() => setShowDetails((s) => !s)}
              role="button"
              tabIndex={0}
            >
              <FontIcon
                iconName="ChevronRight"
                style={{
                  fontSize: 10,
                  transform: showDetails ? "rotate(90deg)" : "none",
                  transition: `transform ${MotionDurations.duration1} ${MotionTimings.standard}`,
                }}
              />
              {showDetails ? "Hide technical details" : "Show technical details"}
            </div>
            {showDetails && (
              <div
                className={`${detailsBody} ${AnimationClassNames.slideUpIn10}`}
              >
                {stackForVariant(variant, correlationId)}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className={sidebarSection}>
            <div className={card}>
              <div className={cardTitle}>
                <FontIcon iconName="Lightbulb" style={{ color: "#ffb900" }} />
                What you can try
              </div>
              <div className={tipsList}>
                {v.tips.map((t, i) => (
                  <div key={i} className={tipRow}>
                    <div className={tipIcon}>
                      <FontIcon iconName={t.icon} />
                    </div>
                    <div>{t.text}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className={card}>
              <div className={cardTitle}>
                <FontIcon iconName="Health" style={{ color: "#107c10" }} />
                Service status
              </div>
              {variant === "500" ? (
                <Stack tokens={{ childrenGap: 8 }}>
                  <div
                    className={mergeStyles({
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "10px 12px",
                      background: "#fff4ce",
                      border: "1px solid #ffe5a1",
                      borderRadius: 4,
                      fontSize: 13,
                      color: "#7a5500",
                    })}
                  >
                    <span className={statusDot("#ca5010")} />
                    <div>
                      <div style={{ fontWeight: 600 }}>Degraded performance</div>
                      <div style={{ fontSize: 12, color: "#7a5500" }}>
                        Field Service · East US · started 14:02
                      </div>
                    </div>
                  </div>
                  <div className={incidentRow}>
                    <FontIcon iconName="StatusCircleCheckmark" style={{ color: "#0b6a0b", fontSize: 14, marginTop: 2 }} />
                    <div style={{ flex: 1 }}>
                      <div>Authentication</div>
                      <div style={{ fontSize: 12, color: "#605e5c" }}>Healthy</div>
                    </div>
                  </div>
                  <div className={incidentRow}>
                    <FontIcon iconName="StatusCircleCheckmark" style={{ color: "#0b6a0b", fontSize: 14, marginTop: 2 }} />
                    <div style={{ flex: 1 }}>
                      <div>Dataverse</div>
                      <div style={{ fontSize: 12, color: "#605e5c" }}>Healthy</div>
                    </div>
                  </div>
                </Stack>
              ) : (
                <div className={statusRow}>
                  <span className={statusDot("#0b6a0b")} />
                  <div>
                    <div style={{ fontWeight: 600 }}>All systems operational</div>
                    <div style={{ fontSize: 12, color: "#107c10" }}>
                      No active incidents
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className={card}>
              <div className={cardTitle}>
                <FontIcon iconName="Link" style={{ color: "#0078d4" }} />
                Helpful links
              </div>
              <Stack tokens={{ childrenGap: 2 }}>
                <div className={quickLink}>
                  <FontIcon iconName="BookAnswers" style={{ color: "#605e5c" }} />
                  <span>Documentation</span>
                  <FontIcon
                    iconName="OpenInNewWindow"
                    style={{ fontSize: 11, color: "#a19f9d", marginLeft: "auto" }}
                  />
                </div>
                <div className={quickLink}>
                  <FontIcon iconName="Headset" style={{ color: "#605e5c" }} />
                  <span>Submit a support ticket</span>
                </div>
                <div className={quickLink}>
                  <FontIcon iconName="People" style={{ color: "#605e5c" }} />
                  <span>Community forum</span>
                </div>
                <div className={quickLink}>
                  <FontIcon iconName="Diagnostic" style={{ color: "#605e5c" }} />
                  <span>Run diagnostics</span>
                </div>
              </Stack>
            </div>

            <div className={card}>
              <div className={cardTitle}>
                <FontIcon iconName="History" style={{ color: "#605e5c" }} />
                Recent errors
              </div>
              <Stack tokens={{ childrenGap: 0 }}>
                <div className={recentItem}>
                  <span className={recentBadge("#d13438")}>500</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, color: "#201f1e" }}>Work order summary</div>
                    <div style={{ fontSize: 12, color: "#605e5c" }}>Today, 14:11</div>
                  </div>
                </div>
                <div className={recentItem}>
                  <span className={recentBadge("#ca5010")}>404</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, color: "#201f1e" }}>Asset record</div>
                    <div style={{ fontSize: 12, color: "#605e5c" }}>Yesterday, 09:42</div>
                  </div>
                </div>
                <div className={recentItem}>
                  <span className={recentBadge("#0078d4")}>403</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, color: "#201f1e" }}>Contoso pricing report</div>
                    <div style={{ fontSize: 12, color: "#605e5c" }}>May 11, 16:08</div>
                  </div>
                </div>
              </Stack>
            </div>

            <div className={card}>
              <div className={cardTitle}>
                <FontIcon iconName="ContactCard" style={{ color: "#0078d4" }} />
                Your administrator
              </div>
              <Persona
                text="Maor Sharett"
                secondaryText="System administrator"
                tertiaryText="maor.sharett@contoso.com"
                presence={PersonaPresence.online}
                size={PersonaSize.size40}
                imageInitials="MS"
              />
              <Stack horizontal tokens={{ childrenGap: 6 }} styles={{ root: { marginTop: 10 } }}>
                <DefaultButton iconProps={{ iconName: "Chat" }} text="Message" styles={{ root: { flex: 1 } }} />
                <IconButton iconProps={{ iconName: "Mail" }} title="Email" />
              </Stack>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
