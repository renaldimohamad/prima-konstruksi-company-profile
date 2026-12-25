import type {
  AboutContent,
  Certification,
  Client,
  CommitmentContent,
  HeroContent,
  Project,
  Service,
  Strength,
} from "@/types/content";

interface PreviewAbout {
  content: AboutContent;
}

interface PreviewHomepage {
  hero: HeroContent;
  about: PreviewAbout;
  services: readonly Service[];
  strengths: readonly Strength[];
  projects: readonly Project[];
  projectVisualLabel: string;
  commitment: CommitmentContent;
  clients: readonly Client[];
  certifications: readonly Certification[];
  contactNote: string;
}

export const previewHomepage: PreviewHomepage = {
  hero: {
    eyebrow: "Development preview",
    description:
      "Company profile content is being prepared for review.",
    primaryAction: {
      label: "Explore services",
      targetSectionId: "services",
    },
  },
  about: {
    content: {
      heading: "About the Company",
      paragraphs: [
        "Company overview content is pending approval.",
      ],
    },
  },
  services: [
    {
      id: "preview-service-1",
      title: "Service placeholder",
      description: "Verified service information is pending approval.",
    },
    {
      id: "preview-service-2",
      title: "Service placeholder",
      description: "Verified service information is pending approval.",
    },
    {
      id: "preview-service-3",
      title: "Service placeholder",
      description: "Verified service information is pending approval.",
    },
  ],
  strengths: [
    {
      id: "preview-strength-1",
      title: "Company strength placeholder",
      description: "Verified company information is pending approval.",
    },
    {
      id: "preview-strength-2",
      title: "Company strength placeholder",
      description: "Verified company information is pending approval.",
    },
    {
      id: "preview-strength-3",
      title: "Company strength placeholder",
      description: "Verified company information is pending approval.",
    },
  ],
  projects: [
    {
      id: "preview-project-1",
      title: "Project record placeholder",
      description: "Approved project records will be added here.",
    },
    {
      id: "preview-project-2",
      title: "Project record placeholder",
      description: "Approved project records will be added here.",
    },
  ],
  projectVisualLabel: "Project image placeholder",
  commitment: {
    heading: "HSE Commitment",
    summary:
      "Verified HSE policies and supporting information are pending approval.",
    items: [
      {
        id: "preview-commitment-1",
        title: "Policy area placeholder",
        description: "Verified policy details are pending approval.",
      },
      {
        id: "preview-commitment-2",
        title: "Policy area placeholder",
        description: "Verified policy details are pending approval.",
      },
      {
        id: "preview-commitment-3",
        title: "Policy area placeholder",
        description: "Verified policy details are pending approval.",
      },
    ],
    metrics: [],
  },
  clients: [
    { id: "preview-client-1", name: "Client logo placeholder" },
    { id: "preview-client-2", name: "Client logo placeholder" },
    { id: "preview-client-3", name: "Client logo placeholder" },
    { id: "preview-client-4", name: "Client logo placeholder" },
  ],
  certifications: [
    {
      id: "preview-certification-1",
      name: "Certification placeholder",
      description:
        "Verified certification details will be added when available.",
    },
  ],
  contactNote:
    "This form is a visual preview. Message submission is not yet available.",
};
