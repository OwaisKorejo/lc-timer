export default function section(q) {
  const t = q.topic.toLowerCase(),
    s = q.question.toLowerCase();
  const environment = "Fertilisers, Pollution, Environment & Cycles";
  const innovation = "Innovation and Biotechnology in Agriculture";
  const classification = "Classification of Organisms";
  const plant = "Plant Physiology";
  const digestion = "Animal Physiology: Digestive System";
  const reproduction = "Animal Physiology: Reproductive Systems";
  const disease = "Animal Diseases";
  const grass = "Grassland";
  const dairy = "Dairy Cattle";
  const beef = "Beef Cattle";
  const crop = "Crop Production";
  if (
    /investigation|experiment|trial|survey|data|habitat study|food tests|forage testing|milk testing/.test(
      t,
    ) ||
    /controlled experiment|independent variable|dependent variable|control group|benedict|line transect|quantitative information|identifying trends/.test(
      s,
    )
  )
    return "Scientific Practices, Experiments & Investigations";
  if (/safety/.test(t) || /personal risks/.test(s)) return "Health & Safety";
  if (
    /technology|automation|robotic|virtual fencing|cow monitoring|machinery|equipment|fermentation|farm layout/.test(
      t,
    ) ||
    /harvesting machinery|genome editing/.test(s)
  )
    return innovation;
  if (/energy crops?|catch crops?/.test(t + " " + s))
    return "Energy & Catch Crops";
  if (
    /soil|rock|geology|weathering|peat|earthworm|organic matter|capillarity|infiltration|sedimentation|cation exchange|land characteristics/.test(
      t,
    ) ||
    /granite|acid soil|ground limestone/.test(s)
  )
    return "Soil Science";
  if (
    /fertiliser|pollution|carbon cycle|nutrient cycles|environment|slurry|manure|^nitro|nitrate|biodiversity|ecology|climate|emissions|water |farm nutrients|sustainab(?!le dairying)|^conservation$|organic farming|organic production/.test(
      t,
    ) ||
    /nitrification|hedge trimming/.test(s)
  )
    return environment;
  if (
    /genetic|inheritance|mitosis|cell division|cell biology|dihybrid|selective breeding|plant breeding|crop breeding/.test(
      t,
    ) ||
    /\b(alleles?|dominant|recessive|genotype|phenotype|hybrid vigour|inbreeding|heterozygous|homozygous|punnett|heritability|crossing-over)\b/.test(
      s,
    )
  )
    return "Genetics";
  if (
    /classification|identification|insect|fungi|microorganisms|^mammals/.test(
      t,
    ) ||
    /gramineae|zoospores/.test(s)
  )
    return classification;
  if (
    /^plant|^seed|^mineral uptake|flower|pollination|botany|germination|photosynthesis|transpiration|taproot|vegetative/.test(
      t,
    ) ||
    /photosynthesis|chloroplast|stomata|xylem|phloem|transpiration|greenhouse carbon dioxide/.test(
      s,
    )
  )
    return plant;
  if (
    /grass|grazing|silage|hay|pasture|sward|clover|reseeding|stocking rate|forage/.test(
      t,
    )
  )
    return grass;
  if (
    /crop|forestry|cereal|potato|barley|tillage|weed|pest|biological control|legume|tillering|certified seed/.test(
      t,
    )
  )
    return crop;
  if (
    /disease|health|immunity|parasite|hoose|fluke|biosecurity/.test(t) ||
    /lameness|mastitis|milk fever|liver fluke|ringworm|blackleg|pneumonia|grass tetany|active immunity/.test(
      s,
    )
  )
    return disease;
  if (
    /digestion|dentition|ruminant/.test(t) ||
    /\b(rumen|omasum|abomasum|reticulum|rumination|digestive|digestion|villi|incisors?)\b/.test(
      s,
    )
  )
    return digestion;
  if (
    /reproduc|fertility|calving|lambing/.test(t) ||
    /oestrus|ovulation|uterus|ovary|ovaries|testes|sperm|progesterone|artificial insemination|gestation|tail paint/.test(
      s,
    )
  )
    return reproduction;
  if (
    /physiology|anatomy|animal biology|respiration|circulation|endocrine|urinary|excretion/.test(
      t,
    )
  )
    return "Animal Physiology";
  if (/sheep|ewe|lamb/.test(t)) return "Sheep";
  if (/pig/.test(t)) return "Pigs";
  if (/dairy|milk|lactation/.test(t)) return dairy;
  if (/beef|suckler|weanling|carcase/.test(t)) return beef;
  if (/\b(pigs?|piglets?|sows?|gilts?|boars?|porcine|farrowing)\b/.test(s))
    return "Pigs";
  if (/\b(sheep|ewes?|lambs?|rams?|flock|lambing|ovine)\b/.test(s))
    return "Sheep";
  if (/beef|suckler|steer|bullock|aberdeen angus|finishing|carcase/.test(s))
    return beef;
  if (/milk|dairy|lactat|friesian|holstein/.test(s)) return dairy;
  if (/silage|pasture|grass|grazing|hay /.test(s)) return grass;
  if (/fertiliser|slurry|phosphate|pollution|emissions/.test(s))
    return environment;
  if (/plant|roots?|leaves|chlorophyll/.test(s)) return plant;
  if (/sowing|crop|barley|potato|wheat|cereal|forestry|shelter belt/.test(s))
    return crop;
  return "Animal Production";
}
