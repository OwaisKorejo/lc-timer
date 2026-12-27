const groups = {
  Algorithms:
    "Algorithm complexity|Algorithm tracing|Binary search|Bubble sort|Check digits|Euler paths|Heuristics|Insertion sort|Iteration|Linear search|Quicksort|Recursion|Search algorithms|Searching|Selection sort|Sorting|Time complexity|Tracing algorithms|Weighted graphs",
  "Computational Thinking":
    "Abstraction|Matchstick strategies|Pattern recognition|Problem solving|Scheduling|Tracing permutations|Turing machines|Two-pile game",
  "Communication Protocols, World Wide Web & the Internet":
    "Client and server|Client-server networks|Cloud computing|Cybersecurity|Network protocols|Network security|Networking|Networks",
  "Computer Systems":
    "CPU registers|Computer architecture|Computer hardware|Computer performance|Hardware|Information systems|Memory|Memory management|Operating systems|Primary memory|Processor architecture|Processor cycle|Processor performance|Storage|System layers",
  "Computers & Society":
    "Algorithm fairness|Automation|Computers and society|Computing ethics|Data privacy|Digital divide|Digital government|Emerging technologies|Ethics|Online privacy|Social impact|Social media|Technology and society",
  "Data Analysis":
    "Data analytics|Data classification|Data cleaning|Data quality|Data validation|Validation",
  Databases: "Relational databases",
  "Data Representation":
    "Binary representation|Character encoding|Data modelling|Data types|Digital systems",
  "Digital & Analogue Input": "Digital signals",
  "Embedded Systems": "Control logic|Electronics",
  "History of Computing": "Computing history",
  "HTML & CSS": "HTML",
  JavaScript: "",
  "Logic Gates": "Boolean logic",
  "Machine Learning & Artificial Intelligence":
    "AI ethics|Artificial intelligence|Computer vision|Generative AI|Machine learning",
  "Modelling & Simulation":
    "Computational modelling|Computer modelling|Modelling|Simulation|State modelling",
  "Number Systems": "Binary|Binary numbers",
  "Pseudocode & Flowcharts": "Flowcharts|Pseudocode",
  Python:
    "Assignment|Control flow|Debugging|Eircode validation|Integer operators|Loop tracing|Loops|Selection|String processing|Trace tables|Tracing|Type conversion|Variables",
  "Software Design & Development":
    "Agile development|Boundary testing|Development lifecycle|Iterative design|Modular design|Programming errors|Programming languages|Programming vocabulary|Project management|Project planning|Software development|Software projects|Software teams|Software testing|Stakeholders|Systems analysis|Testing",
  "User Experience & User Interface":
    "Accessibility|Accessible design|Assistive technology|Interface design|Universal design|User interfaces|User-centred design|Web applications|Wireframes",
};
const sections = new Map();
for (const [label, aliases] of Object.entries(groups)) {
  for (const name of [label, ...aliases.split("|")])
    sections.set(name.toLowerCase(), label);
}

export default function section(q) {
  if (/040EV/.test(q.paper) || /^Python\b/i.test(q.topic)) return "Python";
  if (q.topic === "Data types" && /to decimal/.test(q.question))
    return "Number Systems";
  if (q.topic === "Digital systems" && /automation/.test(q.question))
    return "Computers & Society";
  if (q.topic === "Boolean logic" && /slicing/.test(q.question))
    return "Python";
  return sections.get(q.topic.toLowerCase()) || "Computational Thinking";
}
