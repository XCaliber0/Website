// Mock data for Alex Chen — Mechanical Engineering Portfolio
// All content is placeholder and intended to be swapped with real data later.

export const profile = {
  name: "Akira Gopal",
  initials: "AG",
  logoImage:
    "https://customer-assets.emergentagent.com/job_tech-portfolio-hub-30/artifacts/vdrqlegp_Epsilon.webp",
  title: "Mechanical Engineer",
  tagline: "Solve what matters, build what lasts.",
  school: "University of Connecticut",
  college: "College of Engineering",
  classYear: "Class of 2026",
  location: "Storrs, Connecticut",
  email: "akira.gopal@uconn.edu",
  phone: "+1 (555) 0142",
  summary:
    "Mechanical engineer working at the intersection of innovation, design, and art — channeling curiosity into things that move, hold, and mean something. I care about the craft behind the calculation, and about building work that lasts beyond the brief.",
  socials: [
    { label: "LinkedIn", href: "#" },
    { label: "GitHub", href: "#" },
    { label: "GrabCAD", href: "#" },
  ],
  workspaceImage:
    "https://images.unsplash.com/photo-1586868538513-51335a0c5337",
  blueprintImage:
    "https://images.unsplash.com/photo-1769147339214-076740872485",
};

export const values = [
  {
    title: "First-Principles Thinking",
    body:
      "I break problems down to physics, geometry, and constraints — then build back up. No hand-waving, no cargo-culting prior solutions.",
  },
  {
    title: "Build To Test",
    body:
      "Prototypes teach you what spreadsheets can't. I move quickly between CAD, FEA, and the shop floor to close the loop on assumptions.",
  },
  {
    title: "Designed for Manufacturing",
    body:
      "Tolerances, fixturing, and assembly sequence are first-class citizens of every drawing I release.",
  },
  {
    title: "Quiet Craftsmanship",
    body:
      "Good engineering is invisible. I sweat the details others don't see so the system simply works.",
  },
];

export const skills = {
  cad: ["SolidWorks", "Siemens NX", "Fusion 360", "Onshape", "AutoCAD"],
  analysis: ["ANSYS Mechanical", "Abaqus", "MATLAB / Simulink", "Hand calcs"],
  manufacturing: ["GD&T (ASME Y14.5)", "CNC Machining", "Sheet Metal", "Injection Molding", "DFM/DFA"],
  programming: ["Python", "C++", "LabVIEW", "Git"],
  domains: ["Robotics", "Thermal Systems", "Mechatronics", "Test Engineering"],
};

export const experience = [
  {
    company: "Vector Robotics",
    role: "Mechanical Engineer II",
    period: "2023 — Present",
    location: "San Francisco, CA",
    bullets: [
      "Lead mechanical design of a 6-DOF collaborative arm; took two subsystems from concept to DVT.",
      "Reduced harmonic drive backlash by 38% through redesigned preload stack and tolerance study.",
      "Owned vendor relationships across 3 contract manufacturers in NA and APAC.",
    ],
  },
  {
    company: "Halcyon Aerospace",
    role: "Mechanical Engineer I",
    period: "2021 — 2023",
    location: "Los Angeles, CA",
    bullets: [
      "Designed and qualified a brushless actuator for a sounding-rocket fin control system.",
      "Built thermal-vacuum test rig that cut characterization time from 2 weeks to 3 days.",
      "Authored 40+ engineering drawings released into PLM with zero ECN rework.",
    ],
  },
  {
    company: "UC Berkeley — Hybrid Rocket Lab",
    role: "Undergraduate Researcher",
    period: "2019 — 2021",
    location: "Berkeley, CA",
    bullets: [
      "Co-authored a paper on regression rates of paraffin-based hybrid rocket fuels.",
      "Designed and fabricated a 500 lbf thrust test stand with load-cell DAQ.",
    ],
  },
];

export const education = [
  {
    school: "University of California, Berkeley",
    degree: "M.S., Mechanical Engineering",
    period: "2020 — 2021",
    detail: "Concentration in Controls & Dynamics. GPA: 3.92/4.0.",
  },
  {
    school: "University of California, Berkeley",
    degree: "B.S., Mechanical Engineering",
    period: "2016 — 2020",
    detail: "Minor in Computer Science. Tau Beta Pi honor society.",
  },
];

export const certifications = [
  "ASME GD&T Professional — Senior Level (GDTP-S)",
  "SolidWorks Certified Professional (CSWP)",
  "OSHA 10 — General Industry",
];

export const projects = [
  {
    slug: "project-1",
    name: "Project 1",
    subtitle: "Precision CAD-Driven Assembly",
    summary:
      "Placeholder for a precision mechanical assembly featuring detailed CAD modeling, tolerance stack-ups, and design-for-manufacturing analysis.",
    role: "Lead Mechanical Engineer",
    timeline: "Q1 2024 — Q3 2024",
    team: "Solo design, 2 manufacturing partners",
    cover: "https://images.unsplash.com/photo-1600869009498-8d429f88d4f5",
    tags: ["CAD", "GD&T", "DFM"],
    problem:
      "Placeholder problem statement. Describe the engineering challenge, constraints, and why the existing approach was insufficient.",
    approach: [
      "Defined functional requirements and translated them into a tolerance budget.",
      "Iterated on three concept architectures and down-selected via weighted decision matrix.",
      "Released a fully-toleranced drawing package and validated with first-article inspection.",
    ],
    outcomes: [
      "Met all functional KPIs on the first prototype build.",
      "Cut assembly time by ~30% versus the reference design.",
      "Released a clean drawing package with zero downstream ECNs in the first 90 days.",
    ],
    stack: ["SolidWorks", "GD&T", "FEA", "CMM Inspection"],
  },
  {
    slug: "project-2",
    name: "Project 2",
    subtitle: "Robotic Arm & Motion Control",
    summary:
      "Placeholder for a robotics project covering kinematics, actuator selection, and embedded motion control on a multi-axis arm.",
    role: "Mechanical & Controls",
    timeline: "Q3 2023 — Q2 2024",
    team: "Cross-functional team of 5",
    cover: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a",
    tags: ["Robotics", "Mechatronics", "Controls"],
    problem:
      "Placeholder problem statement. Describe the motion-control challenge, payload envelope, and accuracy requirements.",
    approach: [
      "Built a forward/inverse kinematics model and validated with a desktop mock-up.",
      "Selected harmonic drives and BLDC actuators against a torque-speed budget.",
      "Tuned cascaded PID loops on a real-time controller and characterized end-effector repeatability.",
    ],
    outcomes: [
      "Achieved sub-100 µm end-effector repeatability over the working envelope.",
      "Reduced settle time by 22% through feed-forward compensation.",
      "Demoed live to stakeholders at the program design review.",
    ],
    stack: ["NX", "MATLAB/Simulink", "C++", "ROS 2"],
  },
  {
    slug: "project-3",
    name: "Project 3",
    subtitle: "Thermal & Turbomachinery Study",
    summary:
      "Placeholder for a thermal-fluids project: turbine blade analysis, heat-transfer modeling, and rig-based validation.",
    role: "Thermal Systems Engineer",
    timeline: "Q4 2022 — Q2 2023",
    team: "Team of 3",
    cover: "https://images.unsplash.com/photo-1645418093090-e6f8497aecbd",
    tags: ["Thermal", "CFD", "Test"],
    problem:
      "Placeholder problem statement. Describe the heat-transfer regime, performance gap, and validation strategy.",
    approach: [
      "Developed a 1-D lumped-parameter model and a 3-D conjugate heat-transfer simulation.",
      "Designed a flow-through test rig with instrumented thermocouples and pressure taps.",
      "Correlated rig data against simulation and updated material properties.",
    ],
    outcomes: [
      "Closed the model-to-test gap to within 4% across the operating envelope.",
      "Identified a hot-spot that drove a redesign of the cooling-channel geometry.",
      "Authored a technical memo adopted as the program reference for thermal margin.",
    ],
    stack: ["ANSYS Fluent", "MATLAB", "LabVIEW", "Hand calcs"],
  },
  {
    slug: "project-4",
    name: "Project 4",
    subtitle: "CNC Manufacturing & Process Design",
    summary:
      "Placeholder for a manufacturing engineering project focused on CNC process design, fixturing, and yield improvement.",
    role: "Manufacturing Engineer",
    timeline: "Q1 2022 — Q3 2022",
    team: "Shop-floor team of 6",
    cover: "https://images.unsplash.com/photo-1713371398485-7bde1bde9def",
    tags: ["Manufacturing", "DFM", "Yield"],
    problem:
      "Placeholder problem statement. Describe the yield issue, cycle-time pressure, or quality escape that drove the work.",
    approach: [
      "Mapped the value stream and isolated the top three contributors to scrap.",
      "Designed a modular fixture and updated CAM toolpaths for a critical bracket family.",
      "Implemented an in-process probing routine to catch drift before it reached final inspection.",
    ],
    outcomes: [
      "Lifted first-pass yield from 86% to 97% on the target part family.",
      "Cut machine cycle time by 18% through optimized toolpaths and fixturing.",
      "Documented the new process in a standard work instruction for the shop.",
    ],
    stack: ["Fusion 360 CAM", "GD&T", "SPC", "Mastercam"],
  },
];
