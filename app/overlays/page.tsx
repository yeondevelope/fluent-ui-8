"use client";

import { useState, type SyntheticEvent } from "react";
import {
  Modal,
  Panel,
  PanelType,
  ContextualMenu,
  Dialog,
  DialogType,
  DialogFooter,
  PrimaryButton,
  DefaultButton,
  IconButton,
  Text,
  Stack,
  Separator,
  TextField,
  Dropdown,
  Toggle,
  Checkbox,
  ChoiceGroup,
  Slider,
  Rating,
  DatePicker,
  Label,
  MessageBar,
  MessageBarType,
  type IDragOptions,
  type IDropdownOption,
  type IChoiceGroupOption,
} from "@fluentui/react";

const modalTitleId = "overlays-modal-title";
const draggableTitleId = "overlays-draggable-title";

const visibilityOptions: IDropdownOption[] = [
  { key: "public", text: "Public" },
  { key: "team", text: "Team only" },
  { key: "private", text: "Private" },
];

const categoryOptions: IChoiceGroupOption[] = [
  { key: "design", text: "Design" },
  { key: "engineering", text: "Engineering" },
  { key: "marketing", text: "Marketing" },
  { key: "other", text: "Other" },
];

const priorityOptions: IChoiceGroupOption[] = [
  { key: "low", text: "Low" },
  { key: "medium", text: "Medium" },
  { key: "high", text: "High" },
  { key: "urgent", text: "Urgent" },
];

const repoOptions: IDropdownOption[] = [
  { key: "monorepo", text: "monorepo/main" },
  { key: "design-system", text: "ui/design-system" },
  { key: "marketing-site", text: "web/marketing-site" },
  { key: "internal-tools", text: "tools/internal" },
];

const dragOptions: IDragOptions = {
  moveMenuItemText: "Move",
  closeMenuItemText: "Close",
  menu: ContextualMenu,
  keepInBounds: true,
  dragHandleSelector: ".modeless-modal-handle",
};

type PanelForm = {
  name: string;
  description: string;
  visibility: string;
  notifyTeam: boolean;
  repo: string;
  startDate?: Date;
  endDate?: Date;
  deadlineReminder: boolean;
  category: string;
  priority: string;
  leadName: string;
  maxMembers: number;
  budget: number;
  tags: string;
  enableAnalytics: boolean;
  allowComments: boolean;
  allowMentions: boolean;
  enableExport: boolean;
  enableWebhooks: boolean;
  rating: number;
  releaseNotes: string;
  archive: boolean;
};

const initialForm: PanelForm = {
  name: "",
  description: "",
  visibility: "team",
  notifyTeam: true,
  repo: "monorepo",
  startDate: undefined,
  endDate: undefined,
  deadlineReminder: false,
  category: "design",
  priority: "medium",
  leadName: "",
  maxMembers: 5,
  budget: 50,
  tags: "",
  enableAnalytics: true,
  allowComments: true,
  allowMentions: false,
  enableExport: false,
  enableWebhooks: false,
  rating: 3,
  releaseNotes: "",
  archive: false,
};

export default function OverlaysPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [draggableOpen, setDraggableOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [form, setForm] = useState<PanelForm>(initialForm);

  const isDirty = JSON.stringify(form) !== JSON.stringify(initialForm);

  const update = <K extends keyof PanelForm>(key: K, value: PanelForm[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const openPanel = () => {
    setForm(initialForm);
    setPanelOpen(true);
  };

  const attemptPanelDismiss = (ev?: SyntheticEvent | KeyboardEvent) => {
    if (isDirty) {
      ev?.preventDefault?.();
      setConfirmOpen(true);
      return;
    }
    setPanelOpen(false);
  };

  const savePanel = () => setPanelOpen(false);

  const discardAndClose = () => {
    setConfirmOpen(false);
    setPanelOpen(false);
  };

  return (
    <Stack tokens={{ childrenGap: 16 }} styles={{ root: { paddingTop: 16 } }}>
      <Text variant="small" styles={{ root: { color: "#605e5c" } }}>
        Three Fluent UI v8 overlay patterns. The Panel is loaded with form
        sections so you can see scroll behaviour — header and footer stay
        pinned, the middle area scrolls.
      </Text>

      <Separator>Modal</Separator>
      <Stack horizontal tokens={{ childrenGap: 12 }} wrap>
        <PrimaryButton
          iconProps={{ iconName: "Tablet" }}
          onClick={() => setModalOpen(true)}
          text="Open blocking modal"
        />
        <DefaultButton
          iconProps={{ iconName: "Move" }}
          onClick={() => setDraggableOpen(true)}
          text="Open draggable modeless modal"
        />
      </Stack>

      <Separator>Panel</Separator>
      <PrimaryButton
        iconProps={{ iconName: "OpenInNewWindow" }}
        onClick={openPanel}
        text="Open project panel"
        styles={{ root: { alignSelf: "flex-start" } }}
      />

      {/* ── Blocking Modal ───────────────────────────────────────────── */}
      <Modal
        titleAriaId={modalTitleId}
        isOpen={modalOpen}
        onDismiss={() => setModalOpen(false)}
        isBlocking
      >
        <Stack
          tokens={{ childrenGap: 12 }}
          styles={{ root: { padding: 24, minWidth: 480, maxWidth: 560 } }}
        >
          <Stack
            horizontal
            verticalAlign="center"
            horizontalAlign="space-between"
          >
            <Text
              id={modalTitleId}
              variant="xLarge"
              styles={{ root: { fontWeight: 600 } }}
            >
              Confirm action
            </Text>
            <IconButton
              iconProps={{ iconName: "Cancel" }}
              ariaLabel="Close modal"
              onClick={() => setModalOpen(false)}
            />
          </Stack>
          <Text>
            This is a Fluent UI v8 <code>Modal</code> with{" "}
            <code>isBlocking</code> set. It overlays the page with a scrim and
            traps focus until dismissed. Click outside or press Escape to
            close.
          </Text>
          <MessageBar messageBarType={MessageBarType.info} isMultiline={false}>
            Use this pattern for destructive confirmations or required
            decisions.
          </MessageBar>
          <Stack horizontal horizontalAlign="end" tokens={{ childrenGap: 8 }}>
            <DefaultButton text="Cancel" onClick={() => setModalOpen(false)} />
            <PrimaryButton
              text="Confirm"
              onClick={() => setModalOpen(false)}
            />
          </Stack>
        </Stack>
      </Modal>

      {/* ── Draggable Modeless Modal ──────────────────────────────────── */}
      <Modal
        titleAriaId={draggableTitleId}
        isOpen={draggableOpen}
        onDismiss={() => setDraggableOpen(false)}
        isBlocking={false}
        isModeless
        dragOptions={dragOptions}
      >
        <Stack styles={{ root: { minWidth: 420, maxWidth: 520 } }}>
          <Stack
            horizontal
            verticalAlign="center"
            horizontalAlign="space-between"
            className="modeless-modal-handle"
            styles={{
              root: {
                padding: "12px 16px",
                background: "#0078d4",
                color: "#fff",
                cursor: "move",
                userSelect: "none",
              },
            }}
          >
            <Text
              id={draggableTitleId}
              variant="large"
              styles={{ root: { fontWeight: 600, color: "#fff" } }}
            >
              Drag me by my title bar
            </Text>
            <IconButton
              iconProps={{ iconName: "Cancel" }}
              ariaLabel="Close modal"
              onClick={() => setDraggableOpen(false)}
              styles={{
                root: { color: "#fff" },
                rootHovered: {
                  background: "rgba(255,255,255,0.16)",
                  color: "#fff",
                },
                icon: { color: "#fff" },
              }}
            />
          </Stack>
          <Stack
            tokens={{ childrenGap: 12 }}
            styles={{ root: { padding: 20 } }}
          >
            <Text>
              This Modal is <strong>modeless</strong> (no backdrop, page stays
              interactive) and <strong>draggable</strong> via{" "}
              <code>dragOptions</code>. Click and drag the blue title bar to
              move it anywhere on screen.
            </Text>
            <Text variant="small" styles={{ root: { color: "#605e5c" } }}>
              Right-click the title bar for a Move / Close context menu.
              <br />
              <code>keepInBounds</code> stops it from leaving the viewport.
            </Text>
            <Stack
              horizontal
              horizontalAlign="end"
              tokens={{ childrenGap: 8 }}
            >
              <DefaultButton
                text="Close"
                onClick={() => setDraggableOpen(false)}
              />
            </Stack>
          </Stack>
        </Stack>
      </Modal>

      {/* ── Panel with confirm dismiss ────────────────────────────────── */}
      <Panel
        isOpen={panelOpen}
        onDismiss={attemptPanelDismiss}
        type={PanelType.medium}
        headerText="Edit project"
        closeButtonAriaLabel="Close panel"
        isFooterAtBottom
        onRenderHeader={(props, defaultRender) => (
          <Stack
            tokens={{ childrenGap: 4 }}
            styles={{ root: { padding: "0 24px", flex: 1 } }}
          >
            {defaultRender?.(props)}
            <Text variant="small" styles={{ root: { color: "#605e5c" } }}>
              Update metadata for this project. Closing with unsaved changes
              will prompt for confirmation.
            </Text>
          </Stack>
        )}
        onRenderFooterContent={() => (
          <Stack horizontal tokens={{ childrenGap: 8 }} verticalAlign="center">
            <PrimaryButton
              text="Save"
              onClick={savePanel}
              disabled={!form.name.trim()}
            />
            <DefaultButton
              text="Cancel"
              onClick={() => attemptPanelDismiss()}
            />
            {isDirty && (
              <Text
                variant="small"
                styles={{ root: { color: "#a4373a", marginLeft: 8 } }}
              >
                · Unsaved changes
              </Text>
            )}
          </Stack>
        )}
      >
        <Stack tokens={{ childrenGap: 20 }} styles={{ root: { marginTop: 8 } }}>
          {/* Section: Basics */}
          <Stack tokens={{ childrenGap: 12 }}>
            <Text variant="mediumPlus" styles={{ root: { fontWeight: 600 } }}>
              Basics
            </Text>
            <TextField
              label="Project name"
              placeholder="e.g. Aurora Redesign"
              value={form.name}
              onChange={(_, v) => update("name", v ?? "")}
              required
            />
            <TextField
              label="Description"
              placeholder="What is this project about?"
              value={form.description}
              onChange={(_, v) => update("description", v ?? "")}
              multiline
              rows={4}
              resizable={false}
            />
            <Dropdown
              label="Visibility"
              selectedKey={form.visibility}
              options={visibilityOptions}
              onChange={(_, option) =>
                update("visibility", option?.key as string)
              }
            />
            <Dropdown
              label="Linked repository"
              selectedKey={form.repo}
              options={repoOptions}
              onChange={(_, option) => update("repo", option?.key as string)}
            />
            <Toggle
              label="Notify team on save"
              inlineLabel
              checked={form.notifyTeam}
              onChange={(_, checked) => update("notifyTeam", !!checked)}
            />
          </Stack>

          <Separator />

          {/* Section: Schedule */}
          <Stack tokens={{ childrenGap: 12 }}>
            <Text variant="mediumPlus" styles={{ root: { fontWeight: 600 } }}>
              Schedule
            </Text>
            <DatePicker
              label="Start date"
              placeholder="Pick a start date…"
              value={form.startDate}
              onSelectDate={(d) => update("startDate", d ?? undefined)}
            />
            <DatePicker
              label="Target end date"
              placeholder="Pick an end date…"
              value={form.endDate}
              onSelectDate={(d) => update("endDate", d ?? undefined)}
            />
            <Toggle
              label="Send deadline reminders"
              inlineLabel
              checked={form.deadlineReminder}
              onChange={(_, checked) =>
                update("deadlineReminder", !!checked)
              }
            />
          </Stack>

          <Separator />

          {/* Section: Classification */}
          <Stack tokens={{ childrenGap: 12 }}>
            <Text variant="mediumPlus" styles={{ root: { fontWeight: 600 } }}>
              Classification
            </Text>
            <ChoiceGroup
              label="Category"
              selectedKey={form.category}
              options={categoryOptions}
              onChange={(_, option) =>
                update("category", option?.key ?? "design")
              }
            />
            <ChoiceGroup
              label="Priority"
              selectedKey={form.priority}
              options={priorityOptions}
              onChange={(_, option) =>
                update("priority", option?.key ?? "medium")
              }
            />
            <TextField
              label="Tags"
              placeholder="design, refresh, q2"
              value={form.tags}
              onChange={(_, v) => update("tags", v ?? "")}
              description="Comma-separated"
            />
          </Stack>

          <Separator />

          {/* Section: Team */}
          <Stack tokens={{ childrenGap: 12 }}>
            <Text variant="mediumPlus" styles={{ root: { fontWeight: 600 } }}>
              Team
            </Text>
            <TextField
              label="Project lead"
              placeholder="e.g. Annie Lindqvist"
              value={form.leadName}
              onChange={(_, v) => update("leadName", v ?? "")}
            />
            <Stack>
              <Label>Max members ({form.maxMembers})</Label>
              <Slider
                min={1}
                max={50}
                step={1}
                value={form.maxMembers}
                onChange={(value) => update("maxMembers", value)}
                showValue={false}
              />
            </Stack>
            <Stack>
              <Label>Budget allocation ({form.budget}%)</Label>
              <Slider
                min={0}
                max={100}
                step={5}
                value={form.budget}
                onChange={(value) => update("budget", value)}
                showValue={false}
              />
            </Stack>
          </Stack>

          <Separator />

          {/* Section: Permissions */}
          <Stack tokens={{ childrenGap: 12 }}>
            <Text variant="mediumPlus" styles={{ root: { fontWeight: 600 } }}>
              Permissions
            </Text>
            <Checkbox
              label="Enable analytics tracking"
              checked={form.enableAnalytics}
              onChange={(_, checked) =>
                update("enableAnalytics", !!checked)
              }
            />
            <Checkbox
              label="Allow comments"
              checked={form.allowComments}
              onChange={(_, checked) => update("allowComments", !!checked)}
            />
            <Checkbox
              label="Allow @ mentions"
              checked={form.allowMentions}
              onChange={(_, checked) => update("allowMentions", !!checked)}
            />
            <Checkbox
              label="Enable data export"
              checked={form.enableExport}
              onChange={(_, checked) => update("enableExport", !!checked)}
            />
            <Checkbox
              label="Enable webhooks"
              checked={form.enableWebhooks}
              onChange={(_, checked) => update("enableWebhooks", !!checked)}
            />
          </Stack>

          <Separator />

          {/* Section: Feedback */}
          <Stack tokens={{ childrenGap: 12 }}>
            <Text variant="mediumPlus" styles={{ root: { fontWeight: 600 } }}>
              Feedback
            </Text>
            <Stack>
              <Label>How is this project tracking?</Label>
              <Rating
                min={1}
                max={5}
                rating={form.rating}
                onChange={(_, value) => update("rating", value ?? 0)}
              />
            </Stack>
            <TextField
              label="Release notes"
              placeholder="What's new in this revision?"
              value={form.releaseNotes}
              onChange={(_, v) => update("releaseNotes", v ?? "")}
              multiline
              rows={6}
              resizable={false}
            />
          </Stack>

          <Separator />

          {/* Section: Danger zone */}
          <Stack tokens={{ childrenGap: 12 }}>
            <Text
              variant="mediumPlus"
              styles={{ root: { fontWeight: 600, color: "#a4373a" } }}
            >
              Danger zone
            </Text>
            <MessageBar messageBarType={MessageBarType.warning}>
              Archiving the project makes it read-only and removes it from
              active filters.
            </MessageBar>
            <Toggle
              label="Archive project"
              inlineLabel
              onText="Archived"
              offText="Active"
              checked={form.archive}
              onChange={(_, checked) => update("archive", !!checked)}
            />
            <Text variant="xSmall" styles={{ root: { color: "#605e5c" } }}>
              You can reopen the project from Settings → Archive at any time.
            </Text>
          </Stack>

          {/* Bottom padding so the last field never butts against the footer */}
          <div style={{ height: 8 }} />
        </Stack>
      </Panel>

      {/* ── Confirm-dismiss Dialog ────────────────────────────────────── */}
      <Dialog
        hidden={!confirmOpen}
        onDismiss={() => setConfirmOpen(false)}
        dialogContentProps={{
          type: DialogType.normal,
          title: "Discard unsaved changes?",
          subText:
            "You have unsaved edits in this panel. Closing now will lose them.",
        }}
        modalProps={{ isBlocking: true }}
      >
        <DialogFooter>
          <PrimaryButton text="Discard" onClick={discardAndClose} />
          <DefaultButton
            text="Keep editing"
            onClick={() => setConfirmOpen(false)}
          />
        </DialogFooter>
      </Dialog>
    </Stack>
  );
}
