import language from "./language.mjs";
import accounting from "./accounting.mjs";
import agricultural_economics from "./agricultural_economics.mjs";
import agricultural_science from "./agricultural_science.mjs";
import ancient_greek from "./ancient_greek.mjs";
import applied_mathematics from "./applied_mathematics.mjs";
import arabic from "./arabic.mjs";
import art from "./art.mjs";
import biology from "./biology.mjs";
import business from "./business.mjs";
import chemistry from "./chemistry.mjs";
import classical_studies from "./classical_studies.mjs";
import computer_science from "./computer_science.mjs";
import construction_studies from "./construction_studies.mjs";
import design_communication_graphics from "./design_communication_graphics.mjs";
import economics from "./economics.mjs";
import engineering from "./engineering.mjs";
import english from "./english.mjs";
import french from "./french.mjs";
import geography from "./geography.mjs";
import german from "./german.mjs";
import hebrew_studies from "./hebrew_studies.mjs";
import history from "./history.mjs";
import history_early_modern from "./history_early_modern.mjs";
import home_economics_s_s from "./home_economics_s_s.mjs";
import irish from "./irish.mjs";
import italian from "./italian.mjs";
import japanese from "./japanese.mjs";
import latin from "./latin.mjs";
import link_modules from "./link_modules.mjs";
import mandarin_chinese from "./mandarin_chinese.mjs";
import mathematics from "./mathematics.mjs";
import music from "./music.mjs";
import physical_education from "./physical_education.mjs";
import physics from "./physics.mjs";
import physics_chemistry from "./physics_chemistry.mjs";
import politics_and_society from "./politics_and_society.mjs";
import religious_education from "./religious_education.mjs";
import russian from "./russian.mjs";
import spanish from "./spanish.mjs";
import technical_drawing from "./technical_drawing.mjs";
import technology from "./technology.mjs";

const sections = {
  Accounting: accounting,
  "Agricultural Economics": agricultural_economics,
  "Agricultural Science": agricultural_science,
  "Ancient Greek": ancient_greek,
  "Applied Mathematics": applied_mathematics,
  Arabic: arabic,
  Art: art,
  Biology: biology,
  Bulgarian: language,
  Business: business,
  Chemistry: chemistry,
  "Classical Studies": classical_studies,
  "Computer Science": computer_science,
  "Construction Studies": construction_studies,
  Croatian: language,
  Czech: language,
  Danish: language,
  "Design & Communication Graphics": design_communication_graphics,
  Dutch: language,
  Economics: economics,
  Engineering: engineering,
  English: english,
  Estonian: language,
  Finnish: language,
  French: french,
  Geography: geography,
  German: german,
  "Hebrew Studies": hebrew_studies,
  History: history,
  "History (Early Modern)": history_early_modern,
  "Home Economics S & S": home_economics_s_s,
  Hungarian: language,
  Irish: irish,
  Italian: italian,
  Japanese: japanese,
  Latin: latin,
  Latvian: language,
  "Link Modules": link_modules,
  Lithuanian: language,
  Maltese: language,
  "Mandarin Chinese": mandarin_chinese,
  Mathematics: mathematics,
  "Modern Greek": language,
  Music: music,
  "Physical Education": physical_education,
  Physics: physics,
  "Physics & Chemistry": physics_chemistry,
  Polish: language,
  "Politics and Society": politics_and_society,
  Portuguese: language,
  "Religious Education": religious_education,
  Romanian: language,
  Russian: russian,
  Slovakian: language,
  Slovenian: language,
  Spanish: spanish,
  Swedish: language,
  "Technical Drawing": technical_drawing,
  Technology: technology,
  Ukrainian: language,
};

export function sectionFor(q) {
  return sections[q.subject](q);
}
