import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6511 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objInsuranceApplication = defineObject({
  apiName: "InsuranceApplication",
  displayName: "Insurance Application",
  pluralDisplayName: "Insurance Applications",
  description: "A life-insurance application intake record submitted by an applicant, containing personal, health, and financial disclosures used to initiate underwriting.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicantName: str(),
    applicantDob: ts(),
    coverageAmount: dbl(),
    policyTermYears: int(),
    submissionTimestamp: ts(),
    kycComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRiskAssessment = defineObject({
  apiName: "RiskAssessment",
  displayName: "Risk Assessment",
  pluralDisplayName: "Risk Assessments",
  description: "An underwriting risk evaluation produced by the Underwriter-LLM or human underwriter, scoring mortality, morbidity, and other risk factors against policy guidelines.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    riskScore: dbl(),
    mortalityRating: str(),
    morbidityRating: str(),
    assessmentTimestamp: ts(),
    automated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPolicyDecision = defineObject({
  apiName: "PolicyDecision",
  displayName: "Policy Decision",
  pluralDisplayName: "Policy Decisions",
  description: "The final underwriting decision on an application, including bind, decline, or refer-to-committee outcomes, governed by the UnderwritingGovernor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionCode: str(),
    approvedPremium: dbl(),
    decisionTimestamp: ts(),
    governorOverride: bool(),
    auditTrailId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryRule = defineObject({
  apiName: "RegulatoryRule",
  displayName: "Regulatory Rule",
  pluralDisplayName: "Regulatory Rules",
  description: "A jurisdiction-specific insurance-regulator requirement or constraint that the UnderwritingGovernor enforces against underwriting decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    ruleCategory: str(),
    severity: str(),
    effectiveDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCorporateIntelligence = defineObject({
  apiName: "CorporateIntelligence",
  displayName: "Corporate Intelligence",
  pluralDisplayName: "Corporate Intelligences",
  description: "Optional corporate-intelligence enrichment record providing entity-level data (ownership, financials, sanctions) used during underwriting due diligence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entityLegalName: str(),
    ownershipStructure: str(),
    sanctionsFlag: bool(),
    enrichmentTimestamp: ts(),
    confidenceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only audit record capturing state transitions, decisions, and governance actions in the underwriting pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    actorId: str(),
    eventTimestamp: ts(),
    payloadHash: str(),
    chainIndex: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkApplicationHasRiskAssessment = defineLink({
  apiName: "applicationHasRiskAssessment",
  one: {
    object: objInsuranceApplication,
    metadata: {
      apiName: "riskAssessments",
      displayName: "riskAssessments",
      pluralDisplayName: "riskAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRiskAssessment,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRiskAssessmentDrivesPolicyDecision = defineLink({
  apiName: "riskAssessmentDrivesPolicyDecision",
  one: {
    object: objRiskAssessment,
    metadata: {
      apiName: "policyDecisions",
      displayName: "policyDecisions",
      pluralDisplayName: "policyDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPolicyDecision,
    metadata: {
      apiName: "riskAssessment",
      displayName: "riskAssessment",
      pluralDisplayName: "riskAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyDecisionGovernedByRule = defineLink({
  apiName: "policyDecisionGovernedByRule",
  one: {
    object: objPolicyDecision,
    metadata: {
      apiName: "appliedRules",
      displayName: "appliedRules",
      pluralDisplayName: "appliedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryRule,
    metadata: {
      apiName: "policyDecision",
      displayName: "policyDecision",
      pluralDisplayName: "policyDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApplicationEnrichedByCorporateIntelligence = defineLink({
  apiName: "applicationEnrichedByCorporateIntelligence",
  one: {
    object: objInsuranceApplication,
    metadata: {
      apiName: "corporateIntelligenceRecords",
      displayName: "corporateIntelligenceRecords",
      pluralDisplayName: "corporateIntelligenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCorporateIntelligence,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyDecisionLoggedInAuditLedger = defineLink({
  apiName: "policyDecisionLoggedInAuditLedger",
  one: {
    object: objPolicyDecision,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "policyDecision",
      displayName: "policyDecision",
      pluralDisplayName: "policyDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitInsuranceApplication = defineCreateObjectAction({
  objectType: objInsuranceApplication,
  apiName: "submit-insurance-application",
  displayName: "Submit Insurance Application",
  description: "Creates a new insurance application record from applicant intake data, triggering the underwriting pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicantName: reqStr(),
    applicantDob: reqTs(),
    coverageAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunRiskAssessment = defineCreateObjectAction({
  objectType: objRiskAssessment,
  apiName: "run-risk-assessment",
  displayName: "Run Risk Assessment",
  description: "Invokes the Underwriter-LLM or human underwriter to produce a risk assessment for a given application.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    riskScore: reqDbl(),
    mortalityRating: reqStr(),
    morbidityRating: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderPolicyDecision = defineCreateObjectAction({
  objectType: objPolicyDecision,
  apiName: "render-policy-decision",
  displayName: "Render Policy Decision",
  description: "Produces a final underwriting decision (bind, decline, refer, or modify) based on the risk assessment and applicable regulatory rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionCode: reqStr(),
    approvedPremium: reqDbl(),
    decisionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceGovernorOverride = defineCreateObjectAction({
  objectType: objPolicyDecision,
  apiName: "enforce-governor-override",
  displayName: "Enforce Governor Override",
  description: "Allows the UnderwritingGovernor to override or block a policy decision when a regulatory rule violation is detected.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionCode: reqStr(),
    approvedPremium: reqDbl(),
    decisionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable, hash-chained entry to the audit ledger for any state transition in the underwriting pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    eventTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshCorporateIntelligence = defineCreateObjectAction({
  objectType: objCorporateIntelligence,
  apiName: "refresh-corporate-intelligence",
  displayName: "Refresh Corporate Intelligence",
  description: "Triggers a re-enrichment of corporate intelligence data for an application's associated entities, checking for sanctions and ownership changes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entityLegalName: reqStr(),
    ownershipStructure: reqStr(),
    sanctionsFlag: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
