"use client";

import { useRef, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Stack,
  Text,
  TextField,
  PrimaryButton,
  DefaultButton,
  IconButton,
  ChoiceGroup,
  IChoiceGroupOption,
  FontIcon,
  Persona,
  PersonaSize,
  PersonaPresence,
  Spinner,
  SpinnerSize,
  Checkbox,
  AnimationClassNames,
  MotionDurations,
  MotionTimings,
  mergeStyles,
} from "@fluentui/react";

type Step =
  | "email"
  | "password"
  | "method"
  | "verify-code"
  | "verify-app"
  | "stay-signed-in"
  | "success";

type VerifyMethod = "app" | "text" | "call" | "email";

const page = mergeStyles({
  minHeight: "calc(100vh - 0px)",
  width: "100%",
  display: "flex",
  flexDirection: "column",
  position: "relative",
  background:
    "radial-gradient(120% 80% at 0% 0%, rgba(80, 230, 255, 0.55) 0%, transparent 55%), radial-gradient(120% 80% at 100% 100%, rgba(177, 70, 194, 0.55) 0%, transparent 55%), linear-gradient(135deg, #0078d4 0%, #004578 55%, #002050 100%)",
  fontFamily: "'Segoe UI', system-ui, sans-serif",
  color: "#201f1e",
});

const topBar = mergeStyles({
  padding: "20px 32px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  color: "#ffffff",
  selectors: {
    "@media (max-width: 600px)": { padding: "16px 20px" },
  },
});

const brandWrap = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 12,
});

const msLogo = mergeStyles({
  display: "inline-grid",
  gridTemplateColumns: "10px 10px",
  gridTemplateRows: "10px 10px",
  gap: 2,
});

const sq = (color: string) => mergeStyles({ width: 10, height: 10, background: color });

const cardWrap = mergeStyles({
  flex: 1,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "16px 24px 72px",
});

const card = mergeStyles({
  width: "100%",
  maxWidth: 440,
  background: "#ffffff",
  borderRadius: 2,
  boxShadow: "0 2px 6px rgba(0,0,0,0.20), 0 0 24px rgba(0,0,0,0.10)",
  padding: "44px 44px 36px",
  boxSizing: "border-box",
  position: "relative",
});

const cardInner = mergeStyles(AnimationClassNames.fadeIn100, {
  display: "flex",
  flexDirection: "column",
  gap: 18,
});

const cardLogo = mergeStyles({
  marginBottom: 16,
});

const heading = mergeStyles({
  fontSize: 24,
  fontWeight: 600,
  color: "#1b1b1b",
  lineHeight: "28px",
});

const subText = mergeStyles({
  fontSize: 13,
  color: "#605e5c",
  lineHeight: "18px",
});

const accountChip = mergeStyles({
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  padding: "4px 10px 4px 4px",
  border: "1px solid #d2d0ce",
  borderRadius: 16,
  background: "#faf9f8",
  alignSelf: "flex-start",
  cursor: "pointer",
  fontSize: 13,
  color: "#201f1e",
  transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}`,
  selectors: {
    ":hover": { background: "#f3f2f1" },
  },
});

const chipAvatar = mergeStyles({
  width: 22,
  height: 22,
  borderRadius: "50%",
  background: "linear-gradient(135deg, #0078d4, #5c2d91)",
  color: "#ffffff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 11,
  fontWeight: 600,
});

const linkRow = mergeStyles({
  fontSize: 13,
  color: "#0067b8",
  cursor: "pointer",
  selectors: {
    ":hover": { textDecoration: "underline" },
  },
});

const actionRow = mergeStyles({
  display: "flex",
  justifyContent: "flex-end",
  gap: 8,
  marginTop: 8,
});

const codeRow = mergeStyles({
  display: "flex",
  gap: 8,
  marginTop: 4,
});

const codeBox = mergeStyles({
  width: 44,
  height: 52,
  border: "1px solid #8a8886",
  borderRadius: 2,
  textAlign: "center",
  fontSize: 22,
  fontWeight: 600,
  color: "#201f1e",
  outline: "none",
  background: "#ffffff",
  fontFamily: "'Segoe UI', system-ui, sans-serif",
  transition: `border-color ${MotionDurations.duration1} ${MotionTimings.standard}, box-shadow ${MotionDurations.duration1} ${MotionTimings.standard}`,
  selectors: {
    ":focus": {
      borderColor: "#0078d4",
      boxShadow: "inset 0 0 0 1px #0078d4",
    },
  },
});

const numberTile = mergeStyles({
  width: 92,
  height: 92,
  margin: "8px auto",
  borderRadius: 4,
  border: "1px solid #d2d0ce",
  background: "linear-gradient(180deg, #f3f9fd 0%, #ffffff 100%)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 44,
  fontWeight: 600,
  color: "#0078d4",
  letterSpacing: "1px",
});

const errorBox = mergeStyles({
  background: "#fde7e9",
  border: "1px solid #d13438",
  borderLeft: "4px solid #d13438",
  borderRadius: 2,
  padding: "8px 12px",
  fontSize: 13,
  color: "#a4262c",
  display: "flex",
  gap: 8,
  alignItems: "flex-start",
});

const footer = mergeStyles({
  position: "absolute",
  bottom: 16,
  left: 0,
  right: 0,
  padding: "0 32px",
  display: "flex",
  justifyContent: "flex-end",
  gap: 24,
  color: "#ffffff",
  fontSize: 12,
});

const footerLink = mergeStyles({
  color: "#ffffff",
  textDecoration: "none",
  cursor: "pointer",
  selectors: {
    ":hover": { textDecoration: "underline" },
  },
});

const successCheck = mergeStyles({
  width: 64,
  height: 64,
  borderRadius: "50%",
  background: "#107c10",
  color: "#ffffff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 30,
  margin: "4px auto 8px",
});

const inputStyles = {
  fieldGroup: {
    height: 36,
    borderColor: "#605e5c",
    selectors: {
      ":hover": { borderColor: "#323130" },
      ":after": { border: "2px solid #0078d4" },
    },
  },
  field: { fontSize: 15 },
};

const primaryStyles = {
  root: {
    minWidth: 108,
    height: 36,
    background: "#0067b8",
    borderColor: "#0067b8",
    borderRadius: 0,
  },
  rootHovered: { background: "#005da6", borderColor: "#005da6" },
  rootPressed: { background: "#004f8e", borderColor: "#004f8e" },
  rootDisabled: { background: "#c8c6c4", borderColor: "#c8c6c4" },
};

const secondaryStyles = {
  root: {
    minWidth: 108,
    height: 36,
    borderRadius: 0,
    borderColor: "#8a8886",
  },
};

function MicrosoftLogo({ size = 10 }: { size?: number }) {
  const cell = { width: size, height: size };
  return (
    <span
      className={mergeStyles({
        display: "inline-grid",
        gridTemplateColumns: `${size}px ${size}px`,
        gridTemplateRows: `${size}px ${size}px`,
        gap: 2,
      })}
      aria-label="Microsoft"
    >
      <span style={{ ...cell, background: "#f25022" }} />
      <span style={{ ...cell, background: "#7fba00" }} />
      <span style={{ ...cell, background: "#00a4ef" }} />
      <span style={{ ...cell, background: "#ffb900" }} />
    </span>
  );
}

const methodOptions: IChoiceGroupOption[] = [
  {
    key: "app",
    text: "Approve a request on my Microsoft Authenticator app",
    iconProps: { iconName: "AuthenticatorApp" },
  },
  {
    key: "text",
    text: "Text +X XXX XXX-1234",
    iconProps: { iconName: "CellPhone" },
  },
  {
    key: "call",
    text: "Call +X XXX XXX-1234",
    iconProps: { iconName: "Phone" },
  },
  {
    key: "email",
    text: "Email code to ********@outlook.com",
    iconProps: { iconName: "Mail" },
  },
];

export default function AuthLayoutPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [method, setMethod] = useState<VerifyMethod>("app");
  const [code, setCode] = useState<string[]>(["", "", "", "", "", ""]);
  const [busy, setBusy] = useState(false);
  const codeRefs = useRef<(HTMLInputElement | null)[]>([]);

  const challengeNumber = useMemo(() => {
    const n = Math.floor(Math.random() * 90) + 10;
    return String(n);
  }, []);

  const cardKey = step;

  const emailLocal = email.split("@")[0] || "user";
  const emailInitials = emailLocal
    .split(/[._-]+/)
    .map((s) => s[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const displayName = emailLocal
    .split(/[._-]+/)
    .filter(Boolean)
    .map((s) => s[0].toUpperCase() + s.slice(1))
    .join(" ");

  const nextFromEmail = () => {
    const trimmed = email.trim();
    if (!trimmed) {
      setEmailError("Enter a valid email address, phone number, or Skype name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError("That Microsoft account doesn't exist. Enter a different account or get a new one.");
      return;
    }
    setEmailError(null);
    setStep("password");
  };

  const nextFromPassword = () => {
    if (!password) {
      setPasswordError("Enter the password for your Microsoft account.");
      return;
    }
    if (password.length < 4) {
      setPasswordError("Your account or password is incorrect. If you can't remember your password, reset it now.");
      return;
    }
    setPasswordError(null);
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setStep("method");
    }, 500);
  };

  const nextFromMethod = () => {
    if (method === "app") setStep("verify-app");
    else setStep("verify-code");
  };

  const onDigit = (i: number, v: string) => {
    const d = v.replace(/[^0-9]/g, "").slice(-1);
    const next = [...code];
    next[i] = d;
    setCode(next);
    if (d && i < 5) codeRefs.current[i + 1]?.focus();
  };

  const onCodeKey = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !code[i] && i > 0) {
      codeRefs.current[i - 1]?.focus();
    } else if (e.key === "ArrowLeft" && i > 0) {
      codeRefs.current[i - 1]?.focus();
    } else if (e.key === "ArrowRight" && i < 5) {
      codeRefs.current[i + 1]?.focus();
    }
  };

  const onPasteCode = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    const next = ["", "", "", "", "", ""];
    pasted.split("").forEach((c, idx) => (next[idx] = c));
    setCode(next);
    codeRefs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const verifyCode = () => {
    const full = code.join("");
    if (full.length < 6) {
      return;
    }
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setStep("stay-signed-in");
    }, 600);
  };

  const approveApp = () => {
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setStep("stay-signed-in");
    }, 1200);
  };

  const finishStay = () => {
    setStep("success");
  };

  const goBackToEmail = () => {
    setStep("email");
    setPassword("");
    setPasswordError(null);
    setCode(["", "", "", "", "", ""]);
  };

  /* ------- step renderers ------- */

  const EmailStep = (
    <>
      <div className={cardLogo}>
        <MicrosoftLogo size={11} />
      </div>
      <div className={heading}>Sign in</div>
      <TextField
        placeholder="Email, phone, or Skype"
        value={email}
        onChange={(_, v) => {
          setEmail(v || "");
          if (emailError) setEmailError(null);
        }}
        errorMessage={emailError || undefined}
        styles={inputStyles}
        autoFocus
      />
      <div style={{ fontSize: 13, color: "#605e5c" }}>
        No account?{" "}
        <span className={linkRow} style={{ display: "inline" }}>
          Create one!
        </span>
      </div>
      <div className={linkRow}>Can&apos;t access your account?</div>

      <div className={actionRow}>
        <PrimaryButton
          text="Next"
          styles={primaryStyles}
          onClick={nextFromEmail}
        />
      </div>

      <div
        style={{
          marginTop: 8,
          paddingTop: 16,
          borderTop: "1px solid transparent",
          display: "flex",
          alignItems: "center",
          gap: 10,
          fontSize: 13,
          color: "#0067b8",
          cursor: "pointer",
        }}
      >
        <FontIcon iconName="Signin" />
        <span>Sign-in options</span>
      </div>
    </>
  );

  const accountBackChip = (
    <div className={accountChip} onClick={goBackToEmail} role="button" tabIndex={0}>
      <FontIcon iconName="Back" style={{ fontSize: 12, color: "#605e5c", marginLeft: 8 }} />
      <div className={chipAvatar}>{emailInitials}</div>
      <span>{email}</span>
    </div>
  );

  const PasswordStep = (
    <>
      {accountBackChip}
      <div className={heading}>Enter password</div>
      <TextField
        type="password"
        placeholder="Password"
        value={password}
        onChange={(_, v) => {
          setPassword(v || "");
          if (passwordError) setPasswordError(null);
        }}
        errorMessage={passwordError || undefined}
        styles={inputStyles}
        autoFocus
        onKeyDown={(e) => {
          if (e.key === "Enter") nextFromPassword();
        }}
      />
      <div className={linkRow}>Forgot my password</div>
      <div className={linkRow}>Sign in with a security key</div>

      <div className={actionRow}>
        <DefaultButton
          text="Back"
          styles={secondaryStyles}
          onClick={goBackToEmail}
          disabled={busy}
        />
        <PrimaryButton
          text={busy ? "" : "Sign in"}
          styles={primaryStyles}
          onClick={nextFromPassword}
          disabled={busy}
          onRenderText={
            busy
              ? () => <Spinner size={SpinnerSize.small} styles={{ root: { margin: 0 } }} />
              : undefined
          }
        />
      </div>
    </>
  );

  const MethodStep = (
    <>
      {accountBackChip}
      <div className={heading}>Verify your identity</div>
      <div className={subText}>
        We need to make sure it&apos;s really you. Choose how you&apos;d like to receive a verification request.
      </div>
      <ChoiceGroup
        options={methodOptions}
        selectedKey={method}
        onChange={(_, opt) => opt && setMethod(opt.key as VerifyMethod)}
        styles={{
          flexContainer: {
            display: "flex",
            flexDirection: "column",
            gap: 6,
          },
        }}
      />
      <div className={linkRow} style={{ marginTop: 4 }}>
        More information
      </div>

      <div className={actionRow}>
        <DefaultButton text="Cancel" styles={secondaryStyles} onClick={goBackToEmail} />
        <PrimaryButton text="Next" styles={primaryStyles} onClick={nextFromMethod} />
      </div>
    </>
  );

  const VerifyCodeStep = (
    <>
      {accountBackChip}
      <div className={heading}>Enter code</div>
      <div className={subText}>
        We {method === "email" ? "emailed" : method === "call" ? "called" : "texted"} a 6-digit code to your{" "}
        {method === "email" ? "Outlook account" : "phone"}. Enter the code below to sign in.
      </div>

      <div className={codeRow}>
        {code.map((c, i) => (
          <input
            key={i}
            ref={(el) => {
              codeRefs.current[i] = el;
            }}
            value={c}
            onChange={(e) => onDigit(i, e.target.value)}
            onKeyDown={(e) => onCodeKey(i, e)}
            onPaste={i === 0 ? onPasteCode : undefined}
            className={codeBox}
            inputMode="numeric"
            maxLength={1}
            aria-label={`Digit ${i + 1}`}
            autoFocus={i === 0}
          />
        ))}
      </div>

      <Checkbox label="Don't ask again for 30 days" />
      <div className={linkRow}>Having trouble? Sign in another way</div>
      <div className={linkRow}>Use a different verification method</div>

      <div className={actionRow}>
        <DefaultButton
          text="Back"
          styles={secondaryStyles}
          onClick={() => setStep("method")}
          disabled={busy}
        />
        <PrimaryButton
          text={busy ? "" : "Verify"}
          styles={primaryStyles}
          onClick={verifyCode}
          disabled={busy || code.join("").length < 6}
          onRenderText={
            busy
              ? () => <Spinner size={SpinnerSize.small} styles={{ root: { margin: 0 } }} />
              : undefined
          }
        />
      </div>
    </>
  );

  const VerifyAppStep = (
    <>
      {accountBackChip}
      <div className={heading}>Approve sign in request</div>
      <div className={subText}>
        Open your Microsoft Authenticator app and approve the request to sign in.
      </div>

      <div className={numberTile}>{challengeNumber}</div>
      <div
        style={{
          textAlign: "center",
          fontSize: 13,
          color: "#605e5c",
          marginTop: -4,
        }}
      >
        Tap this number on your Authenticator to verify.
      </div>

      {busy && (
        <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 8 }} horizontalAlign="center">
          <Spinner size={SpinnerSize.small} />
          <Text variant="small" styles={{ root: { color: "#605e5c" } }}>
            Waiting for approval…
          </Text>
        </Stack>
      )}

      <Checkbox label="Don't ask again for 30 days" />
      <div className={linkRow}>I can&apos;t use my Microsoft Authenticator app right now</div>
      <div
        className={linkRow}
        onClick={() => setStep("method")}
      >
        Use a different verification method
      </div>

      <div className={actionRow}>
        <DefaultButton text="Back" styles={secondaryStyles} onClick={() => setStep("method")} />
        <PrimaryButton text="Send request" styles={primaryStyles} onClick={approveApp} disabled={busy} />
      </div>
    </>
  );

  const StayStep = (
    <>
      <div className={cardLogo}>
        <MicrosoftLogo size={11} />
      </div>
      {accountBackChip}
      <div className={heading}>Stay signed in?</div>
      <div className={subText}>
        Do this to reduce the number of times you are asked to sign in.
      </div>
      <Checkbox label="Don't show this again" />

      <div className={actionRow}>
        <DefaultButton text="No" styles={secondaryStyles} onClick={finishStay} />
        <PrimaryButton text="Yes" styles={primaryStyles} onClick={finishStay} />
      </div>
    </>
  );

  const SuccessStep = (
    <>
      <div className={successCheck}>
        <FontIcon iconName="CheckMark" />
      </div>
      <div className={heading} style={{ textAlign: "center" }}>
        You&apos;re signed in
      </div>
      <div className={subText} style={{ textAlign: "center" }}>
        Welcome back. We&apos;re taking you to the Dynamics 365 home page.
      </div>
      <Stack horizontalAlign="center" tokens={{ childrenGap: 4 }} styles={{ root: { marginTop: 8 } }}>
        <Persona
          text={displayName}
          secondaryText={email}
          presence={PersonaPresence.online}
          size={PersonaSize.size48}
          imageInitials={emailInitials}
          styles={{ primaryText: { fontWeight: 600 } }}
        />
      </Stack>

      <div className={actionRow} style={{ justifyContent: "center" }}>
        <DefaultButton
          text="Sign in as someone else"
          styles={secondaryStyles}
          onClick={goBackToEmail}
        />
        <PrimaryButton
          text="Continue"
          styles={primaryStyles}
          onClick={() => router.push("/layouts")}
        />
      </div>
    </>
  );

  const content =
    step === "email"
      ? EmailStep
      : step === "password"
      ? PasswordStep
      : step === "method"
      ? MethodStep
      : step === "verify-code"
      ? VerifyCodeStep
      : step === "verify-app"
      ? VerifyAppStep
      : step === "stay-signed-in"
      ? StayStep
      : SuccessStep;

  return (
    <div className={page}>
      <div className={topBar}>
        <div className={brandWrap}>
          <MicrosoftLogo size={14} />
          <Text styles={{ root: { color: "#ffffff", fontWeight: 600, fontSize: 15 } }}>
            Microsoft
          </Text>
        </div>
        <div
          className={mergeStyles({
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 13,
            color: "#ffffff",
            opacity: 0.9,
          })}
        >
          <span style={{ cursor: "pointer" }}>Help</span>
          <IconButton
            iconProps={{ iconName: "Globe" }}
            title="Language"
            styles={{
              root: { color: "#ffffff", height: 28, width: 28 },
              icon: { color: "#ffffff" },
              rootHovered: { background: "rgba(255,255,255,0.12)", color: "#ffffff" },
            }}
          />
        </div>
      </div>

      <div className={cardWrap}>
        <div className={`${card} ${AnimationClassNames.slideUpIn20}`}>
          <div key={cardKey} className={cardInner}>
            {content}
          </div>
        </div>
      </div>

      <div className={footer}>
        <span className={footerLink}>Terms of use</span>
        <span className={footerLink}>Privacy &amp; cookies</span>
        <IconButton
          iconProps={{ iconName: "More" }}
          styles={{
            root: { color: "#ffffff", height: 20, width: 20 },
            icon: { color: "#ffffff", fontSize: 14 },
            rootHovered: { background: "rgba(255,255,255,0.12)", color: "#ffffff" },
          }}
          title="More"
        />
      </div>
    </div>
  );
}
