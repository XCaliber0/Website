// Mock data for Akira Gopal — Mechanical Engineering Portfolio

export const profile = {
  name: "Akira Gopal",
  initials: "AG",
  logoImage:
    "https://customer-assets.emergentagent.com/job_tech-portfolio-hub-30/artifacts/vdrqlegp_Epsilon.webp",
  huskyLogo: `${process.env.PUBLIC_URL}/uconn-husky.png`,
  headshot: `${process.env.PUBLIC_URL}/akira-headshot.jpeg`,
  title: "Mechanical Engineer",
  tagline: "Solve what matters, build what lasts.",
  school: "University of Connecticut",
  college: "College of Engineering",
  classYear: "Class of 2028",
  location: "Hartford County, Connecticut",
  email: "akira.gopal@uconn.edu",
  phone: "+1 (555) 0142",
  summary:
    "Mechanical engineer working at the intersection of innovation, design, and art — channeling curiosity into things that move, hold, and mean something. I care about the craft behind the calculation, and about building work that lasts beyond the brief.",
  resumeUrl:
    "https://customer-assets.emergentagent.com/job_tech-portfolio-hub-30/artifacts/06a37hec_Akira%20Gopal%20Resume.docx.pdf",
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
      "I break down abstract problems into physics and geometry, where my mind works best. Every complex idea stems from simple origins, and that's where I take them on.",
  },
  {
    title: "Build To Test",
    body:
      "Prototypes teach you what spreadsheets can't. I focus on practical applications rather than theoretical, moving between CAD, FEA, and the shop floor to see through every step of the process.",
  },
  {
    title: "Designed for Manufacturing",
    body:
      "Good designs work on screen. Great designs work on the shop floor. I keep manufacturing in mind from the first sketch.",
  },
  {
    title: "Quiet Craftsmanship",
    body:
      "Good engineering is invisible. I work the details that go unseen so the system works seamlessly.",
  },
];

export const skills = {
  cad: ["SolidWorks", "Siemens NX", "Fusion 360", "Onshape", "AutoCAD"],
  analysis: ["ANSYS Mechanical", "MATLAB / Simulink", "Hand calcs"],
  manufacturing: ["GD&T (ASME Y14.5)", "CNC Machining", "Sheet Metal", "Composites", "DFM/DFA"],
  programming: ["Python", "C++", "Java", "Git"],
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
    ],
  },
];

export const education = [
  {
    school: "University of Connecticut",
    degree: "B.S., Mechanical Engineering",
    period: "2024 — 2028",
    detail: "College of Engineering. Class of 2028.",
  },
];

export const certifications = [];

/*
  PROJECT MODEL
  -----------------------------------------------------------------------------
  Every project has:
    slug, name, subtitle, cover, tags, summary
  Optional fields:
    description           -> string OR array of paragraphs (shown in expand panel)
    extraImages           -> array of image URLs shown at top of the expand panel
    pdfUrl                -> if present, panel embeds this PDF instead of description text
    closingText           -> optional paragraph shown under the PDF
    imagesNote            -> if true, panel shows "[Images to be uploaded]" note
    underConstruction     -> if true, card is rendered greyed-out and non-clickable
*/

export const projects = [
  {
    slug: "project-1",
    name: "First-year Design Expo",
    subtitle: "Freshman EOY Engineering Project",
    cover:
      "https://customer-assets.emergentagent.com/job_tech-portfolio-hub-30/artifacts/d7wvbnz7_Rover_1.jpg",
    extraImages: [
      "https://customer-assets.emergentagent.com/job_tech-portfolio-hub-30/artifacts/scktjlwd_Rover_2.jpg",
    ],
    tags: ["Design Expo", "Mars Rover", "Team"],
    summary:
      "End-of-year freshman engineering project: a remote-controllable Mars rover built under size, storage, and energy constraints.",
    description: [
      "All freshman engineering undergraduates are required to complete a project for the First-year Design Expo. Students were assigned teams of ~5 to take on a component of a Mars habitat. My team and I were given the rover, and were tasked with designing it as a remote-controllable vehicle with adequate storage, size constraints, and with any other features in mind that a rover may require.",
      "The majority of our components were 3D-printed, with some being stock motors or laser-cut wooden frame components. We utilized a dual-tread base and magnetic compartment doors for the body, to maximize our space and energy efficiency while remaining within the constraints.",
      "The project was presented to the remainder of first-year engineering undergraduates, College of Engineering staff, and visiting high schoolers as part of the expo.",
    ],
  },
  {
    slug: "project-2",
    name: "Nuclear Power Presentation",
    subtitle: "Technical Communications Project",
    cover:
      "https://customer-assets.emergentagent.com/job_tech-portfolio-hub-30/artifacts/uz1q3hvm_ME1100%20-%20Nuclear%20Power%20%281%29.pdf",
    coverIsPdf: true,
    pdfUrl:
      "https://customer-assets.emergentagent.com/job_tech-portfolio-hub-30/artifacts/uz1q3hvm_ME1100%20-%20Nuclear%20Power%20%281%29.pdf",
    tags: ["Presentation", "Nuclear", "Team"],
    summary:
      "Technical Communications team project on the advantages of nuclear energy.",
    closingText:
      "This presentation was for a Technical Communications Project, in which my team and I spoke on the advantages of Nuclear Energy compared to other sources, utilizing communication and engagement topics from the class.",
  },
  {
    slug: "project-3",
    name: "Formula SAE",
    subtitle: "UConn FSAE",
    cover:
      "https://images.unsplash.com/photo-1595676938900-ec6a462be9b6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwyfHxmb3JtdWxhJTIwcmFjZSUyMGNhciUyMHNpZGV8ZW58MHx8fHwxNzc3NjcxNDA1fDA&ixlib=rb-4.1.0&q=85",
    tags: ["Composites", "Framework", "Club"],
    imagesNote: true,
    summary:
      "Student-run Formula SAE club work across composites and framework divisions for UConn's electric and gas cars.",
    description:
      "For UConn's Formula SAE club, entirely run by students, I spent 100+ hours working in the composites and framework divisions, taking on tasks such as MIG and TIG welding, structural framework CAD design and FEA, and carbon fiber applications for the chassis. I worked with streamlining, weight, structural integrity, and heat dissipation in mind for both areas, collaborating with dozens of other engineers to build the final product of working electric and gas formula cars for competition.",
  },
  {
    slug: "project-4",
    name: "Propulsion Landing",
    subtitle: "Husky Propulsion Lab",
    cover:
      "https://images.unsplash.com/photo-1614642240262-a452c2c11724?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwzfHxyb2NrZXQlMjBsYXVuY2h8ZW58MHx8fHwxNzc3NjcxNDA1fDA&ixlib=rb-4.1.0&q=85",
    tags: ["Propulsion", "Rocketry", "Club"],
    imagesNote: true,
    summary:
      "Propulsion landing system design for a 4-foot model rocket with UConn's student-run Husky Propulsion Lab.",
    description:
      "For UConn's Husky Propulsion Lab team, entirely run by students, I spent 20+ hours working with ~16 other students to design a propulsion landing system for a 4 foot model rocket. I worked with the fluids team to calculate the required thrust and calibrate the rocket's computer to regulate angular thrust to ensure proper landing.",
  },
  { slug: "project-5", name: "Under Construction", underConstruction: true },
  { slug: "project-6", name: "Under Construction", underConstruction: true },
  { slug: "project-7", name: "Under Construction", underConstruction: true },
  { slug: "project-8", name: "Under Construction", underConstruction: true },
  { slug: "project-9", name: "Under Construction", underConstruction: true },
];
