import { ScriptOptions } from "botc-character-sheet";

interface NightSheetOptionsProps {
  options: ScriptOptions;
  onOptionChange: <K extends keyof ScriptOptions>(
    key: K,
    value: ScriptOptions[K],
  ) => void;
}

export function NightSheetOptions({
  options,
  onOptionChange,
}: NightSheetOptionsProps) {
  return (
    <>
      <div className="form-control">
        <label className="form-control-label" for="night-sheet-font-size">
          <span className="form-control-text">Font Size (in points)</span>
          <input
            id="night-sheet-font-size"
            type="number"
            min="8"
            max="14"
            step="0.1"
            value={options.nightSheetFontSizePoint}
            placeholder="Font Size (in points)"
            onChange={(val) =>
              onOptionChange(
                "nightSheetFontSizePoint",
                Number(val.currentTarget.value),
              )
            }
            className="text-input"
          />
        </label>
      </div>
      <div className="form-control">
        <label className="form-control-label" for="night-sheet-entry-gap">
          <span className="form-control-text">
            Gap between night entries (in mm)
          </span>
          <input
            id="night-sheet-entry-gap"
            type="number"
            min="1"
            max="10"
            step="0.1"
            value={options.nightSheetEntryGap}
            placeholder="Gap between night entries (in mm)"
            onChange={(val) =>
              onOptionChange(
                "nightSheetEntryGap",
                Number(val.currentTarget.value),
              )
            }
            className="text-input"
          />
        </label>
      </div>
    </>
  );
}
