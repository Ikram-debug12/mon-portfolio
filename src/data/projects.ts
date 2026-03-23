export type Project = {
  title: string;
  period?: string;
  tags: string[];
  summary: string;
  link?: string;
  repo?: string;
  image?: string;
};

export const projects: Project[] = [
  {
    title: "Boutique en ligne",
    period: "2026",
    tags: ["Java", "Hibernate", "JPA", "JEE"],
    summary:
      "Application de vente en ligne avec gestion des produits, commandes et clients via Hibernate & JPA.",
  },
  {
    title: "Mini Projet Thymeleaf",
    period: "2026",
    tags: ["Spring Boot", "Thymeleaf", "Java"],
    summary:
      "Application web avec templates Thymeleaf et Spring Boot pour la gestion de données.",
  },
];
