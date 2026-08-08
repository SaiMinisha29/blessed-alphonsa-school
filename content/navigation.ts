export type NavigationGroup = {
  name: string;
  href?: string;
  items?: readonly (readonly [label: string, href: string])[];
};

export const navigation: readonly NavigationGroup[] = [
  { name: "Welcome", href: "/" },
  { name: "About", href: "/about" },
  {
    name: "Learning",
    items: [
      ["Academics", "/academics"],
      ["IIT Foundation", "/iit-foundation"],
      ["Learning Outcomes", "/learning-outcomes"],
      ["Kindergarten", "/kindergarten"],
      ["Library", "/library"],
    ],
  },
  {
    name: "Community",
    items: [
      ["Student Life", "/student-life"],
      ["Events", "/events"],
      ["Highlights", "/highlights"],
      ["Alumni", "/alumni"],
      ["Careers", "/careers"],
    ],
  },
  {
    name: "Services",
    items: [
      ["Admissions", "/admissions"],
      ["TC & Certificates", "/services"],
      ["Contact", "/contact"],
    ],
  },
];
