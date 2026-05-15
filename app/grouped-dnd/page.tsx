"use client";

import { useMemo, useRef, useState } from "react";
import {
  DetailsList,
  DetailsRow,
  DetailsListLayoutMode,
  SelectionMode,
  Stack,
  Text,
  Icon,
  Link,
  DefaultButton,
  type IColumn,
  type IGroup,
  type IGroupHeaderProps,
  type IDetailsRowProps,
  type IRenderFunction,
} from "@fluentui/react";
import {
  documents,
  fileTypeIcon,
  parseSizeToMB,
  formatMB,
  type Document,
} from "../_lib/documents";

const seedSorted: Document[] = [...documents].sort((a, b) =>
  a.fileType.localeCompare(b.fileType),
);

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
    onRender: (item: Document) => (
      <Link data-selection-invoke underline>
        {item.name}
      </Link>
    ),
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
    key: "size",
    name: "Size",
    fieldName: "size",
    minWidth: 70,
    maxWidth: 100,
    isResizable: true,
  },
];

export default function GroupedDnDPage() {
  const [items, setItems] = useState<Document[]>(seedSorted);
  const [dragStatus, setDragStatus] = useState("");
  const draggedItem = useRef<Document | null>(null);

  const groups = useMemo<IGroup[]>(() => {
    return items.reduce<IGroup[]>((acc, item, idx) => {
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
  }, [items]);

  const groupTotalMb = (groupKey: string): number =>
    items
      .filter((d) => d.fileType === groupKey)
      .reduce((sum, d) => sum + parseSizeToMB(d.size), 0);

  const reorderOnto = (target: Document) => {
    const src = draggedItem.current;
    if (!src || src.key === target.key) return;
    const recategorized = src.fileType !== target.fileType;

    setItems((prev) => {
      const updated = recategorized
        ? { ...src, fileType: target.fileType }
        : src;
      const filtered = prev.filter((i) => i.key !== src.key);
      const targetIdx = filtered.findIndex((i) => i.key === target.key);
      if (targetIdx < 0) return prev;
      filtered.splice(targetIdx, 0, updated);
      return filtered;
    });

    setDragStatus(
      recategorized
        ? `Recategorized "${src.name}" → ${target.fileType}`
        : `Moved "${src.name}" within ${target.fileType}`,
    );
    window.setTimeout(() => setDragStatus(""), 1800);
  };

  const appendToGroup = (fileType: Document["fileType"]) => {
    const src = draggedItem.current;
    if (!src) return;
    const recategorized = src.fileType !== fileType;

    setItems((prev) => {
      const updated = recategorized ? { ...src, fileType } : src;
      const filtered = prev.filter((i) => i.key !== src.key);
      // Insert at the end of the target group (after the last item of that fileType)
      let insertAt = filtered.length;
      for (let i = filtered.length - 1; i >= 0; i--) {
        if (filtered[i].fileType === fileType) {
          insertAt = i + 1;
          break;
        }
        if (i === 0) insertAt = 0;
      }
      filtered.splice(insertAt, 0, updated);
      return filtered;
    });

    setDragStatus(
      recategorized
        ? `Recategorized "${src.name}" → ${fileType} (end of group)`
        : `Moved "${src.name}" to end of ${fileType}`,
    );
    window.setTimeout(() => setDragStatus(""), 1800);
  };

  const onRenderRow: IRenderFunction<IDetailsRowProps> = (props) => {
    if (!props) return null;
    const item = props.item as Document;

    return (
      <div
        draggable
        onDragStart={(e) => {
          e.dataTransfer.effectAllowed = "move";
          e.dataTransfer.setData("text/plain", item.key);
          draggedItem.current = item;
          setDragStatus(`Dragging "${item.name}"…`);
        }}
        onDragOver={(e) => {
          if (!draggedItem.current) return;
          e.preventDefault();
          e.dataTransfer.dropEffect = "move";
        }}
        onDragEnter={(e) => {
          const src = draggedItem.current;
          if (!src || src.key === item.key) return;
          const el = e.currentTarget as HTMLDivElement;
          const crossGroup = src.fileType !== item.fileType;
          el.style.backgroundColor = crossGroup ? "#fff4ce" : "#deecf9";
          el.style.boxShadow = `inset 0 2px 0 0 ${crossGroup ? "#ca5010" : "#0078d4"}`;
        }}
        onDragLeave={(e) => {
          const el = e.currentTarget as HTMLDivElement;
          el.style.backgroundColor = "";
          el.style.boxShadow = "";
        }}
        onDrop={(e) => {
          e.preventDefault();
          e.stopPropagation();
          const el = e.currentTarget as HTMLDivElement;
          el.style.backgroundColor = "";
          el.style.boxShadow = "";
          reorderOnto(item);
        }}
        onDragEnd={() => {
          draggedItem.current = null;
          setDragStatus("");
        }}
        style={{ cursor: "grab" }}
      >
        <DetailsRow {...props} />
      </div>
    );
  };

  return (
    <Stack tokens={{ childrenGap: 12 }} styles={{ root: { paddingTop: 16 } }}>
      <Stack
        horizontal
        horizontalAlign="space-between"
        verticalAlign="center"
      >
        <Text variant="small" styles={{ root: { color: "#605e5c" } }}>
          Within-group drops just reorder (blue). Cross-group drops
          re-categorize the file to the target group (orange). Dropping on a
          group header appends to the end of that group.
        </Text>
        <DefaultButton
          text="Reset"
          iconProps={{ iconName: "Refresh" }}
          onClick={() => setItems(seedSorted)}
        />
      </Stack>

      <Text
        variant="small"
        styles={{
          root: {
            color: dragStatus ? "#0078d4" : "#605e5c",
            fontWeight: dragStatus ? 600 : 400,
            minHeight: 18,
          },
        }}
      >
        {dragStatus || " "}
      </Text>

      <DetailsList
        items={items}
        groups={groups}
        columns={columns}
        setKey="grouped-dnd"
        getKey={(item: Document) => item.key}
        layoutMode={DetailsListLayoutMode.justified}
        selectionMode={SelectionMode.none}
        onRenderRow={onRenderRow}
        groupProps={{
          showEmptyGroups: false,
          onRenderHeader: (props?: IGroupHeaderProps) => {
            if (!props || !props.group) return null;
            const { group, onToggleCollapse } = props;
            const totalMb = groupTotalMb(group.key);
            return (
              <div
                onDragOver={(e) => {
                  if (!draggedItem.current) return;
                  e.preventDefault();
                  e.dataTransfer.dropEffect = "move";
                }}
                onDragEnter={(e) => {
                  if (!draggedItem.current) return;
                  (e.currentTarget as HTMLDivElement).style.background =
                    "#fff4ce";
                }}
                onDragLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background =
                    "#faf9f8";
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  (e.currentTarget as HTMLDivElement).style.background =
                    "#faf9f8";
                  appendToGroup(group.key as Document["fileType"]);
                }}
                onClick={() => onToggleCollapse?.(group)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 12px",
                  cursor: "pointer",
                  background: "#faf9f8",
                  borderTop: "1px solid #edebe9",
                  borderBottom: "1px solid #edebe9",
                  userSelect: "none",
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
                <Text
                  variant="mediumPlus"
                  styles={{ root: { fontWeight: 600 } }}
                >
                  {group.name}
                </Text>
                <Text variant="small" styles={{ root: { color: "#605e5c" } }}>
                  · {group.count} item{group.count === 1 ? "" : "s"}
                </Text>
                <span style={{ flex: 1 }} />
                <Text variant="small" styles={{ root: { color: "#605e5c" } }}>
                  {formatMB(totalMb)}
                </Text>
              </div>
            );
          },
        }}
      />

      <Text variant="xSmall" styles={{ root: { color: "#605e5c" } }}>
        Current order:{" "}
        {items.map((i) => `${i.name} [${i.fileType}]`).join(" · ")}
      </Text>
    </Stack>
  );
}
