/**
 * Education, Certifications & Learning Tracks Data
 * 
 * Used by Education.jsx to render qualifications, university degrees, and credentials.
 */

export const educationList = [
  {
    id: 1,
    title: "B.Sc. in Software Engineering",
    institution: "Arba Minch University (AMU) - Institute of Technology",
    duration: "2023 - Present (Expected 2028)",
    grade: "3rd Year Undergraduate (5-Year Program)",
    description:
      "Undergraduate engineering coursework in Object-Oriented Programming, Data Structures & Algorithms, Software Design & Architecture, Database Management Systems, Operating Systems, and Full-Stack Web Development.",
    badges: ["AMiT Institute of Technology", "3rd Year Engineering Student", "Software Architecture"],
    icon: (
      <svg className="size-6 text-[#16f2b3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 14v7" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Self-Directed Full-Stack Engineering Roadmap",
    institution: "Independent Learning & Online Courses",
    duration: "2024 - Present",
    grade: "Self-Paced Specialization",
    description:
      "Actively mastering modern full-stack web development alongside university coursework through dedicated self-study, comprehensive online courses, and building real-world projects with React, Node.js, Express, and databases.",
    badges: ["Continuous Learning", "Self-Taught Stack", "Project-Based"],
    icon: (
      <svg className="size-6 text-[#b249f8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Secondary & Preparatory School Certificate",
    institution: "High School (Natural Science Stream)",
    duration: "2019 - 2023",
    grade: "Natural Science Stream",
    description:
      "Completed secondary education focused on Mathematics, Physics, and foundational sciences, developing the strong analytical thinking and quantitative reasoning that led to university admission in Software Engineering.",
    badges: ["Natural Science Stream", "STEM Foundation", "University Entrance"],
    icon: (
      <svg className="size-6 text-[#ff6b6b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
];

export const featuredCertification = {
  title: "EthioCoders — Web Programming",
  issuer: "5 Million Ethiopian Coders Initiative",
  partner: "Ministry of Innovation & Technology (MInT) & Udacity",
  year: "2024",
  link: "https://ethiocoders.et",
  idCode: "ETH-CODERS-2024",
  skillsCovered: [
    "HTML5 & Semantic Web",
    "Modern CSS3 & Responsive Layouts",
    "JavaScript Programming & DOM APIs",
    "Git & GitHub Workflows",
  ],
};

export const activeTracks = [
  {
    title: "Full-Stack React & Next.js",
    focus: "Modern Components, APIs & Tailwind CSS",
    status: "Active Practice",
  },
  {
    title: "Telegram Bot Development",
    focus: "Node.js, Express & Bot Automation",
    status: "In Production",
  },
  {
    title: "JavaScript & Problem Solving",
    focus: "Data Structures & Practical Algorithms",
    status: "Continuous",
  },
];
