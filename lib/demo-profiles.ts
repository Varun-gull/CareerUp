// Presentation fixtures only. Never insert these into Auth, profiles, or activity tables.
export type DemoProfile = {
  slug: string;
  name: string;
  school: string | null;
  xp: number;
};

export const demoProfiles: readonly DemoProfile[] = [
  { slug: "kendan-vu", name: "Kendan Vu", school: null, xp: 1675 },
  { slug: "nicole-modi", name: "Nicole Modi", school: null, xp: 1280 },
  { slug: "dhruv-addanki", name: "Dhruv Addanki", school: "Virginia Tech", xp: 920 },
  { slug: "shyam-ganapathy", name: "Shyam Ganapathy", school: "Virginia Tech", xp: 640 },
  { slug: "brady-park", name: "Brady Park", school: "University of Virginia", xp: 425 },
  { slug: "pritvhi-seri", name: "Pritvhi Seri", school: "University of Virginia", xp: 260 },
  { slug: "arjun-aneja", name: "Arjun Aneja", school: "Purdue University", xp: 135 },
];

export const demoDataNotice = "These profiles and XP values are simulated for a class demonstration. They do not represent actual participation or earned rewards.";
