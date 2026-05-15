"use client";

import { useRef, useState } from "react";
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
  type IDetailsRowProps,
  type IRenderFunction,
} from "@fluentui/react";
import {
  documents,
  fileTypeIcon,
  type Document,
} from "../_lib/documents";

type ListId = "left" | "right";

const initialLeft = documents.slice(0, 3);
const initialRight = documents.slice(3);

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
    minWidth: 140,
    maxWidth: 240,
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
    minWidth: 100,
    maxWidth: 160,
    isResizable: true,
  },
];

export default function AcrossPage() {
  const [left, setLeft] = useState<Document[]>(initialLeft);
  const [right, setRight] = useState<Document[]>(initialRight);
  const [dragStatus, setDragStatus] = useState("");
  const draggedRef = useRef<{ item: Document; from: ListId } | null>(null);

  const moveToList = (
    src: Document,
    fromList: ListId,
    toList: ListId,
    targetItem: Document | null,
  ) => {
    if (fromList === toList) {
      if (!targetItem || src.key === targetItem.key) return;
      const setter = fromList === "left" ? setLeft : setRight;
      setter((prev) => {
        const insertIndex = prev.findIndex((i) => i.key === targetItem.key);
        if (insertIndex < 0) return prev;
        const filtered = prev.filter((i) => i.key !== src.key);
        filtered.splice(insertIndex, 0, src);
        return filtered;
      });
      return;
    }

    const removeFrom = fromList === "left" ? setLeft : setRight;
    const addTo = toList === "left" ? setLeft : setRight;
    removeFrom((prev) => prev.filter((i) => i.key !== src.key));
    addTo((prev) => {
      if (!targetItem) return [...prev, src];
      const insertIndex = prev.findIndex((i) => i.key === targetItem.key);
      const idx = insertIndex < 0 ? prev.length : insertIndex;
      const next = [...prev];
      next.splice(idx, 0, src);
      return next;
    });
  };

  const makeOnRenderRow = (
    listId: ListId,
  ): IRenderFunction<IDetailsRowProps> => {
    return (props) => {
      if (!props) return null;
      const item = props.item as Document;
      return (
        <div
          draggable
          onDragStart={(e) => {
            e.dataTransfer.effectAllowed = "move";
            e.dataTransfer.setData("text/plain", item.key);
            draggedRef.current = { item, from: listId };
            setDragStatus(`Dragging "${item.name}"…`);
          }}
          onDragOver={(e) => {
            if (!draggedRef.current) return;
            e.preventDefault();
            e.dataTransfer.dropEffect = "move";
          }}
          onDragEnter={(e) => {
            const drag = draggedRef.current;
            if (!drag) return;
            if (drag.item.key === item.key && drag.from === listId) return;
            const el = e.currentTarget as HTMLDivElement;
            el.style.backgroundColor =
              drag.from !== listId ? "#e6f7ed" : "#deecf9";
            el.style.boxShadow = "inset 0 2px 0 0 #0078d4";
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
            const drag = draggedRef.current;
            if (!drag) return;
            const action = drag.from === listId ? "Reordered" : "Moved";
            moveToList(drag.item, drag.from, listId, item);
            setDragStatus(
              `${action} "${drag.item.name}" → ${listId === "left" ? "Working set" : "Archive"}`,
            );
            window.setTimeout(() => setDragStatus(""), 1800);
          }}
          onDragEnd={() => {
            draggedRef.current = null;
            setDragStatus("");
          }}
          style={{ cursor: "grab" }}
        >
          <DetailsRow {...props} />
        </div>
      );
    };
  };

  const renderListPanel = (
    title: string,
    listItems: Document[],
    listId: ListId,
  ) => (
    <Stack.Item grow styles={{ root: { minWidth: 0, width: "50%" } }}>
      <Stack tokens={{ childrenGap: 6 }}>
        <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 8 }}>
          <Text variant="mediumPlus" styles={{ root: { fontWeight: 600 } }}>
            {title}
          </Text>
          <Text variant="small" styles={{ root: { color: "#605e5c" } }}>
            · {listItems.length} item{listItems.length === 1 ? "" : "s"}
          </Text>
        </Stack>
        <div
          onDragOver={(e) => {
            if (!draggedRef.current) return;
            e.preventDefault();
            e.dataTransfer.dropEffect = "move";
          }}
          onDrop={(e) => {
            e.preventDefault();
            const drag = draggedRef.current;
            if (!drag) return;
            if (drag.from === listId) return;
            moveToList(drag.item, drag.from, listId, null);
            setDragStatus(
              `Moved "${drag.item.name}" → ${listId === "left" ? "Working set" : "Archive"}`,
            );
            window.setTimeout(() => setDragStatus(""), 1800);
          }}
          style={{
            minHeight: 200,
            border: "1px dashed #c8c6c4",
            borderRadius: 4,
            padding: 4,
            background: "#fafafa",
          }}
        >
          {listItems.length === 0 ? (
            <Text
              variant="small"
              styles={{
                root: {
                  display: "block",
                  color: "#a19f9d",
                  padding: 40,
                  textAlign: "center",
                },
              }}
            >
              Drop items here
            </Text>
          ) : (
            <DetailsList
              items={listItems}
              columns={columns}
              setKey={listId}
              getKey={(i: Document) => i.key}
              layoutMode={DetailsListLayoutMode.justified}
              selectionMode={SelectionMode.none}
              onRenderRow={makeOnRenderRow(listId)}
            />
          )}
        </div>
      </Stack>
    </Stack.Item>
  );

  return (
    <Stack tokens={{ childrenGap: 12 }} styles={{ root: { paddingTop: 16 } }}>
      <Stack
        horizontal
        horizontalAlign="space-between"
        verticalAlign="center"
      >
        <Text variant="small" styles={{ root: { color: "#605e5c" } }}>
          Drag a row within a list to reorder, or across lists to transfer.
          Drop on empty space to append.
        </Text>
        <DefaultButton
          text="Reset"
          iconProps={{ iconName: "Refresh" }}
          onClick={() => {
            setLeft(initialLeft);
            setRight(initialRight);
          }}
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
        {dragStatus || " "}
      </Text>

      <Stack horizontal tokens={{ childrenGap: 16 }} verticalAlign="start">
        {renderListPanel("Working set", left, "left")}
        {renderListPanel("Archive", right, "right")}
      </Stack>
    </Stack>
  );
}
