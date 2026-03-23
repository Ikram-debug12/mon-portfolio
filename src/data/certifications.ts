export type Certification = {
  title: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  skills?: string[];
  tags?: string[];
  image?: string;
  imageAlt?: string;
  status?: "active" | "expired" | "revoked";
};

export const certifications: Certification[] = [
  {
    title: "Hibernate & JPA",
    issuer: "MLIAEdu",
    issueDate: "2026-03",
    credentialId: "28-456f17de-7d1d-403a-8b3f-b765de1fb3e6-612224",
    skills: ["Hibernate", "JPA", "JEE"],
    tags: ["Java", "Backend"],
    image: "/certs/hibernate.png",
    imageAlt: "Badge Hibernate & JPA",
    status: "active",
  },
];