"use client";

import { useState } from "react";

import {
  Download,
  Save,
  Check,
  Copy,
  Trash2,
} from "lucide-react";

import {
  useCustomStudioStore,
} from "@/stores/custom-studio.store";

import type {
  EquipmentDefinition,
  EquipmentConfiguration,
} from "@/types/customization";

interface ConfigurationSummaryProps {
  equipment: EquipmentDefinition;
  configuration: EquipmentConfiguration;
  onLoad: (
    configuration: EquipmentConfiguration
  ) => void;
}

export default function ConfigurationSummary({
  equipment,
  configuration,
  onLoad,
}: ConfigurationSummaryProps) {
  const [designName, setDesignName] =
    useState("");

  const [feedback, setFeedback] =
    useState("");

  const savedConfigurations =
    useCustomStudioStore(
      (state) => state.savedConfigurations
    );

  const saveConfiguration =
    useCustomStudioStore(
      (state) => state.saveConfiguration
    );

  const removeConfiguration =
    useCustomStudioStore(
      (state) => state.removeConfiguration
    );

  const savedDesigns =
    savedConfigurations.filter(
      (item) =>
        item.configuration.equipment ===
        equipment.slug
    );

  const material = equipment.materials.find(
    (item) =>
      item.id === configuration.material
  );

  const colour = equipment.colours.find(
    (item) =>
      item.id === configuration.colour
  );

  const profile = equipment.profiles.find(
    (item) =>
      item.id === configuration.profile
  );

  const specifications = [
    ...equipment.dimensions.map(
      (dimension) => ({
        label: dimension.label,

        value: `${
          configuration.dimensions[
            dimension.id
          ] ?? dimension.defaultValue
        } ${dimension.unit}`,
      })
    ),

    {
      label: "Material",
      value: material?.name ?? "Not selected",
    },

    {
      label: "Colour",
      value: colour?.name ?? "Not selected",
    },

    {
      label: "Profile",
      value: profile?.name ?? "Not selected",
    },

    {
      label: "Engraving",
      value:
        configuration.engraving || "None",
    },
  ];

  function generateSpecification() {
    return [
      "GAMEON CUSTOM STUDIO",
      "Built for the pursuit.",
      "",
      "CUSTOM EQUIPMENT REQUEST",
      "",
      `Equipment: ${equipment.name}`,
      `Design: ${
        designName.trim() ||
        `Custom ${equipment.name}`
      }`,
      `Created: ${new Date().toLocaleDateString(
        "en-IN"
      )}`,
      "",
      "SPECIFICATIONS",
      "----------------------------------------",
      ...specifications.map(
        (item) =>
          `${item.label}: ${item.value}`
      ),
      "",
      "ADDITIONAL REQUIREMENTS",
      "----------------------------------------",
      configuration.notes ||
        "No additional requirements.",
      "",
      "REQUEST STATUS",
      "----------------------------------------",
      "Draft specification only.",
      "Subject to manufacturing feasibility,",
      "material availability and final quotation.",
      "",
      "No order or payment has been submitted.",
    ].join("\n");
  }

  function handleSave() {
    saveConfiguration(
      designName.trim() ||
        `Custom ${equipment.name}`,
      configuration
    );

    setFeedback("Configuration saved.");
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(
        generateSpecification()
      );

      setFeedback(
        "Specification copied to clipboard."
      );
    } catch {
      setFeedback(
        "Unable to copy. Use the download option."
      );
    }
  }

  function handleDownload() {
    const blob = new Blob(
      [generateSpecification()],
      {
        type: "text/plain;charset=utf-8",
      }
    );

    const url = URL.createObjectURL(blob);

    const link =
      document.createElement("a");

    link.href = url;

    link.download =
      `gameon-custom-${equipment.slug}.txt`;

    document.body.appendChild(link);

    link.click();

    link.remove();

    window.setTimeout(
      () => URL.revokeObjectURL(url),
      1000
    );

    setFeedback(
      "Specification download prepared."
    );
  }

  return (
    <section className="py-8">
      <h3
        className="
          font-display text-3xl
          text-field-green
        "
      >
        Your specification.
      </h3>

      <p
        className="
          mt-3 text-sm leading-relaxed
          text-field-muted
        "
      >
        Review your configuration before
        preparing a custom equipment request.
      </p>

      {/* Specification table */}

      <dl
        className="
          mt-6 border-t
          border-field-border
        "
      >
        {specifications.map((item) => (
          <div
            key={item.label}
            className="
              grid grid-cols-[1fr_1fr]
              gap-4 border-b
              border-field-border
              py-4 text-sm
            "
          >
            <dt className="text-field-muted">
              {item.label}
            </dt>

            <dd
              className="
                break-words text-right
                font-interface font-medium
                text-field-green
              "
            >
              {item.value}
            </dd>
          </div>
        ))}
      </dl>

      {configuration.notes && (
        <div
          className="
            mt-5 border border-field-border
            p-4
          "
        >
          <h4
            className="
              font-interface font-medium
              text-field-green
            "
          >
            Additional requirements
          </h4>

          <p
            className="
              mt-2 whitespace-pre-wrap
              break-words text-sm
              leading-relaxed
              text-field-muted
            "
          >
            {configuration.notes}
          </p>
        </div>
      )}

      {/* Save configuration */}

      <div className="mt-8">
        <label
          htmlFor="custom-design-name"
          className="
            font-interface text-sm
            font-medium text-field-green
          "
        >
          Name your design
        </label>

        <input
          id="custom-design-name"
          value={designName}
          maxLength={60}
          onChange={(event) =>
            setDesignName(event.target.value)
          }
          placeholder={`My ${equipment.name}`}
          className="
            mt-3 min-h-13 w-full
            border border-field-border
            px-4 text-sm outline-none
            focus:border-field-green
          "
        />
      </div>

      <div className="mt-4 space-y-3">
        <button
          type="button"
          onClick={handleSave}
          className="
            flex min-h-14 w-full
            items-center justify-center gap-3
            bg-field-green px-5
            font-interface font-medium
            text-white transition-colors
            hover:bg-field-burgundy
          "
        >
          <Save size={18} />

          Save configuration
        </button>

        <button
          type="button"
          onClick={handleDownload}
          className="
            flex min-h-14 w-full
            items-center justify-center gap-3
            border border-field-green
            px-5 font-interface font-medium
            text-field-green
            transition-colors
            hover:bg-field-green
            hover:text-white
          "
        >
          <Download size={18} />

          Download custom order request
        </button>

        <button
          type="button"
          onClick={handleCopy}
          className="
            flex min-h-12 w-full
            items-center justify-center gap-3
            border border-field-border
            font-interface text-sm
            text-field-green
            hover:border-field-green
          "
        >
          <Copy size={16} />

          Copy specification
        </button>
      </div>

      <div
        role="status"
        aria-live="polite"
        className="
          mt-4 min-h-6 text-sm
          text-field-green
        "
      >
        {feedback && (
          <span className="flex items-center gap-2">
            {feedback ===
              "Configuration saved." && (
              <Check size={16} />
            )}

            {feedback}
          </span>
        )}
      </div>

      {/* Saved designs */}

      {savedDesigns.length > 0 && (
        <div
          className="
            mt-8 border-t
            border-field-border pt-7
          "
        >
          <h4
            className="
              font-display text-2xl
              text-field-green
            "
          >
            Saved designs
          </h4>

          <div className="mt-4">
            {savedDesigns.map((item) => (
              <div
                key={item.id}
                className="
                  flex items-center
                  gap-3 border-b
                  border-field-border
                  py-4
                "
              >
                <div className="min-w-0 flex-1">
                  <p
                    className="
                      truncate font-interface
                      font-medium text-field-green
                    "
                  >
                    {item.name}
                  </p>

                  <p
                    className="
                      mt-1 text-xs
                      text-field-muted
                    "
                  >
                    {new Date(
                      item.createdAt
                    ).toLocaleDateString("en-IN")}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onLoad(item.configuration);
                    setDesignName(item.name);
                    setFeedback(
                      "Saved design loaded."
                    );
                  }}
                  className="
                    border border-field-border
                    px-4 py-2
                    font-interface text-sm
                    hover:border-field-green
                  "
                >
                  Load
                </button>

                <button
                  type="button"
                  aria-label={`Delete ${item.name}`}
                  onClick={() =>
                    removeConfiguration(item.id)
                  }
                  className="
                    p-2 text-field-muted
                    hover:text-field-burgundy
                  "
                >
                  <Trash2 size={17} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <p
        className="
          mt-7 text-xs leading-relaxed
          text-field-muted
        "
      >
        Custom specifications are indicative
        and subject to manufacturing approval.
        This demonstration does not submit
        orders or collect payments.
      </p>
    </section>
  );
}