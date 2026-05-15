"use client";

import { useState } from "react";
import {
  Stack,
  Separator,
  PrimaryButton,
  DefaultButton,
  TextField,
  Dropdown,
  Checkbox,
  Toggle,
  ChoiceGroup,
  SpinButton,
  Slider,
  DatePicker,
  Rating,
  ProgressIndicator,
  MessageBar,
  MessageBarType,
  Dialog,
  DialogType,
  DialogFooter,
  Label,
  type IDropdownOption,
  type IChoiceGroupOption,
} from "@fluentui/react";

const fruitOptions: IDropdownOption[] = [
  { key: "apple", text: "Apple" },
  { key: "banana", text: "Banana" },
  { key: "cherry", text: "Cherry" },
  { key: "durian", text: "Durian" },
];

const sizeOptions: IChoiceGroupOption[] = [
  { key: "S", text: "Small" },
  { key: "M", text: "Medium" },
  { key: "L", text: "Large" },
];

export default function FormPage() {
  const [name, setName] = useState("");
  const [fruit, setFruit] = useState<string | number | undefined>("apple");
  const [size, setSize] = useState<string | undefined>("M");
  const [subscribed, setSubscribed] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [rating, setRating] = useState(3);
  const [quantity, setQuantity] = useState(1);
  const [volume, setVolume] = useState(50);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDialogOpen(true);
    }, 900);
  };

  return (
    <Stack tokens={{ childrenGap: 16 }} styles={{ root: { paddingTop: 16 } }}>
      <MessageBar messageBarType={MessageBarType.success} isMultiline={false}>
        Fluent UI v8 is wired up and ready. Try the components below.
      </MessageBar>

      <TextField
        label="Your name"
        placeholder="e.g. Ada Lovelace"
        value={name}
        onChange={(_, v) => setName(v ?? "")}
        required
      />

      <Dropdown
        label="Favorite fruit"
        selectedKey={fruit}
        options={fruitOptions}
        onChange={(_, option) => setFruit(option?.key)}
        placeholder="Select a fruit"
      />

      <ChoiceGroup
        label="T-shirt size"
        selectedKey={size}
        options={sizeOptions}
        onChange={(_, option) => setSize(option?.key)}
      />

      <Stack horizontal tokens={{ childrenGap: 24 }} wrap>
        <SpinButton
          label="Quantity"
          value={String(quantity)}
          min={1}
          max={99}
          step={1}
          onChange={(_, value) => setQuantity(Number(value ?? 1))}
          styles={{ root: { width: 160 } }}
        />
        <Stack.Item grow>
          <Label>Volume</Label>
          <Slider
            min={0}
            max={100}
            value={volume}
            onChange={(value) => setVolume(value)}
            showValue
          />
        </Stack.Item>
      </Stack>

      <DatePicker label="Pick a date" placeholder="Select a date..." />

      <Stack horizontal tokens={{ childrenGap: 24 }} wrap>
        <Checkbox
          label="Subscribe to the newsletter"
          checked={subscribed}
          onChange={(_, checked) => setSubscribed(!!checked)}
        />
        <Toggle
          label="Push notifications"
          inlineLabel
          checked={notifications}
          onChange={(_, checked) => setNotifications(!!checked)}
        />
      </Stack>

      <Stack>
        <Label>How likely are you to recommend Fluent UI?</Label>
        <Rating
          min={1}
          max={5}
          rating={rating}
          onChange={(_, value) => setRating(value ?? 0)}
        />
      </Stack>

      <Separator />

      <Stack horizontal tokens={{ childrenGap: 12 }}>
        <PrimaryButton
          text={loading ? "Submitting…" : "Submit"}
          onClick={handleSubmit}
          disabled={loading || !name}
          iconProps={{ iconName: "Send" }}
        />
        <DefaultButton
          text="Reset"
          onClick={() => {
            setName("");
            setFruit("apple");
            setSize("M");
            setSubscribed(false);
            setNotifications(true);
            setRating(3);
            setQuantity(1);
            setVolume(50);
          }}
          iconProps={{ iconName: "Refresh" }}
        />
      </Stack>

      {loading && (
        <ProgressIndicator label="Submitting" description="Just a moment…" />
      )}

      <Dialog
        hidden={!dialogOpen}
        onDismiss={() => setDialogOpen(false)}
        dialogContentProps={{
          type: DialogType.normal,
          title: "Submission received",
          subText: name
            ? `Thanks, ${name}! Your preferences have been saved.`
            : "Your preferences have been saved.",
        }}
      >
        <DialogFooter>
          <PrimaryButton text="OK" onClick={() => setDialogOpen(false)} />
          <DefaultButton text="Cancel" onClick={() => setDialogOpen(false)} />
        </DialogFooter>
      </Dialog>
    </Stack>
  );
}
