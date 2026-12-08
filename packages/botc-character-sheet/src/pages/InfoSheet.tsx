import { BottomTrimSheet } from "../components/BottomTrimSheet";
import { PlayerCount } from "../components/PlayerCount";
import {
  COLOR_DARK_BROWN,
  NightOrderEntry,
  ResolvedCharacter,
  ScriptOptions,
} from "../types";
import { FabledOrLoric } from "../utils/fabledOrLoric";
import { getImageSrc } from "../utils/nightOrder";
import "./InfoSheet.css";

type InfoSheetProps = {
  title: string;
  firstNightOrder: NightOrderEntry[];
  otherNightOrder: NightOrderEntry[];
  jinxes: {
    characters: [ResolvedCharacter, ResolvedCharacter];
    text: string;
  }[];
  fabledOrLoric?: FabledOrLoric[];
  bootleggerRules?: string[];
  travellers?: ResolvedCharacter[];
  options: ScriptOptions;
};

export const InfoSheet = ({
  title,
  firstNightOrder,
  otherNightOrder,
  jinxes,
  fabledOrLoric,
  bootleggerRules,
  travellers,
  options,
}: InfoSheetProps) => {
  const { displayNightOrder, displayPlayerCounts, iconUrlTemplate } = options;
  return (
    <>
      <BottomTrimSheet options={options}>
        <div className="info-sheet-heading">
          <div className="script-title">{title}</div>
        </div>
        <div
          className="info-sheet-content"
          style={{
            ...(!options.useBlackForAbilityText && {
              color: COLOR_DARK_BROWN,
            }),
          }}
        >
          {displayNightOrder && !!firstNightOrder?.length && (
            <>
              <div className="info-sheet-section-title">First Night</div>
              <div className="info-sheet-section">
                <div className="icon-row">
                  {firstNightOrder.map((item) => (
                    <img
                      src={getImageSrc(item, iconUrlTemplate)}
                      className="icon"
                    ></img>
                  ))}
                </div>
              </div>
            </>
          )}
          {displayNightOrder && !!otherNightOrder?.length && (
            <>
              <div className="info-sheet-section-title">Other Nights</div>
              <div className="info-sheet-section">
                <div className="icon-row">
                  {otherNightOrder.map((item) => (
                    <img
                      src={getImageSrc(item, iconUrlTemplate)}
                      className="icon"
                    ></img>
                  ))}
                </div>
              </div>
            </>
          )}

          {!!fabledOrLoric?.length && (
            <>
              <div className="info-sheet-section-title">Fabled & Loric</div>
              <div className="info-sheet-section">
                {fabledOrLoric?.map((entry) => (
                  <div className="info-fabled-loric-entry">
                    <img
                      src={entry.image}
                      alt={entry.name}
                      className="icon"
                    ></img>
                    <div className="info-fabled-loric-text">
                      <p className="info-fabled-loric-name">{entry.name}</p>
                      <p className="info-fabled-loric-note">{entry.note}</p>
                      {entry.name.toLowerCase() === "bootlegger" &&
                        bootleggerRules?.map((rule, i) => (
                          <p
                            key={`bootlegger-rule-${i}`}
                            className="info-fabled-loric-note"
                          >
                            {rule}
                          </p>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {!!jinxes?.length && (
            <>
              <div className="info-sheet-section-title">Jinxes</div>
              <div className="info-sheet-section">
                {jinxes?.map((jinx) => (
                  <div className="info-jinx-entry">
                    <img
                      src={getImageSrc(jinx.characters[0], iconUrlTemplate)}
                      alt={jinx.text}
                      className="icon"
                    ></img>
                    <img
                      src={getImageSrc(jinx.characters[1], iconUrlTemplate)}
                      alt={jinx.text}
                      className="icon"
                    ></img>
                    <div className="info-jinx-text">
                      <p className="info-jinx-name">
                        {jinx.characters[0].name} & {jinx.characters[1].name}
                      </p>
                      <p className="info-jinx-note">{jinx.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {!!travellers?.length && (
            <>
              <div className="info-sheet-section-title">
                Recommended Travellers
              </div>
              <div className="info-sheet-section">
                {travellers?.map((entry) => (
                  <div className="info-fabled-loric-entry">
                    <img
                      src={getImageSrc(entry, iconUrlTemplate)}
                      alt={entry.name}
                      className="icon"
                    ></img>
                    <div className="info-fabled-loric-text">
                      <p className="info-fabled-loric-name">{entry.name}</p>
                      <p className="info-fabled-loric-note">{entry.ability}</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {displayPlayerCounts && (
            <>
              <div className="info-sheet-section-title">
                Base Character Counts
              </div>
              <div className="info-sheet-section">
                <PlayerCount background={false} />
              </div>
            </>
          )}
        </div>
      </BottomTrimSheet>
    </>
  );
};
