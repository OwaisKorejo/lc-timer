const options = [
  "Global Interdependence",
  "Geoecology",
  "Culture & Identity",
  "Atmosphere & Ocean",
];

export default function section(q) {
  const t = q.topic.toLowerCase();
  const s = (q.ref + " " + q.question).toLowerCase();
  const n = q.year >= 2006 && Number(q.ref.match(/Q(\d+)/)?.[1]);
  const long =
    n &&
    /Q\d+\s*\(?[ABC]\b|^Part (Two|2) /i.test(q.ref) &&
    !/^(Short|Part (One|1)) /i.test(q.ref);
  if (q.level === "Higher" && n >= 13 && n <= 24)
    return "Option: " + options[Math.floor((n - 13) / 3)];
  if (/fieldwork|investigation/.test(t)) return "Project: Investigation";
  if (
    /aerial|photo|satellite|remote sensing/.test(t) ||
    /aerial photo|oblique photo/.test(s)
  )
    return "Aerial Photos";
  if (
    /^os |^map | map$| sketch$|grid |contour|spot height|ordnance|cross-section|elevation|route measurement|sketch map|straight-line|vertical relief|^aspect|^relief$/.test(
      t,
    ) ||
    /ordnance survey|grid reference|\bo\.?s\.? map/.test(s)
  )
    return "Mapwork";
  if (
    /statistic|\bgraph|percentage change| data$|indices|biomass shares/.test(
      t,
    ) ||
    /draw (a |an )?.{0,20}(graph|chart)/.test(s)
  )
    return "Tables & Graphs";
  if (/earthquake|seism|volcan|eruption|aftershock|hot spot/.test(t))
    return "Earthquakes & Volcanoes";
  if (
    /plate|tectonic|fault|fold|earth structure|ridge|subduction|mountain building|ocean crust|destructive (margins|boundaries)|sea-floor|mechanical layers/.test(
      t,
    )
  )
    return "Plate Tectonics";
  if (/karst|limestone|cave/.test(t)) return "Karst Regions";
  if (/glaci/.test(t)) return "Glaciation";
  if (
    /river|fluvial|waterfall|drainage|floodplain|rejuvenation|catchment|dam impact|base level/.test(
      t,
    )
  )
    return "Rivers";
  if (/coast|wave/.test(t)) return "The Sea";
  if (
    /rock|weathering|mass movement|bogburst|slope process|soil creep|basalt|geolog|lithology|metamorph|igneous|sediment|quarry|permeability/.test(
      t,
    )
  )
    return "Rocks, Weathering & Mass Movement";
  if (
    /weather|climate|temperature|rainfall|precipitation|wind rose|sunshine|synoptic|relief rain|maritime influence/.test(
      t,
    )
  )
    return "Weather & Climate";
  if (
    (long && n >= 4 && n <= 6) ||
    /region|paris basin|california|brazil|ireland sketch/.test(t) ||
    (!n && /region/.test(s))
  ) {
    const r = t + " " + s;
    if (
      /outside (of )?europe|non.europe|continent|brazil|india\b|california|usa\b|africa|asia|america/.test(
        r,
      )
    )
      return "Regions: Continental";
    if (
      /europe|paris|france|italy|spain|norway|sweden|britain|germany|netherlands|belgium|greece/.test(
        r,
      ) &&
      !/european union/.test(r)
    )
      return "Regions: European";
    if (
      /ireland|irish|dublin|munster|leinster|connacht|ulster/.test(r) &&
      !(long && n > 6)
    )
      return "Regions: Ireland";
    if (long && n >= 4 && n <= 6) return "Regional Geography";
  }
  if (
    /energy|renewable|electricity|fuel|solar|power|corrib gas|wind farm/.test(t)
  )
    return "Economic: Energy";
  if (
    /^eu\b|european union|brexit|eurozone|common agricultural|irish accession/.test(
      t,
    ) ||
    /\beu\b|european union/.test(s)
  )
    return "Economic: European Union";
  if (/multinational|globalisation|foreign investment/.test(t + " " + s))
    return "Economic: Multinationals & Globalisation";
  if (
    /pollution|emission|environment|waste|eutrophication|deforestation|greenhouse/.test(
      t,
    )
  )
    return "Economic: Environmental Impact";
  if (
    /^develop|aid\b|hdi|human development|fair trade|income difference/.test(
      t,
    ) ||
    /developing countr/.test(s)
  )
    return "Economic: Developing Economies";
  if (/land.use|land use/.test(t)) return "Urban Land Uses";
  if (
    /urban|cities|city|traffic|housing|settlement|town|central place|lagos|metropolitan/.test(
      t,
    )
  )
    return "Human: Urban Geography";
  if (
    /population|migration|age |ageing|birth|census|demograph|dependency|natural (change|increase)|life expectancy|asylum|density/.test(
      t,
    )
  )
    return "Human: Population";
  if (long && n >= 7) return n <= 9 ? "Elective: Economic" : "Elective: Human";
  if (
    /region|core and periphery/.test(t) &&
    !/econom|industr|trade|agricultur|tourism|manufactur/.test(s)
  )
    return "Regional Geography";
  if (
    /landform|process|erosion|physical|earth|lake|isostasy|landscape|water cycle|peneplanation|hydraulic|hazard|ocean depth/.test(
      t,
    ) ||
    (long && n <= 3)
  )
    return "Physical Geography";
  if (/soil|biome|rainforest|desertification/.test(t))
    return "Option: Geoecology";
  if (
    /\bcultur|multicultur|religion|language|identity|gaeltacht|political|stateless/.test(
      t,
    )
  )
    return "Option: Culture & Identity";
  if (
    /map|sketch|site|location|road identification|seasonal evidence/.test(t) &&
    !/industr|factory/.test(t)
  )
    return "Mapwork";
  return "Elective: Economic";
}
