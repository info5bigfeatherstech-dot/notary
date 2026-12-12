import { services } from "@/data/site";

export function slugifyService(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function findServiceBySlugs(categoryId: string, serviceSlug: string) {
  const category = services.find((c) => c.id === categoryId);
  if (!category) return null;
  const item = category.items.find((i) => slugifyService(i) === serviceSlug);
  if (!item) return null;
  return { category, item };
}

export type ServiceDetailInfo = {
  summary: string;
  whatWeAssist: string[];
  documents: string[];
  presenceNote: string;
};

const defaultDocs = [
  "Aadhaar Card / Government-issued photo ID",
  "Address proof (Ration card, electricity bill, or Aadhaar)",
  "Relevant original certificates or supporting records",
  "Passport-size photographs, if required",
];

const detailMap: Record<string, ServiceDetailInfo> = {
  "Stamp Paper": {
    summary:
      "Stamp papers in available denominations for agreements, affidavits, undertakings, and legal declarations, subject to stock availability and government regulations.",
    whatWeAssist: [
      "Guidance on appropriate stamp paper denomination",
      "Availability check across denominations",
      "Paired drafting in Marathi or English if needed",
    ],
    documents: [
      "Aadhaar Card / Government photo ID of the applicant",
      "Purpose / party details for stamp paper issuance",
    ],
    presenceNote:
      "Subject to stock availability and applicable government regulations.",
  },
  "Notary Services": {
    summary:
      "Notarisation and attestation support for affidavits, declarations, agreements, and verified copies.",
    whatWeAssist: [
      "Document verification before notarisation",
      "Preparation of declarations or affidavits in Marathi & English",
      "Guidance on signatory & witness requirements",
    ],
    documents: [
      "Original document to be notarised",
      "Aadhaar Card / Government photo ID of signatory",
      "Supporting proofs referenced in the document",
    ],
    presenceNote:
      "Physical presence of the signatory is required for signing before the notary.",
  },
  "Affidavit Preparation": {
    summary:
      "Accurate drafting and preparation of affidavits for name correction, address proof, educational matters, income declarations, and administrative requirements.",
    whatWeAssist: [
      "Bilingual Marathi & English affidavit drafting",
      "Spelling and detail verification before printing",
      "Stamp paper & notarisation coordination",
    ],
    documents: [
      "Aadhaar Card / Government photo ID",
      "Supporting documents (school record, certificate, or notice)",
      "Exact wording or authority requirement, if provided",
    ],
    presenceNote:
      "Preliminary drafting can be started via WhatsApp; physical presence is required for signing before the notary.",
  },
  "Registered Rent Agreement": {
    summary:
      "End-to-end drafting, documentation, and registration procedure assistance for residential and commercial rent agreements.",
    whatWeAssist: [
      "Drafting of rent agreement terms in Marathi or English",
      "Verification of landlord, tenant, and witness details",
      "Registration and stamp duty guidance as per applicable rules",
    ],
    documents: [
      "Aadhaar & PAN Card of Landlord and Tenant",
      "Property ownership / electricity bill / tax receipt copy",
      "Two witnesses with Aadhaar Cards",
      "Agreed rent, deposit, and tenure details",
    ],
    presenceNote:
      "Biometric / physical presence of parties and witnesses is required as per registration rules.",
  },
  "Marathi & English Drafting": {
    summary:
      "Clear, well-structured legal and administrative drafting in both Marathi and English for affidavits, applications, agreements, and notices.",
    whatWeAssist: [
      "Drafting in Marathi, English, or bilingual format",
      "Review of names, dates, and reference numbers",
      "Formatted printing on plain or stamp paper",
    ],
    documents: [
      "Aadhaar Card / Photo ID of applicant",
      "Relevant reference letters, old deeds, or facts to include",
    ],
    presenceNote:
      "Drafts can be reviewed before final printing or notarisation.",
  },
  "Gazette Name Change": {
    summary:
      "Documentation and online application assistance for official Gazette name change procedures.",
    whatWeAssist: [
      "Affidavit preparation for name change",
      "Document checklist & proforma verification",
      "Online Gazette application submission support",
    ],
    documents: [
      "Aadhaar Card & Photo ID",
      "Birth Certificate / School Leaving Certificate",
      "Passport-size photographs",
      "Name-change affidavit",
    ],
    presenceNote:
      "Approval and publication timelines depend on the concerned Gazette authority.",
  },
  "Marriage Certificate": {
    summary:
      "Documentation and application assistance for marriage registration and certificate formalities.",
    whatWeAssist: [
      "Checklist verification for both spouses and witnesses",
      "Affidavit / declaration drafting if required",
      "Application form preparation & submission guidance",
    ],
    documents: [
      "Aadhaar Card / Photo ID & age proof of bride and groom",
      "Address proof and passport-size photographs",
      "Wedding invitation card / marriage proof",
      "Witness ID proofs and photographs",
    ],
    presenceNote:
      "Physical presence of both spouses and witnesses is generally required before the registrar.",
  },
};

export function getServiceDetail(
  categoryName: string,
  itemName: string,
): ServiceDetailInfo {
  if (detailMap[itemName]) {
    return detailMap[itemName];
  }

  if (categoryName.includes("Government Certificates")) {
    return {
      summary: `Online application, document verification, and Setu submission assistance for ${itemName}.`,
      whatWeAssist: [
        "Eligibility and document checklist review before applying",
        "Online Setu / portal form filling and document scanning",
        "Application reference tracking support",
      ],
      documents: defaultDocs,
      presenceNote:
        "Final approval depends on eligibility, verification, and decision of the concerned government authority. Biometrics or verification may be required.",
    };
  }

  if (categoryName.includes("Business Registration")) {
    return {
      summary: `Documentation, online filing, and registration assistance for ${itemName} for individuals, shops, and businesses.`,
      whatWeAssist: [
        "Preliminary document check to prevent avoidable rejections",
        "Online portal registration and form submission",
        "Guidance on e-KYC / OTP or verification steps",
      ],
      documents: [
        "PAN Card & Aadhaar Card of applicant / proprietor",
        "Business / shop address proof & electricity bill",
        "Bank account / cancelled cheque details (where applicable)",
        "Passport-size photograph",
      ],
      presenceNote:
        "Subject to portal verification, OTP/e-KYC, or video verification where required.",
    };
  }

  if (categoryName.includes("RTO, Insurance & Passport")) {
    return {
      summary: `Form filling, documentation check, and appointment or policy processing assistance for ${itemName}.`,
      whatWeAssist: [
        "Careful form filling and detail verification",
        "Document checklist guidance before appointment or issuance",
        "Status & next-step support",
      ],
      documents: defaultDocs,
      presenceNote:
        "Passport and verification procedures require physical presence at the concerned authority or PSK.",
    };
  }

  if (categoryName.includes("Education, Scholarship")) {
    return {
      summary: `Accurate online form filling, document scanning, and submission support for ${itemName}.`,
      whatWeAssist: [
        "Verification of marksheets, caste/income certificates, and eligibility",
        "Proper scanning and resizing of documents & photos",
        "Careful online submission and printout of acknowledgement",
      ],
      documents: [
        "Aadhaar Card & student photo ID",
        "Marksheets and bonafide / school-college documents",
        "Caste, Income, or Domicile certificate (as applicable)",
        "Passport-size photograph & signature scan",
      ],
      presenceNote:
        "Students should verify all entered details carefully before final portal submission.",
    };
  }

  return {
    summary: `Reliable assistance for ${itemName} at Deshmukh Stamp and Setu Kendra, Chandrapur.`,
    whatWeAssist: [
      "Document check and procedural guidance",
      "Digital extract retrieval or online application support",
      "Clear printing and acknowledgement support",
    ],
    documents: defaultDocs,
    presenceNote:
      "Availability and processing depend on digital portal records and concerned department norms.",
  };
}
