import type { ContextImage, ContentReport } from "./types"

const sources = {
  opteamis: {
    src: "/experience/opteamis-agentstaffing-suite.png",
    alt: "AgentStaffing platform showing the six AI tools for staffing, matching, CV library, CV builder, data import and modules catalog",
    fit: "contain",
    aspect: "wide",
    variant: "product",
  },
} as const satisfies Record<string, Omit<ContextImage, "caption">>

const gallerySources = {
  "etis-zedboard": {
    src: "/experience/etis-lab/zedboard.jpg",
    alt: "ZedBoard development board with Xilinx Zynq-7000 SoC used for FPGA inference",
    fit: "cover",
    aspect: "video",
    variant: "photo",
  },
  "etis-lenet5": {
    src: "/experience/etis-lab/lenet-5-architecture.jpg",
    alt: "LeNet-5 convolutional neural network architecture for MNIST digit classification",
    fit: "contain",
    aspect: "wide",
    variant: "photo",
  },
} as const satisfies Record<string, Omit<ContextImage, "caption">>

export function experienceImage(
  id: keyof typeof sources,
  caption: string,
): ContextImage {
  return { ...sources[id], caption }
}

export function experienceGalleryImage(
  id: keyof typeof gallerySources,
  caption: string,
): ContextImage {
  return { ...gallerySources[id], caption }
}

export function isEditorialProofImage(image: ContextImage): boolean {
  return image.variant === "product" || image.variant === "photo"
}

export const certificationLogos = {
  "Hugging Face": {
    src: "/certifications/hugging-face.svg",
    alt: "Hugging Face logo",
    shape: "square",
  },
  "dbt Labs": {
    src: "/certifications/dbt.svg",
    alt: "dbt Labs logo",
    shape: "square",
  },
  "365 Data Science": {
    src: "/certifications/365-data-science.svg",
    alt: "365 Data Science logo",
    shape: "square",
  },
  "LinkedIn Learning": {
    src: "/certifications/linkedin-learning.svg",
    alt: "LinkedIn Learning logo",
    shape: "square",
  },
  "Caisse des Dépôts": {
    src: "/certifications/cdc.svg",
    alt: "Caisse des Dépôts logo",
    shape: "wordmark",
  },
} as const

export const ETIS_FPGA_REPORT_HREF = "/reports/etis-lab-fpga-cnn-inference-report.pdf"

export function contentReport(label: string): ContentReport {
  return { href: ETIS_FPGA_REPORT_HREF, label }
}
