/** Format today's date for document headers (computed at render time). */
export function today(): string {
  return new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

/** Effective date = today. Review date = +12 months. */
export function effectiveDate(): string {
  return today();
}

export function reviewDate(): string {
  const d = new Date();
  d.setFullYear(d.getFullYear() + 1);
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

/**
 * Shared document-control status. Because ISO 9001:2026 and
 * ISO/IEC 27001:2022 (incl. Amendment 1:2024) are still in progress,
 * we never say "certified" or "approved" — policies are drafts under
 * implementation until the proprietor formally approves them.
 */
export const POLICY_STATUS = "Draft · Implementation in Progress";
export const POLICY_CLASSIFICATION = "Public";
export const POLICY_OWNER = "Information Security / Quality Owner";
export const POLICY_APPROVER = "Proprietor, Ananta Infratech Solutions";
export const POLICY_LOCATIONS = "Patna & Mumbai";
export const POLICY_REVIEW_FREQUENCY = "Annual or on material change";
export const POLICY_CONTACT =
  "compliance@anantainfratechsolutions.com · +91 7488348576";

/** Internal-only documents (never published on the public site). */
export const INTERNAL_DOCUMENTS = [
  { id: "AEV-RSK-012", name: "Risk Assessment Register" },
  { id: "AEV-RTP-013", name: "Risk Treatment Plan" },
  { id: "AEV-SOA-014", name: "Statement of Applicability (SoA)" },
  { id: "AEV-AST-015", name: "Information Asset Register" },
  { id: "AEV-IAR-016", name: "Internal Audit Reports" },
  { id: "AEV-CAPA-017", name: "Non-Conformance & CAPA Register" },
  { id: "AEV-HR-018", name: "Employee Confidentiality Agreements" },
  { id: "AEV-ACC-019", name: "Access Control Register" },
  { id: "AEV-BKP-020", name: "Backup and Recovery Test Records" },
  { id: "AEV-INC-021", name: "Security Incident Register" },
  { id: "AEV-MRM-022", name: "Management Review Minutes" },
  { id: "AEV-TEST-023", name: "Software Testing and Release Records" },
  { id: "AEV-VND-024", name: "Supplier Risk Assessments" },
  { id: "AEV-TRN-025", name: "Employee Security Training Records" },
];

export function getDocMeta(docId: string, title: string) {
  return {
    documentId: docId,
    title,
    version: "1.0",
    effectiveDate: effectiveDate(),
    reviewDate: reviewDate(),
    owner: POLICY_OWNER,
    approver: POLICY_APPROVER,
    locations: POLICY_LOCATIONS,
    status: POLICY_STATUS,
    classification: POLICY_CLASSIFICATION,
    lastUpdated: today(),
    reviewFrequency: POLICY_REVIEW_FREQUENCY,
    contact: POLICY_CONTACT,
  };
}
