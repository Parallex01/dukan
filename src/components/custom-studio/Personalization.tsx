"use client";

interface PersonalizationProps {
  enabled: boolean;
  label: string;
  maxLength: number;

  engraving: string;
  notes: string;

  onEngravingChange: (value: string) => void;
  onNotesChange: (value: string) => void;
}

export default function Personalization({
  enabled,
  label,
  maxLength,
  engraving,
  notes,
  onEngravingChange,
  onNotesChange,
}: PersonalizationProps) {
  return (
    <section
      className="
        border-b border-field-border
        py-8
      "
    >
      <h3
        className="
          font-display text-3xl
          text-field-green
        "
      >
        Make it yours.
      </h3>

      <p
        className="
          mt-2 text-sm
          leading-relaxed
          text-field-muted
        "
      >
        Personalize your equipment and
        specify any additional requirements.
      </p>

      {enabled && (
        <div className="mt-6">
          <div
            className="
              flex items-center
              justify-between gap-4
            "
          >
            <label
              htmlFor="studio-engraving"
              className="
                font-interface
                text-sm font-medium
                text-field-green
              "
            >
              {label}
            </label>

            <span
              className="
                font-mono text-xs
                text-field-muted
              "
            >
              {engraving.length}/{maxLength}
            </span>
          </div>

          <input
            id="studio-engraving"
            type="text"
            value={engraving}
            maxLength={maxLength}
            placeholder="Name or initials"
            onChange={(event) =>
              onEngravingChange(
                event.target.value
              )
            }
            className="
              mt-3 min-h-14 w-full
              border border-field-border
              bg-white px-4
              font-interface
              text-base text-field-green
              outline-none
              transition-colors
              placeholder:text-field-muted/60
              focus:border-field-green
            "
          />

          <p
            className="
              mt-2 text-xs
              text-field-muted
            "
          >
            Your engraving appears directly
            on the equipment preview.
          </p>
        </div>
      )}

      <div className="mt-7">
        <div
          className="
            flex items-center
            justify-between gap-4
          "
        >
          <label
            htmlFor="studio-notes"
            className="
              font-interface
              text-sm font-medium
              text-field-green
            "
          >
            Additional requirements
          </label>

          <span
            className="
              font-mono text-xs
              text-field-muted
            "
          >
            {notes.length}/1000
          </span>
        </div>

        <textarea
          id="studio-notes"
          rows={5}
          maxLength={1000}
          value={notes}
          placeholder="Describe any special dimensions, finishes or construction preferences..."
          onChange={(event) =>
            onNotesChange(event.target.value)
          }
          className="
            mt-3 w-full
            resize-y
            border border-field-border
            bg-white p-4
            text-sm leading-relaxed
            text-field-green
            outline-none
            transition-colors
            placeholder:text-field-muted/60
            focus:border-field-green
          "
        />

        <p
          className="
            mt-2 text-xs
            leading-relaxed
            text-field-muted
          "
        >
          Special requirements are included
          in your custom specification and
          would require manufacturer approval.
        </p>
      </div>
    </section>
  );
}