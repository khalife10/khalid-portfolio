export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  content: string;
  technologies: string[];
  gallery: string[];
  client: string;
  year: string;
  link?: string;
  codeSnippet?: {
    language: string;
    code: string;
    description: string;
  };
}

export const projects: Project[] = [
  {
    id: "plateforme-microservices-kubernetes",
    title: "Plateforme Microservices sécurisée sur Kubernetes",
    category: "Cloud & DevOps",
    image: "/assets/architecture-microservices-kubernetes.png",
    description: "Architecture microservices conteneurisée, déployée sur Kubernetes, avec sécurisation des communications inter-services.",
    content: "Conception et déploiement d'une application basée sur une architecture microservices conteneurisée, orchestrée avec Kubernetes. Chaque service a été isolé, conteneurisé et déployé de façon indépendante afin de garantir la scalabilité et la résilience de la plateforme.\n\nMise en œuvre de solutions de sécurité applicative et réseau pour protéger les accès externes ainsi que les communications internes entre services. Automatisation des processus de build, de test et de déploiement à l'aide d'outils DevOps afin d'améliorer la fiabilité et la rapidité des mises en production.",
    technologies: ["Kubernetes", "Docker", "DevOps", "Sécurité applicative", "CI/CD", "Shell Script"],
    gallery: [
      "/assets/architecture-microservices-kubernetes.png",
    ],
    client: "Société Tunisienne de Banque — Stage de fin d'études",
    year: "2024 - 2025",
  },

  {
    id: "quarkus-dynamodb",
    title: "Application Quarkus & DynamoDB",
    category: "Backend & Cloud",
    image: "/assets/architecture-quarkus-dynamodb.png",
    description: "Application de gestion basée sur Quarkus et DynamoDB, avec opérations CRUD et architecture REST.",
    content: "Mise en place d'une application Quarkus pour la gestion des opérations CRUD sur DynamoDB. Configuration d'une instance DynamoDB Local et développement d'un service « EtudiantService » dédié à la logique métier.\n\nExposition des API via une ressource « EtudiantResource » suivant une architecture REST, complétée par des tests d'intégration garantissant la fiabilité des opérations sur la base de données.",
    technologies: ["Quarkus", "Java", "DynamoDB", "REST API", "Tests d'intégration"],
    gallery: [
      "/assets/architecture-quarkus-dynamodb.png",
    ],
    client: "Projet académique — Université Centrale",
    year: "2025",
  },

  {
    id: "erp-gestion-stock",
    title: "ERP de Gestion de Stock",
    category: "Microservices",
    image: "/assets/architecture-erp-stock.png",
    description: "Application ERP modulaire de gestion de stock, basée sur une architecture microservices et PostgreSQL.",
    content: "Conception d'une application ERP de gestion de stock structurée en microservices afin d'assurer la modularité et l'évolutivité de la solution. Intégration d'une base de données relationnelle PostgreSQL pour la persistance des données.\n\nMise en œuvre des principes de Clean Architecture pour garantir un code découplé, testable et maintenable sur le long terme.",
    technologies: ["Microservices", "PostgreSQL", "Clean Architecture", "Java"],
    gallery: [
      "/assets/architecture-erp-stock.png",
    ],
    client: "Projet académique",
    year: "2024",
  },

  {
    id: "pos-dotnet",
    title: "Application Web de Point de Vente",
    category: "Développement Web",
    image: "/assets/architecture-pos-dotnet.png",
    description: "Application web de gestion des ventes et des produits développée avec .NET et architecture MVC.",
    content: "Développement d'une application web de gestion des ventes et des produits avec .NET, suivant une architecture MVC. La solution inclut la génération de tokens pour la gestion des sessions et l'export de documents PDF pour les factures et rapports de vente.\n\nIntégration avec une base de données pour la gestion des stocks, des ventes et des utilisateurs de l'application.",
    technologies: [".NET", "C#", "Architecture MVC", "SQL", "Génération PDF"],
    gallery: [
      "/assets/architecture-pos-dotnet.png",
    ],
    client: "Projet académique",
    year: "2024",
  },
];
