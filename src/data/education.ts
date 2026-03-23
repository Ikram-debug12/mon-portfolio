export type Education = {
  school: string;
  degree: string;
  field?: string;
  location?: string;
  start: string;
  end?: string;
  gpa?: string;
  courses?: string[];
  highlights?: string[];
};

export const education: Education[] = [
  {
    school: "FST Marrakech",
    degree: "Licence",
    field: "Systèmes Informatiques Répartis (SIR)",
    location: "Marrakech",
    start: "2025-09",
    end: "2026-06",
    courses: ["Java EE", "Spring Boot", "Hibernate", "React", "UML"],
    highlights: ["Projet Boutique en ligne", "Mini Projet Thymeleaf"],
  },
  {
    school: "FST Marrakech",
    degree: "DEUST",
    field: "MIPC",
    location: "Marrakech",
    start: "2023-09",
    end: "2025-06",
    courses: [],
    highlights: [],
  },
];
