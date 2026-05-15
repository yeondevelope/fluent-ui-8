"use client";

import {
  Stack,
  Separator,
  MessageBar,
  MessageBarType,
  Spinner,
  SpinnerSize,
} from "@fluentui/react";

export default function FeedbackPage() {
  return (
    <Stack tokens={{ childrenGap: 12 }} styles={{ root: { paddingTop: 16 } }}>
      <MessageBar messageBarType={MessageBarType.info}>
        Informational message bar — useful for tips and hints.
      </MessageBar>
      <MessageBar messageBarType={MessageBarType.warning}>
        Warning message bar — heads up about something.
      </MessageBar>
      <MessageBar messageBarType={MessageBarType.severeWarning}>
        Severe warning — action recommended.
      </MessageBar>
      <MessageBar messageBarType={MessageBarType.error}>
        Error message bar — something went wrong.
      </MessageBar>

      <Separator>Loading states</Separator>
      <Stack
        horizontal
        tokens={{ childrenGap: 24 }}
        verticalAlign="center"
        wrap
      >
        <Spinner size={SpinnerSize.xSmall} label="xSmall" labelPosition="right" />
        <Spinner size={SpinnerSize.small} label="small" labelPosition="right" />
        <Spinner size={SpinnerSize.medium} label="medium" labelPosition="right" />
        <Spinner size={SpinnerSize.large} label="large" labelPosition="right" />
      </Stack>
    </Stack>
  );
}
