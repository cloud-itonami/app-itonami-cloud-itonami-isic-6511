export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6511" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-651-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.lifeinsuranceunderwriting" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6511" as const;
export const ONTOLOGY_DISPLAY_NAME = "Life Insurance Underwriting Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 6511 life-insurance underwriting and policy-binding execution, modelling applications, risk assessments, policy decisions, and regulatory governance across the Underwriter-LLM" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/life-insurance-underwriting-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "InsuranceApplication": "entityId",
  "RiskAssessment": "entityId",
  "PolicyDecision": "entityId",
  "RegulatoryRule": "entityId",
  "CorporateIntelligence": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-insurance-application": {
    "objectType": "InsuranceApplication",
    "primaryKey": "entityId"
  },
  "run-risk-assessment": {
    "objectType": "RiskAssessment",
    "primaryKey": "entityId"
  },
  "render-policy-decision": {
    "objectType": "PolicyDecision",
    "primaryKey": "entityId"
  },
  "enforce-governor-override": {
    "objectType": "PolicyDecision",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "refresh-corporate-intelligence": {
    "objectType": "CorporateIntelligence",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
