const skill = "1. Learning and Improving Skill & Technique";
const demands = "2. Physical & Psychological Demands of Performance";
const roles = "3. Structures, Strategies, Roles & Conventions";
const planning = "4. Planning for Optimum Performance";
const promotion = "5. Promoting Physical Activity";
const ethics = "6. Ethics & Fair Play";
const inclusion = "7. Physical Activity & Inclusion";
const media = "8. Technology, Media & Sport";
const gender = "9. Gender & Physical Activity";
const business = "Business & Enterprise in Physical Activity & Sport";

const groups = {
  [skill]: [
    "Biomechanics",
    "Body levers",
    "Effective practice",
    "Levers",
    "Movement economy",
    "Movement mechanics",
    "Newton’s laws",
    "Planes of movement",
    "Practice",
    "Practice methods",
    "Rowing mechanics",
    "Skill acquisition",
    "Skill analysis",
    "Skill and activity",
    "Skill characteristics",
    "Skill classification",
    "Skill development",
    "Skill practice",
    "Skilled performance",
    "Speed and time",
    "Sport skills",
    "Track kinematics",
  ],
  [demands]: [
    "Aerobic energy",
    "Agility",
    "Body types",
    "Coaching feedback",
    "Concentration",
    "Confidence",
    "Cross-training",
    "Dietary supplements",
    "Endurance",
    "Endurance nutrition",
    "Energy systems",
    "FITT",
    "Feedback",
    "Fitness and agility",
    "Fitness categories",
    "Fitness components",
    "Fitness testing",
    "Fitness training",
    "Flexibility",
    "Gymnastics fitness",
    "Health and fitness",
    "Health-related fitness",
    "Hydration",
    "Mental preparation",
    "Motivation",
    "Muscular fitness",
    "Nutrition",
    "Performance anxiety",
    "Performance demands",
    "Performance fitness",
    "Periodisation",
    "Power training",
    "Recovery",
    "Recovery nutrition",
    "Rowing energy systems",
    "Rowing preparation",
    "Session planning",
    "Sport anxiety",
    "Sport psychology",
    "Sports drinks",
    "Sports nutrition",
    "Sports psychology",
    "Sports supplements",
    "Supplements",
    "Training methods",
    "Training principles",
  ],
  [roles]: [
    "Basketball defence",
    "Basketball strategy",
    "Coaching",
    "Coaching communication",
    "Communication",
    "Competition officials",
    "Competition tactics",
    "Conflict management",
    "Equipment",
    "Event organisation",
    "Event safety",
    "First aid",
    "Injury management",
    "Officiating",
    "Overtraining",
    "Refereeing",
    "Roles in sport",
    "Rules and scoring",
    "Rules of sport",
    "Safe participation",
    "Safety",
    "Scoring",
    "Session structure",
    "Sport roles",
    "Sport safety",
    "Sport tactics",
    "Sports injuries",
    "Strategy",
    "Tactical decisions",
    "Tactics",
    "Warm-up",
  ],
  [planning]: [
    "Aesthetic performance",
    "Artistic performance",
    "Competition planning",
    "Goal setting",
    "Gymnastics",
    "Gymnastics case study",
    "Model performance",
    "Performance analysis",
    "Performance factors",
    "Personal performance",
  ],
  [promotion]: [
    "Active ageing",
    "Activity and wellbeing",
    "Activity monitoring",
    "Activity promotion",
    "Activity surveys",
    "Adolescent wellbeing",
    "Athlete development",
    "Community participation",
    "Concepts of activity",
    "Economic benefits",
    "Elite performance",
    "Governing bodies",
    "Grassroots development",
    "Gymnastics participation",
    "Leadership",
    "Lifelong activity",
    "Lifelong participation",
    "Local participation",
    "Mass participation",
    "National policy",
    "Outdoor activities",
    "Participation",
    "Participation and safety",
    "Participation barriers",
    "Participation data",
    "Participation factors",
    "Participation motives",
    "Participation policy",
    "Participation promotion",
    "Participation research",
    "Participation supports",
    "Physical activity",
    "Physical activity concepts",
    "Public policy",
    "School participation",
    "Social wellbeing",
    "Sport and society",
    "Sport economics",
    "Sports funding",
    "Sports organisations",
    "Youth participation",
  ],
  [ethics]: [
    "Anti-doping",
    "Anti-doping and recovery",
    "Anti-doping rules",
    "Doping consequences",
    "Doping data",
    "Drug risks",
    "Ethical practice",
    "Ethics",
    "Ethics in soccer",
    "Fair play",
    "Sport ethics",
    "Sports conduct",
    "Sports ethics",
    "Sports integrity",
    "Therapeutic exemptions",
  ],
  [inclusion]: [
    "Adapted activity",
    "Discrimination",
    "Equity",
    "Inclusion",
    "Inclusive PE",
    "Inclusive participation",
  ],
  [media]: [
    "Assistive technology",
    "Basketball spectators",
    "Coaching technology",
    "GPS analysis",
    "Media and sport",
    "Media coverage",
    "Officiating technology",
    "Performance technology",
    "Spectator appeal",
    "Spectator technology",
    "Sports media",
    "Sports technology",
    "Technology in sport",
  ],
  [gender]: [
    "Body image",
    "Gender and media",
    "Gender and participation",
    "Gender and sport",
    "Hegemony",
    "Media and participation",
    "Social regulation",
    "Sport and media",
  ],
  [business]: [
    "Advertising",
    "Athlete sponsorship",
    "Business opportunities",
    "Commercial sport",
    "Commercialisation",
    "Merchandising",
    "Sponsorship",
    "Sport tourism",
    "Sports advertising",
    "Sports business",
    "Sports enterprise",
    "Sports marketing",
    "Sports tourism",
    "Youth sponsorship",
  ],
};
const byTopic = new Map(
  Object.entries(groups).flatMap(([name, topics]) =>
    topics.map((t) => [t, name]),
  ),
);

export default function section(q) {
  const { topic, question } = q;
  // Some case-study parts share a topic but assess different learning outcomes.
  switch (topic) {
    case "Sport and society":
      if (/regulation|body norms/.test(question)) return gender;
      if (/rules|referee/.test(question)) return roles;
      if (/coverage|spectator|media/.test(question)) return media;
      break;
    case "Participation":
    case "Participation barriers":
    case "Gymnastics participation":
      if (/disabilit|adapted|stepped access|older adults|women/.test(question))
        return inclusion;
      if (/girls|boys/.test(question)) return gender;
      break;
    case "Participation and safety":
      if (/protective/.test(question)) return roles;
      break;
    case "Performance analysis":
      if (/role models/.test(question)) return promotion;
      if (/femininity/.test(question)) return gender;
      break;
    case "Basketball spectators":
      if (/attire/.test(question)) return roles;
      if (/psychological/.test(question)) return demands;
      break;
    case "Anti-doping and recovery":
      if (/recovery/.test(question)) return demands;
      break;
    case "Training principles":
    case "Recovery":
    case "Rowing preparation":
      if (/overtraining|cool.down/.test(question)) return roles;
      break;
    case "Coaching communication":
      if (/effective practice/.test(question)) return skill;
      break;
    case "Motivation":
      if (/technologies/.test(question)) return media;
      break;
    case "Skill and activity":
      if (/concepts/.test(question)) return promotion;
      break;
    case "Governing bodies":
      if (/sponsorship/.test(question)) return business;
      break;
    case "Technology in sport":
      if (/female|woman/.test(question)) return gender;
      break;
    case "Gender and sport":
      if (/developments/.test(question)) return inclusion;
      break;
  }
  return byTopic.get(topic);
}
