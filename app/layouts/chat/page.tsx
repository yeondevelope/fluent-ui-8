"use client";

import { useState } from "react";
import {
  Stack,
  Text,
  Persona,
  PersonaSize,
  PersonaPresence,
  SearchBox,
  TextField,
  PrimaryButton,
  IconButton,
  Pivot,
  PivotItem,
  FontIcon,
  mergeStyles,
  MotionDurations,
  MotionTimings,
} from "@fluentui/react";
import { AppShell } from "../../_components/app-shell";

/* ─────────────────────────────────────────────────────────────────────────
 * Data
 * ──────────────────────────────────────────────────────────────────────── */
type Conversation = {
  id: string;
  name: string;
  initials: string;
  preview: string;
  time: string;
  unread?: number;
  presence?: PersonaPresence;
  isGroup?: boolean;
};

const conversations: Conversation[] = [
  { id: "maor", name: "Maor Sharett", initials: "MS", preview: "Great. Brian C. just confirmed he'll be on site at Litware after 1pm.", time: "9:42 AM", presence: PersonaPresence.online },
  { id: "north-team", name: "North Service Team", initials: "NS", preview: "Ted: Heading to site B", time: "9:30 AM", presence: PersonaPresence.online, isGroup: true },
  { id: "brian", name: "Brian Cox · Contoso", initials: "BC", preview: "Thanks, see you at 1:30 👍", time: "Yesterday", unread: 2, presence: PersonaPresence.away },
  { id: "ted", name: "Ted Randall", initials: "TR", preview: "Did you get the parts in?", time: "Yesterday", presence: PersonaPresence.busy },
  { id: "daisy", name: "Daisy Phillips", initials: "DP", preview: "I can cover Friday if you need.", time: "2d", presence: PersonaPresence.online },
  { id: "bot", name: "Service Bot", initials: "SB", preview: "Reminder: WO-1047 is due Monday at 9 AM.", time: "3d", presence: PersonaPresence.dnd },
  { id: "central", name: "Dispatch · Central", initials: "DC", preview: "4 schedule updates from this morning's standup.", time: "4d", unread: 4, isGroup: true },
  { id: "cs", name: "Customer success", initials: "CS", preview: "Q1 review docs attached", time: "5d", isGroup: true },
];

type Message = {
  id: string;
  author: "maor" | "me";
  authorName: string;
  authorInitials: string;
  time: string;
  text?: string;
  attachment?: { name: string; meta: string; icon: string };
  reactions?: { emoji: string; count: number }[];
  read?: boolean;
};

type MessageBlock = { kind: "day"; label: string } | { kind: "msg"; data: Message };

const thread: MessageBlock[] = [
  { kind: "day", label: "Yesterday" },
  { kind: "msg", data: { id: "m1", author: "maor", authorName: "Maor Sharett", authorInitials: "MS", time: "10:15 AM", text: "Annie — added WO-1051 to your queue today, filter swap at Litware suite 200." } },
  { kind: "msg", data: { id: "m2", author: "me", authorName: "You", authorInitials: "AL", time: "10:18 AM", text: "Got it. Slotting between 11:30 and 12:30?", read: true } },
  { kind: "msg", data: { id: "m3", author: "maor", authorName: "Maor Sharett", authorInitials: "MS", time: "10:19 AM", text: "Yes, that works. Customer is flexible until 2." } },
  { kind: "msg", data: { id: "m4", author: "maor", authorName: "Maor Sharett", authorInitials: "MS", time: "10:19 AM", text: "Brian Cox will be on site to let you in.", reactions: [{ emoji: "👍", count: 1 }] } },
  { kind: "day", label: "Today" },
  { kind: "msg", data: { id: "m5", author: "maor", authorName: "Maor Sharett", authorInitials: "MS", time: "8:31 AM", text: "Heads up — WO-1044 escalation. Customer called in panic, fire panel still showing trouble." } },
  { kind: "msg", data: { id: "m6", author: "me", authorName: "You", authorInitials: "AL", time: "8:35 AM", text: "On it. Heading to Contoso first, then over to Litware ETA 1:30.", read: true } },
  { kind: "msg", data: { id: "m7", author: "me", authorName: "You", authorInitials: "AL", time: "8:36 AM", attachment: { name: "fire-panel-zone4.jpg", meta: "Photo · 2.1 MB", icon: "FileImage" }, read: true } },
  { kind: "msg", data: { id: "m8", author: "maor", authorName: "Maor Sharett", authorInitials: "MS", time: "9:42 AM", text: "Great. Brian C. just confirmed he'll be on site at Litware after 1pm." } },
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
  gap: 12,
  flexShrink: 0,
});

const pageTitle = mergeStyles({
  fontSize: 20,
  fontWeight: 600,
  color: "#201f1e",
});

const twoPane = mergeStyles({
  display: "flex",
  flex: 1,
  minHeight: 0,
});

const listPane = mergeStyles({
  width: 340,
  flexShrink: 0,
  borderRight: "1px solid #edebe9",
  background: "#ffffff",
  display: "flex",
  flexDirection: "column",
  minHeight: 0,
});

const listToolbar = mergeStyles({
  padding: "10px 12px 6px",
  display: "flex",
  flexDirection: "column",
  gap: 8,
  flexShrink: 0,
});

const filterChips = mergeStyles({
  display: "flex",
  gap: 6,
  paddingTop: 2,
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

const convoListScroll = mergeStyles({
  flex: 1,
  overflowY: "auto",
});

const convoRow = (active: boolean) =>
  mergeStyles({
    display: "flex",
    gap: 12,
    padding: "8px 12px",
    cursor: "pointer",
    background: active ? "#deecf9" : "transparent",
    borderLeft: `3px solid ${active ? "#0078d4" : "transparent"}`,
    transition: `background ${MotionDurations.duration1} ${MotionTimings.standard}`,
    selectors: {
      ":hover": { background: active ? "#deecf9" : "#f3f2f1" },
    },
  });

const convoMain = mergeStyles({
  flex: 1,
  minWidth: 0,
  display: "flex",
  flexDirection: "column",
  gap: 2,
});

const convoTopRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 8,
});

const convoName = (unread: boolean) =>
  mergeStyles({
    fontSize: 14,
    fontWeight: unread ? 600 : 500,
    color: "#201f1e",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  });

const convoTime = (unread: boolean) =>
  mergeStyles({
    fontSize: 11,
    color: unread ? "#0078d4" : "#605e5c",
    fontWeight: unread ? 600 : 400,
    flexShrink: 0,
  });

const convoBottomRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 8,
});

const convoPreview = (unread: boolean) =>
  mergeStyles({
    fontSize: 12,
    color: unread ? "#323130" : "#605e5c",
    fontWeight: unread ? 500 : 400,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    flex: 1,
    minWidth: 0,
  });

const unreadBadge = mergeStyles({
  background: "#0078d4",
  color: "#ffffff",
  fontSize: 11,
  fontWeight: 600,
  borderRadius: 10,
  minWidth: 18,
  height: 18,
  padding: "0 6px",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
});

const groupAvatar = mergeStyles({
  width: 40,
  height: 40,
  borderRadius: 4,
  background: "linear-gradient(135deg, #0078d4, #5c2d91)",
  color: "#ffffff",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 14,
  fontWeight: 600,
  flexShrink: 0,
});

const chatPane = mergeStyles({
  flex: 1,
  minWidth: 0,
  display: "flex",
  flexDirection: "column",
  background: "#ffffff",
});

const chatHeader = mergeStyles({
  padding: "12px 24px",
  borderBottom: "1px solid #edebe9",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 16,
  flexShrink: 0,
});

const chatPivotBar = mergeStyles({
  background: "#ffffff",
  borderBottom: "1px solid #edebe9",
  padding: "0 24px",
  flexShrink: 0,
});

const threadScroll = mergeStyles({
  flex: 1,
  minHeight: 0,
  overflowY: "auto",
  padding: "16px 24px 8px",
  background: "#faf9f8",
  display: "flex",
  flexDirection: "column",
  gap: 4,
});

const daySep = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 12,
  padding: "16px 0 8px",
  color: "#605e5c",
  selectors: {
    "&:before, &:after": {
      content: '""',
      flex: 1,
      height: 1,
      background: "#edebe9",
    },
  },
});

const dayChip = mergeStyles({
  fontSize: 11,
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "0.4px",
  background: "#ffffff",
  border: "1px solid #edebe9",
  borderRadius: 12,
  padding: "2px 12px",
});

const messageGroup = (me: boolean, grouped: boolean) =>
  mergeStyles({
    display: "flex",
    gap: 10,
    marginTop: grouped ? 2 : 10,
    flexDirection: me ? "row-reverse" : "row",
  });

const avatarSlot = mergeStyles({
  width: 32,
  flexShrink: 0,
  display: "flex",
  justifyContent: "center",
});

const messageColumn = (me: boolean) =>
  mergeStyles({
    display: "flex",
    flexDirection: "column",
    maxWidth: "70%",
    alignItems: me ? "flex-end" : "flex-start",
    minWidth: 0,
  });

const senderLine = mergeStyles({
  display: "flex",
  gap: 8,
  alignItems: "baseline",
  fontSize: 12,
  marginBottom: 2,
});

const senderName = mergeStyles({ fontWeight: 600, color: "#201f1e" });
const senderTime = mergeStyles({ color: "#605e5c" });

const bubble = (me: boolean) =>
  mergeStyles({
    padding: "8px 12px",
    borderRadius: 4,
    background: me ? "#e7f1fb" : "#ffffff",
    border: me ? "1px solid #c7e0f4" : "1px solid #edebe9",
    fontSize: 14,
    color: "#201f1e",
    lineHeight: 1.4,
    boxShadow: me ? "none" : "0 1.6px 3.6px rgba(0,0,0,0.05), 0 0.3px 0.9px rgba(0,0,0,0.04)",
    wordBreak: "break-word",
  });

const attachmentChip = mergeStyles({
  display: "inline-flex",
  alignItems: "center",
  gap: 10,
  padding: "8px 12px",
  background: "#ffffff",
  border: "1px solid #edebe9",
  borderRadius: 4,
  fontSize: 13,
  color: "#201f1e",
  boxShadow: "0 1.6px 3.6px rgba(0,0,0,0.05), 0 0.3px 0.9px rgba(0,0,0,0.04)",
});

const attachmentMeta = mergeStyles({ fontSize: 11, color: "#605e5c" });

const reactionsRow = mergeStyles({
  display: "inline-flex",
  gap: 4,
  marginTop: 4,
});

const reactionChip = mergeStyles({
  display: "inline-flex",
  alignItems: "center",
  gap: 4,
  padding: "1px 8px",
  borderRadius: 12,
  background: "#ffffff",
  border: "1px solid #edebe9",
  fontSize: 12,
  cursor: "pointer",
  selectors: {
    ":hover": { background: "#f3f2f1" },
  },
});

const readReceipt = mergeStyles({
  fontSize: 11,
  color: "#605e5c",
  marginTop: 2,
  display: "inline-flex",
  alignItems: "center",
  gap: 4,
});

const typingRow = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 10,
  marginTop: 10,
  fontSize: 12,
  color: "#605e5c",
});

const dotPulse = mergeStyles({
  display: "inline-flex",
  alignItems: "center",
  gap: 3,
  selectors: {
    "@keyframes typing-bounce": {
      "0%, 60%, 100%": { transform: "translateY(0)", opacity: 0.4 },
      "30%": { transform: "translateY(-3px)", opacity: 1 },
    },
  },
});

const dot = (delay: number) =>
  mergeStyles({
    width: 6,
    height: 6,
    borderRadius: "50%",
    background: "#605e5c",
    animationName: "typing-bounce",
    animationDuration: "1s",
    animationIterationCount: "infinite",
    animationDelay: `${delay}ms`,
  });

const composer = mergeStyles({
  borderTop: "1px solid #edebe9",
  background: "#ffffff",
  padding: "12px 24px",
  display: "flex",
  flexDirection: "column",
  gap: 8,
  flexShrink: 0,
});

const composerToolbar = mergeStyles({
  display: "flex",
  alignItems: "center",
  gap: 2,
});

const composerInputRow = mergeStyles({
  display: "flex",
  alignItems: "flex-end",
  gap: 8,
});

const toolbarBtnStyles = {
  root: { width: 32, height: 32, padding: 0 },
  icon: { fontSize: 14, color: "#605e5c" },
};

/* ─────────────────────────────────────────────────────────────────────────
 * Page
 * ──────────────────────────────────────────────────────────────────────── */
type FilterKey = "all" | "unread" | "mentions";

export default function ChatPage() {
  const [activeConvo, setActiveConvo] = useState<string>("maor");
  const [filter, setFilter] = useState<FilterKey>("all");
  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState("");

  const filtered = conversations.filter((c) => {
    if (search && !c.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (filter === "unread" && !c.unread) return false;
    return true;
  });

  const active = conversations.find((c) => c.id === activeConvo) ?? conversations[0];

  return (
    <AppShell appName="Dynamics 365" section="Field Service" activeNavKey="contacts">
      <header className={pageHeader}>
        <Text className={pageTitle}>Chat</Text>
        <Stack horizontal tokens={{ childrenGap: 8 }}>
          <PrimaryButton iconProps={{ iconName: "Add" }} text="New chat" />
          <IconButton iconProps={{ iconName: "More" }} ariaLabel="More" />
        </Stack>
      </header>

      <div className={twoPane}>
        {/* Conversation list */}
        <aside className={listPane} aria-label="Conversations">
          <div className={listToolbar}>
            <SearchBox
              placeholder="Search people and groups"
              value={search}
              onChange={(_, v) => setSearch(v ?? "")}
            />
            <div className={filterChips}>
              <button
                type="button"
                className={chipBtn(filter === "all")}
                onClick={() => setFilter("all")}
              >
                All
              </button>
              <button
                type="button"
                className={chipBtn(filter === "unread")}
                onClick={() => setFilter("unread")}
              >
                Unread
              </button>
              <button
                type="button"
                className={chipBtn(filter === "mentions")}
                onClick={() => setFilter("mentions")}
              >
                @ Mentions
              </button>
            </div>
          </div>

          <div className={convoListScroll}>
            {filtered.map((c) => (
              <div
                key={c.id}
                className={convoRow(c.id === activeConvo)}
                onClick={() => setActiveConvo(c.id)}
                role="button"
                tabIndex={0}
              >
                {c.isGroup ? (
                  <span className={groupAvatar}>{c.initials}</span>
                ) : (
                  <Persona
                    text={c.name}
                    imageInitials={c.initials}
                    size={PersonaSize.size40}
                    presence={c.presence}
                    hidePersonaDetails
                  />
                )}
                <div className={convoMain}>
                  <div className={convoTopRow}>
                    <Text className={convoName(!!c.unread)}>{c.name}</Text>
                    <Text className={convoTime(!!c.unread)}>{c.time}</Text>
                  </div>
                  <div className={convoBottomRow}>
                    <Text className={convoPreview(!!c.unread)}>{c.preview}</Text>
                    {c.unread ? <span className={unreadBadge}>{c.unread}</span> : null}
                  </div>
                </div>
              </div>
            ))}
            {filtered.length === 0 ? (
              <div style={{ padding: "16px 16px", color: "#a19f9d", fontSize: 12 }}>
                No conversations match.
              </div>
            ) : null}
          </div>
        </aside>

        {/* Active conversation */}
        <section className={chatPane} aria-label={`Chat with ${active.name}`}>
          <header className={chatHeader}>
            <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 12 }}>
              {active.isGroup ? (
                <span className={groupAvatar}>{active.initials}</span>
              ) : (
                <Persona
                  text={active.name}
                  imageInitials={active.initials}
                  size={PersonaSize.size40}
                  presence={active.presence}
                  hidePersonaDetails
                />
              )}
              <Stack tokens={{ childrenGap: 0 }}>
                <Text styles={{ root: { fontSize: 15, fontWeight: 600 } }}>{active.name}</Text>
                <Text styles={{ root: { fontSize: 12, color: "#605e5c" } }}>
                  {active.isGroup
                    ? "Group chat · 6 members"
                    : active.presence === PersonaPresence.online
                      ? "Active now · Field Service Manager"
                      : "Offline · Field Service Manager"}
                </Text>
              </Stack>
            </Stack>
            <Stack horizontal tokens={{ childrenGap: 4 }}>
              <IconButton iconProps={{ iconName: "Phone" }} ariaLabel="Audio call" title="Audio call" />
              <IconButton iconProps={{ iconName: "Video" }} ariaLabel="Video call" title="Video call" />
              <IconButton iconProps={{ iconName: "Share" }} ariaLabel="Share screen" />
              <IconButton iconProps={{ iconName: "Info" }} ariaLabel="Conversation info" />
              <IconButton iconProps={{ iconName: "More" }} ariaLabel="More" />
            </Stack>
          </header>

          <div className={chatPivotBar}>
            <Pivot
              styles={{
                link: { height: 36, lineHeight: "36px", fontSize: 13 },
                linkIsSelected: { height: 36, lineHeight: "36px", fontSize: 13 },
              }}
            >
              <PivotItem headerText="Chat" itemKey="chat" />
              <PivotItem headerText="Files" itemKey="files" itemCount={3} />
              <PivotItem headerText="Shared" itemKey="shared" />
              <PivotItem headerText="Activity" itemKey="activity" />
            </Pivot>
          </div>

          <div className={threadScroll}>
            {thread.map((block, idx) => {
              if (block.kind === "day") {
                return (
                  <div key={`d-${idx}`} className={daySep}>
                    <span className={dayChip}>{block.label}</span>
                  </div>
                );
              }
              const m = block.data;
              const me = m.author === "me";
              // group with previous if same author and within thread
              const prev = thread[idx - 1];
              const grouped =
                prev && prev.kind === "msg" && prev.data.author === m.author && prev.data.time === m.time;

              return (
                <div key={m.id} className={messageGroup(me, !!grouped)}>
                  <div className={avatarSlot}>
                    {!grouped ? (
                      <Persona
                        text={m.authorName}
                        imageInitials={m.authorInitials}
                        size={PersonaSize.size32}
                        hidePersonaDetails
                      />
                    ) : null}
                  </div>
                  <div className={messageColumn(me)}>
                    {!grouped ? (
                      <div className={senderLine}>
                        <span className={senderName}>{m.authorName}</span>
                        <span className={senderTime}>{m.time}</span>
                      </div>
                    ) : null}
                    {m.text ? <div className={bubble(me)}>{m.text}</div> : null}
                    {m.attachment ? (
                      <span className={attachmentChip}>
                        <FontIcon iconName={m.attachment.icon} style={{ fontSize: 18, color: "#0078d4" }} />
                        <Stack tokens={{ childrenGap: 0 }}>
                          <span>{m.attachment.name}</span>
                          <span className={attachmentMeta}>{m.attachment.meta}</span>
                        </Stack>
                      </span>
                    ) : null}
                    {m.reactions ? (
                      <div className={reactionsRow}>
                        {m.reactions.map((r, i) => (
                          <span key={i} className={reactionChip}>
                            <span>{r.emoji}</span>
                            <span style={{ color: "#605e5c" }}>{r.count}</span>
                          </span>
                        ))}
                      </div>
                    ) : null}
                    {me && m.read ? (
                      <span className={readReceipt}>
                        <FontIcon iconName="Read" style={{ fontSize: 11 }} />
                        Read
                      </span>
                    ) : null}
                  </div>
                </div>
              );
            })}

            {/* Typing indicator */}
            <div className={typingRow}>
              <Persona text={active.name} imageInitials={active.initials} size={PersonaSize.size24} hidePersonaDetails />
              <span>{active.name.split(" ")[0]} is typing</span>
              <span className={dotPulse}>
                <span className={dot(0)} />
                <span className={dot(150)} />
                <span className={dot(300)} />
              </span>
            </div>
          </div>

          <div className={composer}>
            <div className={composerToolbar}>
              <IconButton iconProps={{ iconName: "Bold" }} ariaLabel="Bold" styles={toolbarBtnStyles} />
              <IconButton iconProps={{ iconName: "Italic" }} ariaLabel="Italic" styles={toolbarBtnStyles} />
              <IconButton iconProps={{ iconName: "Underline" }} ariaLabel="Underline" styles={toolbarBtnStyles} />
              <span style={{ width: 1, height: 18, background: "#edebe9", margin: "0 6px" }} />
              <IconButton iconProps={{ iconName: "BulletedList" }} ariaLabel="Bulleted list" styles={toolbarBtnStyles} />
              <IconButton iconProps={{ iconName: "Mention" }} ariaLabel="Mention" styles={toolbarBtnStyles} />
              <IconButton iconProps={{ iconName: "Emoji2" }} ariaLabel="Emoji" styles={toolbarBtnStyles} />
              <IconButton iconProps={{ iconName: "Attach" }} ariaLabel="Attach" styles={toolbarBtnStyles} />
              <span style={{ flex: 1 }} />
              <IconButton iconProps={{ iconName: "FormatPainter" }} ariaLabel="Formatting" styles={toolbarBtnStyles} />
            </div>
            <div className={composerInputRow}>
              <TextField
                multiline
                resizable={false}
                autoAdjustHeight
                placeholder={`Reply to ${active.name.split(" ")[0]}`}
                value={draft}
                onChange={(_, v) => setDraft(v ?? "")}
                styles={{
                  root: { flex: 1 },
                  field: { minHeight: 36, fontSize: 14 },
                  fieldGroup: { border: "1px solid #d2d0ce", borderRadius: 4 },
                }}
              />
              <PrimaryButton
                iconProps={{ iconName: "Send" }}
                ariaLabel="Send"
                onClick={() => setDraft("")}
                disabled={!draft.trim()}
                styles={{ root: { minWidth: 40, paddingLeft: 12, paddingRight: 12 } }}
              />
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
