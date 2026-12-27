const topics = new Map();
function group(label, aliases) {
  for (const topic of aliases.split("|")) topics.set(topic, label);
}
group(
  "Bacteria",
  "Bacteria|Bacterial cells|Bacterial structure|Bacterial structure and roles|Classification and microbes|Microbiology terminology|Microorganisms",
);
group(
  "Blood & Circulatory System",
  "Lymphatic system|Blood|Blood and lymph vessels|Cardiac cycle|Circulation|Heart|Heart anatomy|Heart health|Transport",
);
group(
  "Breathing System",
  "Breathing|Exercise and breathing|Gas exchange|Gas exchange and breathing|Homeostasis and breathing|Respiratory health",
);
group(
  "Cell Division",
  "Cancer|Cell cycle|Cell division|Growth|Meiosis|Mitosis",
);
group(
  "Cell Metabolism & Enzymes",
  "Catabolism|Cell metabolism|Enzyme action|Enzyme activity|Enzyme denaturation|Enzymes|Enzymes and pH|Metabolism|Metabolism and enzymes",
);
group(
  "Cell Structure",
  "Cell biology|Cell structure|Cells|Cells and organisation|Cells, tissues and organs|Human tissues|Magnification|Microscopy|Mitochondria|Organisation|Organisation of life|Plant cells|Plant microscopy|Tissues|Tissues and organs",
);
group(
  "Characteristics of Life",
  "Biological statements|Biological terminology|Biology concepts|Classification|Five kingdoms",
);
group(
  "Digestive System",
  "Alimentary canal|Dentition|Digestion|Digestive organs|Food processing|Gut health|Human dentition|Intestinal absorption|Large intestine|Lipid digestion",
);
group(
  "Ecology",
  "Animal ecology|Bat populations|Carbon cycle|Competition|Conservation|Consumers|Dragonflies|Ecological niches|Ecological relationships|Ecological terminology|Ecology|Food chains|Food webs|Irish squirrels|Lake ecology|Meerkat ecology|Nitrogen cycle|Nutrient cycles|Plant ecology|Pollution|Population and nutrient cycles|Population ecology|Predator and prey|Producers|Soil ecology|Trophic levels|Waste and pollution|Waste management|Water quality",
);
group(
  "Excretion & Thermoregulation",
  "Excretion|Excretion and kidneys|Homeostasis|Kidney and osmoregulation|Kidney function|Skin|Temperature regulation|Thermoregulation|Urinary system",
);
group("Experiment Questions", "Laboratory observations");
group(
  "Eye & Ear",
  "The ear|Balance|Ear and senses|Hearing|Hearing and vision|Sense organs|Senses|Sensory organs|The eye|Vision",
);
group(
  "Food & Food Tests",
  "Biomolecules|Carbohydrates|Fats|Food and nutrients|Food tests|Human nutrition|Lipids|Lipids and micronutrients|Lipids and nutrition|Minerals|Nutrition|Proteins|Vitamins",
);
group("Fungi", "Asexual reproduction|Fungal nutrition|Fungi|Yeast");
group(
  "Genetics, DNA & Evolution",
  "Adaptation|Adaptations|Chromosomes|Cystic fibrosis|DNA|DNA and RNA|DNA and proteins|DNA profiling|DNA structure|Evolution|Evolution and inheritance|Genetic code|Genetic engineering|Genetics|Independent assortment|Inheritance|Inheritance and selection|Linkage|Mutation|Nucleic acids|Nucleotides|Plant DNA|Protein synthesis|Squirrel inheritance|Transcription|Translation|Variation",
);
group(
  "Hormonal / Endocrine System",
  "Coordination|Diabetes and hormones|Endocrine system|Growth regulation and hormones|Hormones|Hormones and nerves",
);
group(
  "Human Reproduction",
  "Birth and lactation|Development|Early development|Embryology|Female reproductive anatomy|Fertilisation|Human development|Human reproduction|Male reproductive anatomy|Menstrual cycle|Pregnancy|Reproduction|Sexual reproduction",
);
group("Immune System", "Defence|Immunity");
group(
  "Movement Through Cell Membranes",
  "Cell transport|Membrane transport|Membranes and osmosis|Osmosis|Preservation|Turgor",
);
group(
  "Musculoskeletal System",
  "Arm movement|Joints|Joints and muscles|Musculoskeletal system|Skeleton|Skeleton and muscles",
);
group(
  "Nervous System",
  "Brain structure|Degenerative disease|Human responses|Nervous coordination|Nervous system|Neurons|Reflexes|Responses",
);
group(
  "Photosynthesis",
  "Carbon fixation|Chloroplasts|Photolysis|Photosynthesis",
);
group(
  "Plant Reproduction",
  "Flower reproduction|Flower structure|Flower structure and fertilisation|Flowering plant reproduction|Flowering plants|Flowers|Flowers and propagation|Germination|Plant propagation|Plant reproduction|Pollination|Propagation|Seed biology|Seed digestion|Seeds|Seeds and fruit|Vegetative propagation",
);
group(
  "Plant Responses",
  "Plant growth|Plant hormones|Plant responses|Regulation in plants|Tropisms",
);
group(
  "Plant Structure",
  "Leaf structure|Plant anatomy|Plant storage|Plant structure|Plant tissues|Roots and plant classification",
);
group("Plant Transport", "Plant transport|Water transport");
group("Protista", "Amoeba");
group("Respiration", "ATP and respiration|Cellular respiration|Respiration");
group("The Scientific Method", "Scientific method");
group(
  "The Study of an Ecosystem",
  "Ecological sampling|Ecological surveys|Ecology fieldwork|Field ecology|Field surveys|Identification keys|Population sampling|Sampling|Waste and ecological surveys",
);
group("Viruses", "Plant health|Viruses|Viruses and immunity");

export default function section(q) {
  const n = Number(q.ref.match(/^Q(\d+)/)?.[1]);
  // Section B moved from Q7–9 to Q8–10 on the adjusted papers.
  const first = q.year >= 2021 ? 8 : 7;
  if (q.year >= 2004 && n >= first && n < first + 3)
    return "Experiment Questions";
  const t = q.topic,
    s = q.question;
  if (
    t === "Ecology" &&
    /quadrat|transect|sampling|survey|capture.recapture|pooter|pitfall|fieldwork|abundance|percentage cover/i.test(
      s,
    )
  )
    return "The Study of an Ecosystem";
  if (
    t === "Respiration" &&
    /alveol|breath|lung|trachea|diaphragm|bronch|inhal|exhal|intercostal/i.test(
      s,
    )
  )
    return "Breathing System";
  if (
    /^(Reproduction|Sexual reproduction)$/.test(t) &&
    /flower|fruit|pollen|seed|germinat/i.test(s)
  )
    return "Plant Reproduction";
  if (
    /^(Responses|Growth regulation and hormones)$/.test(t) &&
    /plant|auxin|meristem|shoot|light|tropism|adverse|growing region/i.test(s)
  )
    return "Plant Responses";
  if (
    /^(Anatomy|Structure and function|Human health|Human physiology|Biological statements|Coordination|Microorganisms|Human responses)$/.test(
      t,
    )
  ) {
    if (/eye|ear\b|lens|retina|cochlea|eustachian/i.test(s)) return "Eye & Ear";
    if (/neuro|nervous system|spinal|synap|brain/i.test(s))
      return "Nervous System";
    if (/endocrine|hormone|adrenaline/i.test(s))
      return "Hormonal / Endocrine System";
    if (/lung/i.test(s)) return "Breathing System";
    if (/villus|intestine|bile|wholegrain/i.test(s)) return "Digestive System";
    if (/kidney|glomerul|sweat/i.test(s)) return "Excretion & Thermoregulation";
    if (/flower/i.test(s)) return "Plant Reproduction";
    if (/tuber|monocot/i.test(s)) return "Plant Structure";
    if (/marrow/i.test(s)) return "Musculoskeletal System";
    if (/vitamin/i.test(s)) return "Food & Food Tests";
    if (/sex-linked/i.test(s)) return "Genetics, DNA & Evolution";
    if (/virus|viral|influenza/i.test(s)) return "Viruses";
    if (/vaccin|immunity/i.test(s)) return "Immune System";
    if (/waste/i.test(s)) return "Ecology";
    if (/preserve/i.test(s)) return "Movement Through Cell Membranes";
    if (/yeast/i.test(s)) return "Fungi";
    if (/mitochondria|tissue culture/i.test(s)) return "Cell Structure";
  }
  return topics.get(t);
}
