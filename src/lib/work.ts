// Client work: projects NXTBRN Digital built for others, kept separate from
// the in-house apps in products.ts. Facts are from each live site.

export type WorkItem = {
  slug: string;
  name: string;
  type: string;
  client: string;
  summary: string;
  url: string;
  urlLabel: string;
  device: "phone" | "laptop";
  screens: string[]; // screenshots in order: 390x844 for phone, 1440x900 for laptop
  statusBg?: string; // phone status bar colour

  highlights: string[];
};

export const WORK: WorkItem[] = [
  {
    slug: "rhb-financing-funnel",
    name: "RHB Personal Financing-i Funnel",
    type: "Lead funnel web",
    client: "Independent RHB financing representative",
    summary:
      "A guided, bilingual lead funnel that takes visitors through a pre-eligibility check for RHB Personal Financing-i in under ten minutes, then suggests a credit card as the alternative when the financing does not fit.",
    url: "https://rhb.fathfauzi.com",
    urlLabel: "rhb.fathfauzi.com",
    device: "phone",
    screens: [1, 2, 3, 4, 5, 6].map((n) => `/work/rhb-${n}.webp`),
    statusBg: "#fbfdff",
    highlights: [
      "Step-by-step pre-eligibility check",
      "Financing calculator & payment schedule",
      "DSR / NDI estimate with CCRIS-CTOS note",
      "Bahasa Melayu & English",
    ],
  },
  {
    slug: "bsn-loan-funnel",
    name: "BSN Personal Loan Funnel",
    type: "Lead funnel web",
    client: "Independent BSN retail banking officer",
    summary:
      "A mobile-first funnel for BSN MyRinggit-i Personal Loan and Al-Aiman Credit Card: sector-based eligibility, repayment tables for public and private sector, and pre-registration that lands each lead in a Google Sheets log.",
    url: "https://loan.lateffitazri.my",
    urlLabel: "loan.lateffitazri.my",
    device: "phone",
    screens: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `/work/bsn-${n}.webp`),
    statusBg: "#faf7ef",
    highlights: [
      "Sector-based eligibility (gov, private, professional)",
      "Repayment tables & approved company panel",
      "Applications logged to Google Sheets",
      "WhatsApp hand-off to the officer",
    ],
  },
  {
    slug: "rea-empire",
    name: "REA Empire",
    type: "Brand website",
    client: "Premium hair care brand",
    summary:
      "A Bahasa Melayu brand site for REA Empire, the KKM-approved pomade and hair care line trusted by more than 3,000 barbershops across Malaysia: product catalogue with WhatsApp and Shopee buying, promotions, activities, reviews and an agent directory.",
    url: "https://reaempire.my",
    urlLabel: "reaempire.my",
    device: "laptop",
    screens: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/work/rea-${n}.webp`),
    highlights: [
      "8-page brand & product site",
      "Buy via WhatsApp or Shopee",
      "Agent directory & recruitment",
      "Promotions, activities & reviews",
    ],
  },
  {
    slug: "harb-silm",
    name: "Harb Silm Resources",
    type: "Corporate website",
    client: "Multi-sector company, Kuala Lumpur",
    summary:
      "A corporate website for Harb Silm Resources Sdn. Bhd., a Kuala Lumpur company established in 2015 across consultancy, construction, import & export, manpower supply, travel and facility management.",
    url: "https://harbsilm.com",
    urlLabel: "harbsilm.com",
    device: "laptop",
    screens: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/work/harb-${n}.webp`),
    highlights: [
      "Company profile, vision & mission",
      "Six core service divisions",
      "Leadership team & project history",
      "Corporate information & contact",
    ],
  },
];
