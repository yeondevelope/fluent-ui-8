"use client";

import {
  Stack,
  Separator,
  ActivityItem,
  Link,
  Icon,
} from "@fluentui/react";

export default function ActivityPage() {
  return (
    <Stack tokens={{ childrenGap: 20 }} styles={{ root: { paddingTop: 16 } }}>
      <ActivityItem
        activityDescription={[
          <Link key="a1">Annie Lindqvist</Link>,
          <span key="a2"> commented on </span>,
          <Link key="a3">Annual report.docx</Link>,
        ]}
        activityPersonas={[{ imageInitials: "AL", text: "Annie Lindqvist" }]}
        comments={
          <span>
            “Numbers look great — can we add a chart for the regional breakdown
            before Friday?”
          </span>
        }
        timeStamp="2 hours ago"
      />

      <ActivityItem
        activityDescription={[
          <Link key="b1">Ted Randall</Link>,
          <span key="b2"> and </span>,
          <Link key="b3">Daisy Phillips</Link>,
          <span key="b4"> edited </span>,
          <Link key="b5">Q3 forecast.xlsx</Link>,
        ]}
        activityPersonas={[
          { imageInitials: "TR", text: "Ted Randall" },
          { imageInitials: "DP", text: "Daisy Phillips" },
        ]}
        timeStamp="Yesterday at 4:31 PM"
      />

      <ActivityItem
        activityDescription={[
          <Link key="c1">Daisy Phillips</Link>,
          <span key="c2"> shared </span>,
          <Link key="c3">Roadmap.pptx</Link>,
          <span key="c4"> with the design team</span>,
        ]}
        activityPersonas={[{ imageInitials: "DP", text: "Daisy Phillips" }]}
        comments="Heads up — slides 4–8 are still in draft."
        timeStamp="3 days ago"
      />

      <Separator>Compact</Separator>

      <ActivityItem
        isCompact
        activityDescription={[
          <Link key="d1">Annie Lindqvist</Link>,
          <span key="d2"> uploaded </span>,
          <Link key="d3">Onboarding.pdf</Link>,
        ]}
        activityPersonas={[{ imageInitials: "AL", text: "Annie Lindqvist" }]}
        timeStamp="Last week"
      />

      <ActivityItem
        isCompact
        activityIcon={<Icon iconName="Comment" />}
        activityDescription={[
          <Link key="e1">Ted Randall</Link>,
          <span key="e2"> left a comment on </span>,
          <Link key="e3">Brand assets.zip</Link>,
        ]}
        timeStamp="2 weeks ago"
      />

      <ActivityItem
        isCompact
        activityIcon={<Icon iconName="Trash" />}
        activityDescription={[
          <Link key="f1">System</Link>,
          <span key="f2"> archived </span>,
          <Link key="f3">Meeting notes.docx</Link>,
        ]}
        timeStamp="Last month"
      />
    </Stack>
  );
}
