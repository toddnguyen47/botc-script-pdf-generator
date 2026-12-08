import { type CSSProperties } from "preact";
import {
  teamColours,
  normalizeColors,
  createGradient,
  // createOverlayBackground,
} from "../utils/colours";
import "./CharacterSheet.css";
import {
  CharacterNameReplacement,
  COLOR_DARK_BROWN,
  GroupedCharacters,
  Jinx,
  ScriptOptions,
} from "../types";
import { FabledOrLoric } from "../utils/fabledOrLoric";
import { JinxesAndSpecial } from "../components/JinxesAndSpecial";
import { CharacterSection } from "./CharacterSection";
import { PrintablePage } from "../components/PrintablePage";

interface CharacterSheetProps {
  title: string;
  author?: string;
  characters: GroupedCharacters;
  jinxes: Jinx[];
  fabledOrLoric?: FabledOrLoric[];
  bootleggerRules?: string[];
  options: ScriptOptions;
  characterNameReplacement: CharacterNameReplacement;
}

export function CharacterSheet({
  title,
  author,
  characters,
  jinxes = [],
  fabledOrLoric = [],
  bootleggerRules = [],
  options,
  characterNameReplacement,
}: CharacterSheetProps) {
  const {
    color,
    logo,
    showLogo,
    showTitle,
    showSwirls,
    includeMargins,
    solidTitle,
    iconScale,
    appearance,
    inlineJinxIcons,
    iconUrlTemplate,
    dimensions,
  } = options;
  const sections = [
    {
      key: "townsfolk",
      title: "Townsfolk",
      chars: characters.townsfolk,
      color: teamColours["townsfolk"],
    },
    {
      key: "outsider",
      title: "Outsiders",
      chars: characters.outsider,
      color: teamColours["outsider"],
    },
    {
      key: "minion",
      title: "Minions",
      chars: characters.minion,
      color: teamColours["minion"],
    },
    {
      key: "demon",
      title: "Demons",
      chars: characters.demon,
      color: teamColours["demon"],
    },
  ].filter((section) => section.chars.length > 0);

  const colors = normalizeColors(color);
  const gradient = createGradient(colors, 20);

  const appearanceClass =
    appearance !== "normal" ? `appearance-${appearance}` : "";
  const sheetClassName = ["character-sheet", appearanceClass]
    .filter(Boolean)
    .join(" ");
  const jinxesOrLoricExists = jinxes.length > 0 || fabledOrLoric.length > 0;
  const chosenColor = colors.length === 0 ? "#000" : colors[0];

  return (
    <PrintablePage dimensions={dimensions}>
      <div
        className={sheetClassName}
        id="character-sheet"
        style={
          {
            "--chosen-color": chosenColor,
            "--header-gradient": gradient,
            "--sidebar-width": options.teensy ? "10mm" : "15mm",
            "--title-font": options.titleStyle.font,
            "--title-font-size": `${options.titleStyle.fontSize}pt`,
            "--title-letter-spacing": `${options.titleStyle.letterSpacing}mm`,
            "--title-word-spacing": `${options.titleStyle.wordSpacing}mm`,
            "--title-line-height": `${options.titleStyle.lineHeight}mm`,
            "--title-margin-top": `${options.titleStyle.marginTop}mm`,
            "--title-margin-bottom": `${options.titleStyle.marginBottom}mm`,
            "--icon-scale": iconScale.toString(),
            "--character-sheet-font-size-step-percent":
              options.characterSheetFontSizeStepPercent,
            transform: includeMargins ? "scale(0.952)" : undefined,
          } as CSSProperties
        }
      >
        <img
          className="character-sheet-background"
          // src="/images/parchment_texture_a4_lightened.jpg"
        ></img>
        <div className="sheet-container">
          <div className="sheet-content">
            <Header
              showSwirls={showSwirls}
              showTitle={showTitle}
              title={title}
              author={author}
              logo={showLogo ? logo : undefined}
              solidHeader={solidTitle}
            />

            <div className="characters-grid">
              {sections.map((section, i) => (
                <>
                  <CharacterSection
                    key={section.key}
                    title={section.title.toUpperCase()}
                    characters={section.chars}
                    charNameColor={section.color}
                    useBlackForAbilityText={options.useBlackForAbilityText}
                    jinxes={jinxes}
                    allCharacters={[
                      ...characters.townsfolk,
                      ...characters.outsider,
                      ...characters.minion,
                      ...characters.demon,
                    ]}
                    inlineJinxIcons={inlineJinxIcons}
                    iconUrlTemplate={iconUrlTemplate}
                    characterNameReplacement={characterNameReplacement}
                  />
                  {i < sections.length - 1 && (
                    <img
                      src="/images/divider.png"
                      className="section-divider"
                    />
                  )}
                </>
              ))}
            </div>

            {jinxesOrLoricExists && (
              <img
                src="/images/divider.png"
                className="section-divider section-divider-solo"
              />
            )}

            <div className="sheet-footer-container">
              {jinxesOrLoricExists ? (
                <div className="section-title">J L F</div>
              ) : (
                // Need at least one character for section-title CSS to take effect
                <div className="section-title custom-hidden">J</div>
              )}

              <div className="sheet-footer-item-container">
                {jinxesOrLoricExists && (
                  <>
                    <JinxesAndSpecial
                      fabledAndLoric={fabledOrLoric}
                      jinxes={jinxes}
                      allCharacters={[
                        ...characters.townsfolk,
                        ...characters.outsider,
                        ...characters.minion,
                        ...characters.demon,
                      ]}
                      bootleggerRules={bootleggerRules}
                      iconUrlTemplate={iconUrlTemplate}
                      useBlackForAbilityText={options.useBlackForAbilityText}
                    />
                  </>
                )}

                <div className="sheet-footer-spacer"></div>

                <div className="sheet-footer">
                  <img
                    className="ccc-logo"
                    src="/images/ccc-parchment.png"
                    alt="Community Created Content"
                  />
                  <div
                    className="not-first-night"
                    style={{
                      ...(!options.useBlackForAbilityText && {
                        color: COLOR_DARK_BROWN,
                      }),
                    }}
                  >
                    <span className="asterisk">*</span>Not the first night
                  </div>
                  <div
                    className="author-credit"
                    style={{
                      ...(!options.useBlackForAbilityText && {
                        color: COLOR_DARK_BROWN,
                      }),
                    }}
                  >
                    <p>© Steven Medway bloodontheclocktower.com</p>
                    <p>Script template by John Forster ravenswoodstudio.xyz</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>{" "}
    </PrintablePage>
  );
}

function Header({
  showSwirls,
  showTitle,
  title,
  author,
  logo,
  // solidHeader = false,
}: {
  showSwirls: boolean;
  showTitle: boolean;
  title: string;
  author?: string;
  logo?: string;
  solidHeader?: boolean;
}) {
  // If showTitle is false and there's no logo and no swirls, hide header entirely
  if (!showTitle && !logo && !showSwirls) {
    return null;
  }

  return (
    <>
      <div className="sheet-header">
        {/* {showSwirls && (
          <img
            src="/images/black-swirl-divider.png"
            className="swirl-divider"
          ></img>
        )} */}

        {logo && <img className="script-logo" src={logo}></img>}
        <div
          className="sheet-header-text"
          // style={{
          //   mixBlendMode: solidHeader ? "normal" : "multiply",
          // }}
        >
          {showTitle && <span>{title}</span>}
          {author && (
            <>
              <span className="sheet-author">- by {author}</span>
            </>
          )}
        </div>
        {/* {showSwirls && (
          <img
            src="/images/black-swirl-divider.png"
            className="swirl-divider flip"
          ></img>
        )} */}
      </div>
      {/* {author && <div className="sheet-author">by {author}</div>} */}
    </>
  );
}
