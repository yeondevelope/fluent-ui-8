"use client";

import {
  Stack,
  Separator,
  Persona,
  PersonaSize,
  Facepile,
  OverflowButtonType,
  TooltipHost,
  DirectionalHint,
  Label,
  type IFacepilePersona,
  type IRenderFunction,
} from "@fluentui/react";

const facepilePersonas = [
  { personaName: "Annie Lindqvist", imageInitials: "AL" },
  { personaName: "Ted Randall", imageInitials: "TR" },
  { personaName: "Daisy Phillips", imageInitials: "DP" },
  { personaName: "Maor Sharett", imageInitials: "MS" },
  { personaName: "Pranav Krishnan", imageInitials: "PK" },
  { personaName: "Nina Tomova", imageInitials: "NT" },
  { personaName: "Rafael Ortiz", imageInitials: "RO" },
];

const renderCoinWithTooltip: IRenderFunction<IFacepilePersona> = (
  persona,
  defaultRender,
) => {
  if (!persona || !defaultRender) return null;
  return (
    <TooltipHost
      content={persona.personaName ?? ""}
      directionalHint={DirectionalHint.bottomCenter}
      id={`tt-${persona.personaName}`}
    >
      {defaultRender(persona)}
    </TooltipHost>
  );
};

export default function PeoplePage() {
  const visible = facepilePersonas.slice(0, 3);
  const overflow = facepilePersonas.slice(3);
  const overflowNames = overflow.map((p) => p.personaName).join(", ");

  return (
    <Stack tokens={{ childrenGap: 16 }} styles={{ root: { paddingTop: 16 } }}>
      <Persona
        text="Annie Lindqvist"
        secondaryText="Designer"
        tertiaryText="Available"
        size={PersonaSize.size72}
        imageInitials="AL"
      />
      <Persona
        text="Ted Randall"
        secondaryText="Engineer"
        tertiaryText="Away"
        size={PersonaSize.size56}
        imageInitials="TR"
      />
      <Persona
        text="Daisy Phillips"
        secondaryText="Product Manager"
        size={PersonaSize.size40}
        imageInitials="DP"
      />

      <Separator>Facepile (v8&apos;s AvatarGroup)</Separator>

      <Stack tokens={{ childrenGap: 4 }}>
        <Label>Basic — hover an avatar for a tooltip</Label>
        <Facepile
          personas={facepilePersonas.slice(0, 5)}
          personaSize={PersonaSize.size32}
          onRenderPersonaCoin={renderCoinWithTooltip}
          ariaDescription="Project members"
          ariaLabel="Project members facepile"
        />
      </Stack>

      <Stack tokens={{ childrenGap: 4 }}>
        <Label>Descriptive overflow — hover +N to see hidden names</Label>
        <Stack horizontal verticalAlign="center">
          <Facepile
            personas={visible}
            personaSize={PersonaSize.size32}
            onRenderPersonaCoin={renderCoinWithTooltip}
            ariaDescription="Visible project members"
          />
          <TooltipHost
            content={overflowNames}
            directionalHint={DirectionalHint.bottomCenter}
            id="tt-overflow-plus"
          >
            <button
              type="button"
              aria-label={`${overflow.length} more: ${overflowNames}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 32,
                height: 32,
                marginLeft: 2,
                padding: 0,
                borderRadius: "50%",
                border: "none",
                background: "#f3f2f1",
                color: "#323130",
                font: "inherit",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              +{overflow.length}
            </button>
          </TooltipHost>
        </Stack>
      </Stack>

      <Stack tokens={{ childrenGap: 4 }}>
        <Label>With add button (tooltips on avatars)</Label>
        <Facepile
          personas={facepilePersonas.slice(0, 4)}
          personaSize={PersonaSize.size32}
          onRenderPersonaCoin={renderCoinWithTooltip}
          showAddButton
          addButtonProps={{
            ariaLabel: "Add a new person",
            title: "Add a new person",
            onClick: () => alert("Add person clicked"),
          }}
        />
      </Stack>

      <Stack tokens={{ childrenGap: 4 }}>
        <Label>Larger (size 40) with downArrow overflow</Label>
        <Facepile
          personas={facepilePersonas.slice(0, 4)}
          overflowPersonas={facepilePersonas.slice(4)}
          overflowButtonType={OverflowButtonType.downArrow}
          personaSize={PersonaSize.size40}
          onRenderPersonaCoin={renderCoinWithTooltip}
          overflowButtonProps={{
            title: facepilePersonas
              .slice(4)
              .map((p) => p.personaName)
              .join(", "),
          }}
        />
      </Stack>
    </Stack>
  );
}
