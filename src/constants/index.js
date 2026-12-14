import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  python,
  mazout,
  starforge,
  buildo,
  robofleet,
  ota,
  elgaroma,
  ibm,
  incubator,
  carrent,
  threejs,
  evMonitor,
  whiteboard,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  { title: "Full-Stack Engineer", icon: web },
  { title: "React Native Apps", icon: mobile },
  { title: "AI & LLM Systems", icon: creator },
  { title: "Robotics & IoT", icon: backend },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "python",
    icon: python,
  },
  // {
  //   name: "Flask",
  //   icon: flask,
  // },
];

const experiences = [
  {
    title: "Senior Software Engineer (Contract)",
    company_name: "Starforge Robotics",
    icon: starforge,
    iconBg: "#0b0b0b",
    date: "Sep 2026 - Present",
    points: [
      "Lead engineer for Buildo, Starforge's humanoid-robot training-data platform, used daily by 100+ data collectors. Built its mobile apps, web portal, review dashboards and model-serving service; its data now trains the company's VLA robot models.",
      "Built the React Native app that pairs with three devices at once (stereo camera glasses and two motion-capture gloves), streams live video and hand tracking at up to 30 fps, and records 1-hour sessions.",
      "Designed the encrypted recording pipeline that syncs both cameras, both gloves and audio on one timeline and uploads a full session in about a minute, resuming after network drops.",
      "Shipped review dashboards (Next.js, PostgreSQL, Prisma) where 10+ admins approve sessions, and a developer portal with a marketplace of 40+ robot skills and an in-browser MuJoCo simulator.",
    ],
  },
  {
    title: "Senior Software Engineer",
    company_name: "Mazout Electric",
    icon: mazout,
    iconBg: "#FFF",
    date: "Jun 2024 - Sep 2026",
    points: [
      "Built the real-time backend that links the company's electric vehicles to operators (Node.js, MQTT, MongoDB, WebSockets, WebRTC), with live telemetry, acknowledged remote commands and access-controlled teleoperation.",
      "Integrated a GPU-backed YOLO and VLA vision pipeline into the vehicle control loop, keeping end-to-end latency under 250 ms.",
      "Built React and TypeScript fleet dashboards and Next.js admin portals; cut UI render time by 35% and reduced peak database load by 40% with Redis caching and cursor-based pagination.",
      "Built an order-automation pipeline with the Anthropic Claude API and FastAPI, and mentored 3 engineers while leading architecture decisions and code reviews.",
    ],
  },
  {
    title: "Software Development Engineer Intern",
    company_name: "Amity Innovation Incubator",
    icon: incubator,
    iconBg: "#FFF",
    date: "May 2023 - Sep 2023",
    points: [
      "Built multi-tenant portals with Angular, Node.js, PHP and PostgreSQL for 15+ incubated startups.",
      "Tuned SQL queries to cut page-load time by 30%.",
    ],
  },
  {
    title: "Salesforce Developer Intern",
    company_name: "SmartBridge (IBM)",
    icon: ibm,
    iconBg: "#FFF",
    date: "May 2023 - Jun 2023",
    points: [
      "Built Visualforce pages and Apex logic on the Salesforce platform, covering CRM data management and security.",
    ],
  },
  {
    title: "React Native Developer Intern",
    company_name: "Elgaroma",
    icon: elgaroma,
    iconBg: "#000",
    date: "Mar 2023 - Apr 2023",
    points: [
      "Built a task-tracking mobile app in React Native with local data persistence and state management.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Buildo: Robot Data Platform",
    description:
      "Starforge's platform for collecting humanoid-robot training data: a React Native capture app for camera glasses and motion-capture gloves, an encrypted recording pipeline, review dashboards and a developer portal with a skills marketplace and MuJoCo simulator. Used daily by 100+ data collectors.",
    tags: [
      { name: "react-native", color: "blue-text-gradient" },
      { name: "nextjs", color: "green-text-gradient" },
      { name: "prisma", color: "pink-text-gradient" },
      { name: "mujoco", color: "blue-text-gradient" },
    ],
    image: buildo,
    live_link: "https://portal.starforgerobotics.com",
    source_code_link: "https://github.com/ScalingPhysicalAI/buildo",
  },
  {
    name: "robofleet",
    description:
      "Open-source Python SDK on PyPI that turns a plain-English request into a robot-fleet plan with a vision-language model. Code checks every plan: it rejects unknown robots and tasks that would drain a battery below reserve, and falls back to rules when the model is unavailable.",
    tags: [
      { name: "python", color: "blue-text-gradient" },
      { name: "qwen-vlm", color: "green-text-gradient" },
      { name: "vllm", color: "pink-text-gradient" },
      { name: "mqtt", color: "blue-text-gradient" },
    ],
    image: robofleet,
    live_link: "https://pypi.org/project/robofleet",
    live_label: "PyPI",
    source_code_link: "https://github.com/Sarthak-code360/robofleet",
  },
  {
    name: "Real-Time EV Control Platform",
    description:
      "The IoT backend and apps behind Mazout's electric vehicles: live battery, GPS and motion telemetry, remote commands with delivery confirmation, teleoperation over WebRTC, and a vision pipeline in the control loop under 250 ms.",
    tags: [
      { name: "nodejs", color: "blue-text-gradient" },
      { name: "mqtt", color: "green-text-gradient" },
      { name: "webrtc", color: "pink-text-gradient" },
      { name: "react-native", color: "blue-text-gradient" },
    ],
    image: evMonitor,
    live_link: "https://sarthaks-project.notion.site/Production-Grade-Real-Time-IoT-Platform-for-Vehicle-Control-Edge-Intelligence-32ebb50fca31802993bce3294923f1ad",
    live_label: "Case study",
  },
  {
    name: "Secure Firmware Updates over Bluetooth",
    description:
      "A custom BLE transfer protocol (512-byte chunks, an acknowledgement per chunk, automatic retries) that updates device firmware from a phone with no internet. Firmware is ECDSA-signed and verified before flashing; signing keys never leave the backend.",
    tags: [
      { name: "ble-gatt", color: "blue-text-gradient" },
      { name: "ecdsa", color: "green-text-gradient" },
      { name: "react-native", color: "pink-text-gradient" },
    ],
    image: ota,
    live_link: "https://sarthaks-project.notion.site/Secure-OTA-Firmware-Update-System-over-BLE-32fbb50fca31801facecc87766ffd832",
    live_label: "Case study",
  },
  {
    name: "DoodleDash: Real-time Whiteboard",
    description:
      "A multi-user whiteboard with live drawing, shape recognition, undo and redo, per-user permissions, and handwriting-to-text with Tesseract.js.",
    tags: [
      { name: "nextjs", color: "blue-text-gradient" },
      { name: "typescript", color: "green-text-gradient" },
      { name: "socket.io", color: "pink-text-gradient" },
    ],
    image: whiteboard,
    source_code_link: "https://github.com/Sarthak-code360/Doodle_Dash",
  },
];

export { services, technologies, experiences, testimonials, projects };
