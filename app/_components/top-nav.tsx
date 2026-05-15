"use client";

import { useRouter, usePathname } from "next/navigation";
import { Pivot, PivotItem, Stack, Text, Persona, PersonaSize } from "@fluentui/react";

const tabs = [
  { key: "form", text: "Form", path: "/form" },
  { key: "data", text: "Data", path: "/data" },
  { key: "across", text: "Across", path: "/across" },
  { key: "grouped", text: "Grouped", path: "/grouped" },
  { key: "grouped-dnd", text: "Grouped DnD", path: "/grouped-dnd" },
  { key: "feedback", text: "Feedback", path: "/feedback" },
  { key: "people", text: "People", path: "/people" },
  { key: "activity", text: "Activity", path: "/activity" },
  { key: "overlays", text: "Overlays", path: "/overlays" },
  { key: "charts", text: "Charts", path: "/charts" },
];

export function TopNav() {
  const router = useRouter();
  const pathname = usePathname();

  // /layouts is a fullscreen Microsoft-style app shell — hide the playground nav there.
  if (pathname === "/layouts" || pathname.startsWith("/layouts/")) {
    return null;
  }

  const active =
    tabs.find((t) => pathname === t.path || pathname.startsWith(`${t.path}/`))
      ?.key ?? "form";

  return (
    <Stack
      tokens={{ childrenGap: 16 }}
      styles={{
        root: {
          maxWidth: 1040,
          width: "100%",
          margin: "0 auto",
          padding: "24px 24px 0",
        },
      }}
    >
      <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 16 }}>
        <Persona
          text="Fluent UI"
          secondaryText="v8 · Next.js demo"
          size={PersonaSize.size48}
          imageInitials="FU"
        />
        <Stack.Item grow>
          <Text variant="xLargePlus" block>
            Fluent UI 8 playground
          </Text>
          <Text variant="small" styles={{ root: { color: "#605e5c" } }}>
            Each tab is its own route — pick one to explore.
          </Text>
        </Stack.Item>
      </Stack>

      <Pivot
        aria-label="Sections"
        selectedKey={active}
        onLinkClick={(item) => {
          const tab = tabs.find((t) => t.key === item?.props.itemKey);
          if (tab) router.push(tab.path);
        }}
      >
        {tabs.map((t) => (
          <PivotItem key={t.key} itemKey={t.key} headerText={t.text} />
        ))}
      </Pivot>
    </Stack>
  );
}
