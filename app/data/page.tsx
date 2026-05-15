"use client";

import { useMemo, useRef, useState } from "react";
import {
  DetailsList,
  DetailsRow,
  DetailsListLayoutMode,
  SelectionMode,
  Selection,
  TextField,
  Stack,
  Text,
  Icon,
  Link,
  DefaultButton,
  type IColumn,
  type IDetailsRowProps,
  type IRenderFunction,
} from "@fluentui/react";
import {
  documents as seedDocuments,
  fileTypeIcon,
  type Document,
} from "../_lib/documents";

export default function DataPage() {
  const [items, setItems] = useState<Document[]>(seedDocuments);
  const [filter, setFilter] = useState("");
  const [selectedCount, setSelectedCount] = useState(0);
  const [dragStatus, setDragStatus] = useState<string>("");

  const draggedItem = useRef<Document | null>(null);

  const selection = useMemo(() => {
    const s: Selection = new Selection({
      onSelectionChanged: () => setSelectedCount(s.getSelectedCount()),
    });
    return s;
  }, []);

  const filteredItems = useMemo(() => {
    const needle = filter.trim().toLowerCase();
    if (!needle) return items;
    return items.filter(
      (d) =>
        d.name.toLowerCase().includes(needle) ||
        d.modifiedBy.toLowerCase().includes(needle),
    );
  }, [filter, items]);

  const isFiltered = filter.trim().length > 0;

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

  const reorder = (sourceKey: string, targetKey: string) => {
    if (sourceKey === targetKey) return;
    setItems((prev) => {
      const insertIndex = prev.findIndex((i) => i.key === targetKey);
      if (insertIndex < 0) return prev;
      const sourceItem = prev.find((i) => i.key === sourceKey);
      if (!sourceItem) return prev;
      const filtered = prev.filter((i) => i.key !== sourceKey);
      filtered.splice(insertIndex, 0, sourceItem);
      return filtered;
    });
  };

  // Native HTML5 drag-and-drop on a wrapping div via onRenderRow.
  // Bypasses Fluent's DragDropHelper entirely — works at the DOM level so
  // it is unaffected by any React-version event-system quirks.
  const onRenderRow: IRenderFunction<IDetailsRowProps> = (props) => {
    if (!props) return null;
    const item = props.item as Document;

    return (
      <div
        draggable={!isFiltered}
        onDragStart={(e) => {
          if (isFiltered) {
            e.preventDefault();
            return;
          }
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
          el.style.backgroundColor = "#deecf9";
          el.style.boxShadow = "inset 0 2px 0 0 #0078d4";
        }}
        onDragLeave={(e) => {
          const el = e.currentTarget as HTMLDivElement;
          el.style.backgroundColor = "";
          el.style.boxShadow = "";
        }}
        onDrop={(e) => {
          e.preventDefault();
          const el = e.currentTarget as HTMLDivElement;
          el.style.backgroundColor = "";
          el.style.boxShadow = "";
          const src = draggedItem.current;
          if (!src || src.key === item.key) return;
          reorder(src.key, item.key);
          setDragStatus(`Moved "${src.name}" to "${item.name}" position`);
          window.setTimeout(() => setDragStatus(""), 1500);
        }}
        onDragEnd={() => {
          draggedItem.current = null;
          setDragStatus("");
        }}
        style={{ cursor: isFiltered ? "default" : "grab" }}
      >
        <DetailsRow {...props} />
      </div>
    );
  };

  return (
    <Stack tokens={{ childrenGap: 12 }} styles={{ root: { paddingTop: 16 } }}>
      <Stack horizontal verticalAlign="end" tokens={{ childrenGap: 12 }}>
        <Stack.Item grow>
          <TextField
            label="Filter"
            placeholder="Filter by name or owner…"
            value={filter}
            onChange={(_, v) => setFilter(v ?? "")}
            iconProps={{ iconName: "Filter" }}
          />
        </Stack.Item>
        <DefaultButton
          text="Clear selection"
          disabled={selectedCount === 0}
          iconProps={{ iconName: "Clear" }}
          onClick={() => selection.setAllSelected(false)}
        />
        <DefaultButton
          text="Reset order"
          iconProps={{ iconName: "Refresh" }}
          onClick={() => setItems(seedDocuments)}
        />
      </Stack>

      <Stack
        horizontal
        horizontalAlign="space-between"
        verticalAlign="center"
      >
        <Text variant="small" styles={{ root: { color: "#605e5c" } }}>
          {selectedCount === 0
            ? `${filteredItems.length} item${filteredItems.length === 1 ? "" : "s"}`
            : `${selectedCount} of ${filteredItems.length} selected`}
        </Text>
        <Text
          variant="small"
          styles={{
            root: {
              color: dragStatus ? "#0078d4" : "#605e5c",
              fontWeight: dragStatus ? 600 : 400,
            },
          }}
        >
          {dragStatus ||
            (isFiltered
              ? "Reorder disabled while filtering"
              : "Drag a row to reorder")}
        </Text>
      </Stack>

      <DetailsList
        items={filteredItems}
        columns={columns}
        setKey="documents"
        getKey={(item: Document) => item.key}
        layoutMode={DetailsListLayoutMode.justified}
        selection={selection}
        selectionMode={SelectionMode.multiple}
        selectionPreservedOnEmptyClick
        onRenderRow={onRenderRow}
        ariaLabelForSelectionColumn="Toggle selection"
        ariaLabelForSelectAllCheckbox="Toggle selection for all items"
        checkButtonAriaLabel="Select row"
      />

      <Text variant="xSmall" styles={{ root: { color: "#605e5c" } }}>
        Current order: {items.map((i) => i.name).join(" · ")}
      </Text>
    </Stack>
  );
}
