"use client";

import {
  DetailsList,
  DetailsListLayoutMode,
  SelectionMode,
  Stack,
  Text,
  Icon,
  Link,
  type IColumn,
  type IGroup,
  type IGroupHeaderProps,
  type IDetailsFooterProps,
} from "@fluentui/react";
import {
  documents,
  fileTypeIcon,
  parseSizeToMB,
  formatMB,
  type Document,
} from "../_lib/documents";

const groupedItems: Document[] = [...documents].sort((a, b) =>
  a.fileType.localeCompare(b.fileType),
);

const groups: IGroup[] = groupedItems.reduce<IGroup[]>((acc, item, idx) => {
  const last = acc[acc.length - 1];
  if (last && last.key === item.fileType) {
    last.count += 1;
  } else {
    acc.push({
      key: item.fileType,
      name: `${item.fileType} files`,
      startIndex: idx,
      count: 1,
      level: 0,
    });
  }
  return acc;
}, []);

const groupSize = (groupKey: string): number =>
  groupedItems
    .filter((d) => d.fileType === groupKey)
    .reduce((sum, d) => sum + parseSizeToMB(d.size), 0);

const columns: IColumn[] = [
  {
    key: "fileType",
    name: "Type",
    iconName: "Page",
    isIconOnly: true,
    fieldName: "fileType",
    minWidth: 16,
    maxWidth: 16,
    onRender: (item: Document) => (
      <Icon
        iconName={fileTypeIcon[item.fileType]}
        title={item.fileType}
        ariaLabel={item.fileType}
        styles={{ root: { fontSize: 16 } }}
      />
    ),
  },
  {
    key: "name",
    name: "Name",
    fieldName: "name",
    minWidth: 180,
    maxWidth: 320,
    isRowHeader: true,
    isResizable: true,
    onRender: (item: Document) => <Link>{item.name}</Link>,
  },
  {
    key: "modifiedBy",
    name: "Modified by",
    fieldName: "modifiedBy",
    minWidth: 140,
    maxWidth: 200,
    isResizable: true,
  },
  {
    key: "modified",
    name: "Modified",
    fieldName: "modified",
    minWidth: 100,
    maxWidth: 160,
    isResizable: true,
  },
  {
    key: "size",
    name: "Size",
    fieldName: "size",
    minWidth: 70,
    maxWidth: 100,
    isResizable: true,
  },
];

export default function GroupedPage() {
  return (
    <Stack tokens={{ childrenGap: 12 }} styles={{ root: { paddingTop: 16 } }}>
      <Text variant="small" styles={{ root: { color: "#605e5c" } }}>
        Grouped by file type, with custom group headers and a custom footer.
      </Text>
      <DetailsList
        items={groupedItems}
        columns={columns}
        groups={groups}
        setKey="grouped-documents"
        getKey={(item: Document) => item.key}
        layoutMode={DetailsListLayoutMode.justified}
        selectionMode={SelectionMode.none}
        groupProps={{
          showEmptyGroups: false,
          onRenderHeader: (props?: IGroupHeaderProps) => {
            if (!props || !props.group) return null;
            const { group, onToggleCollapse } = props;
            const totalMb = groupSize(group.key);
            return (
              <Stack
                horizontal
                verticalAlign="center"
                tokens={{ childrenGap: 10 }}
                onClick={() => onToggleCollapse?.(group)}
                styles={{
                  root: {
                    padding: "8px 12px",
                    cursor: "pointer",
                    background: "#faf9f8",
                    borderTop: "1px solid #edebe9",
                    borderBottom: "1px solid #edebe9",
                    userSelect: "none",
                    selectors: { ":hover": { background: "#f3f2f1" } },
                  },
                }}
              >
                <Icon
                  iconName={group.isCollapsed ? "ChevronRight" : "ChevronDown"}
                  styles={{ root: { fontSize: 12, color: "#605e5c" } }}
                />
                <Icon
                  iconName={fileTypeIcon[group.key as Document["fileType"]]}
                  styles={{ root: { fontSize: 16 } }}
                />
                <Text variant="mediumPlus" styles={{ root: { fontWeight: 600 } }}>
                  {group.name}
                </Text>
                <Text variant="small" styles={{ root: { color: "#605e5c" } }}>
                  · {group.count} item{group.count === 1 ? "" : "s"}
                </Text>
                <Stack.Item grow>
                  <span />
                </Stack.Item>
                <Text variant="small" styles={{ root: { color: "#605e5c" } }}>
                  {formatMB(totalMb)}
                </Text>
              </Stack>
            );
          },
        }}
        onRenderDetailsFooter={(_props?: IDetailsFooterProps) => {
          const totalMb = groupedItems.reduce(
            (sum, d) => sum + parseSizeToMB(d.size),
            0,
          );
          return (
            <Stack
              horizontal
              horizontalAlign="space-between"
              verticalAlign="center"
              styles={{
                root: {
                  padding: "12px 16px",
                  background: "#faf9f8",
                  borderTop: "2px solid #edebe9",
                },
              }}
            >
              <Text variant="small" styles={{ root: { fontWeight: 600 } }}>
                {groupedItems.length} documents across {groups.length} groups
              </Text>
              <Text variant="small" styles={{ root: { color: "#605e5c" } }}>
                Total size {formatMB(totalMb)}
              </Text>
            </Stack>
          );
        }}
      />
    </Stack>
  );
}
