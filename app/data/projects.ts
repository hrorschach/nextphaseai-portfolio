export type Project = {
  id: string;
  title: string;
  description: string;
  tech: string[];
  image: string;
  link?: string;
  featured?: boolean;
};

const projects: Project[] = [
  {
    id: "worldview-alpha",
    title: "WORLDVIEW ALPHA",
    description:
      "A real-time 3D geospatial intelligence dashboard built on CesiumJS 1.114 and Google Photorealistic 3D Tiles. Renders live data layers including commercial aircraft (ADS-B), orbital satellites, maritime shipping (AIS), seismic activity (USGS), and military installations with a tactical HUD overlay. A Node.js/Express proxy handles data aggregation and CORS across heterogeneous feeds.",
    tech: ["CesiumJS", "Node.js", "Express", "satellite.js", "Google 3D Tiles"],
    image: "/projects/worldview-alpha.png",
    featured: true,
  },
  {
    id: "salesforce-ai-chatbot",
    title: "Salesforce AI Configuration Chatbot",
    description:
      "An internal tool built during my Infosys/MRE Consulting internship that lets Salesforce admins configure their org through natural language instead of navigating the Setup UI. A Node.js backend uses JSForce to call the Salesforce Metadata API; Claude API with tool use orchestrates the configuration actions. Built a React + Tailwind frontend on top for the admin team.",
    tech: ["Node.js", "JSForce", "React", "Tailwind CSS", "Claude API"],
    image: "/projects/salesforce-bot.png",
  },
  {
    id: "lifecycle-star-tracker",
    title: "LifeCycle Star Tracker",
    description:
      "A group project built for an astronomy course that lets users explore the complete lifecycle of a star — from nebula through main sequence to stellar remnant — through an interactive UI. Each phase is navigable through visual transitions designed for clarity and engagement.",
    tech: ["React", "Tailwind CSS", "21st.dev"],
    image: "/projects/lifecycle-star-tracker.png",
  },
  {
    id: "luxury-product-concept",
    title: "Luxury Product Concept Site",
    description:
      "A cinematic product landing page concept exploring dark-mode editorial design, full-bleed hero video, and luxury typography. Built as a craft study in premium web aesthetics and scroll-driven storytelling.",
    tech: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS"],
    image: "/projects/luxury-product-concept.png",
  },
];

export default projects;
