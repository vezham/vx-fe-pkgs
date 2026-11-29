// Adapted documented HeroUI Pro example; see ../README.md.
import type {ModelSelectorModel} from "@vezham/react-pro-v3";

import models from "./models";

// Demo data for the composition example: a longer list, so search is useful.
const geminiLogo = (
  <svg fill="#3186ff" viewBox="0 0 24 24">
    <path d="M12 2c0 5.523 4.477 10 10 10-5.523 0-10 4.477-10 10 0-5.523-4.477-10-10-10 5.523 0 10-4.477 10-10Z" />
  </svg>
);

const grokLogo = (
  <svg fill="currentColor" viewBox="0 0 1024 1024">
    <path d="M395.479 633.828L735.91 381.105C752.599 368.715 776.454 373.548 784.406 392.792C826.26 494.285 807.561 616.253 724.288 699.996C641.016 783.739 525.151 802.104 419.247 760.277L303.556 814.143C469.49 928.202 670.987 899.995 796.901 773.282C896.776 672.843 927.708 535.937 898.785 412.476L899.047 412.739C857.105 231.37 909.358 158.874 1016.4 10.6326C1018.93 7.11771 1021.47 3.60279 1024 0L883.144 141.651V141.212L395.392 633.916" />
    <path d="M325.226 695.251C206.128 580.84 226.662 403.776 328.285 301.668C403.431 226.097 526.549 195.254 634.026 240.596L749.454 186.994C728.657 171.88 702.007 155.623 671.424 144.2C533.19 86.9942 367.693 115.465 255.323 228.382C147.234 337.081 113.244 504.215 171.613 646.833C215.216 753.423 143.739 828.818 71.7385 904.916C46.2237 931.893 20.6216 958.87 0 987.429L325.139 695.339" />
  </svg>
);

const kimiLogo = (
  <svg fillRule="evenodd" viewBox="0 0 512 512">
    <path d="M503 114.333v280c0 60.711-49.29 110-110 110H113c-60.711 0-110-49.289-110-110v-280c0-60.71 49.289-110 110-110h280c60.71 0 110 49.29 110 110z" />
    <path
      d="M342.065 189.759c1.886-2.42 3.541-4.63 5.289-6.77.81-1.007.74-1.771-.046-2.824-7.58-9.965-8.298-21.028-3.935-32.254 3.275-8.448 10.52-12.406 19.373-13.25 5.52-.521 10.936.046 15.959 2.73 6.596 3.53 10.438 8.912 11.688 16.341.995 5.926.81 11.712-.868 17.452-2.974 10.161-10.277 15.427-20.287 16.758-8.31 1.11-16.734 1.25-25.113 1.817-.648.046-1.308 0-2.06 0z"
      fill="#027aff"
    />
    <path
      d="M321.512 144.254h-50.064l-39.637 90.384h-56.036v-89.99H131v232.868h44.787v-98.103h78.973c13.598 0 26.015-7.927 31.744-20.252v118.355h44.787v-98.103c0-23.342-18.239-42.97-41.523-44.671v-.116h-24.593a45.577 45.577 0 0026.884-24.534l29.453-65.838z"
      fill="#fff"
    />
  </svg>
);

const moreModels: ModelSelectorModel[] = [
  ...models,
  {
    contextWindow: 2_000_000,
    description: "Long-context reasoning across text, images and video.",
    icon: geminiLogo,
    id: "gemini-4-argon",
    intelligence: 5,
    name: "Gemini 4 Argon",
    provider: "Google",
    speed: 3,
  },
  {
    contextWindow: 1_000_000,
    description: "Low latency for everyday chat.",
    icon: geminiLogo,
    id: "gemini-4-flash",
    intelligence: 3,
    name: "Gemini 4 Flash",
    provider: "Google",
    speed: 5,
  },
  {
    contextWindow: 256_000,
    description: "Real-time knowledge with a direct voice.",
    icon: grokLogo,
    id: "grok-4-7",
    intelligence: 4,
    name: "Grok 4.7",
    provider: "xAI",
    speed: 4,
  },
  {
    contextWindow: 256_000,
    description: "Open weights tuned for agentic coding.",
    icon: kimiLogo,
    id: "kimi-k3-1-pro",
    intelligence: 4,
    name: "Kimi K3.1 Pro",
    provider: "Moonshot AI",
    speed: 3,
  },
];

export default moreModels;
