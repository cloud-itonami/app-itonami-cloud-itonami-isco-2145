export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2145" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-214-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.chemicalengineeringdesigngovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2145" as const;
export const ONTOLOGY_DISPLAY_NAME = "Chemical Engineering Design Governance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 2145 Chemical Engineers: engineering design proposals, safety reviews, and governance decisions on chemical process projects." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/chemical-engineering-design-governance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ChemicalProcessProject": "entityId",
  "DesignProposal": "entityId",
  "SafetyReviewRecord": "entityId",
  "GovernanceDecision": "entityId",
  "AuditLedgerEntry": "entityId",
  "ProcessSafetyCertification": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-chemical-process-project": {
    "objectType": "ChemicalProcessProject",
    "primaryKey": "entityId"
  },
  "verify-project-registration": {
    "objectType": "ChemicalProcessProject",
    "primaryKey": "entityId"
  },
  "draft-design-proposal": {
    "objectType": "DesignProposal",
    "primaryKey": "entityId"
  },
  "submit-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "log-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "issue-process-safety-certification": {
    "objectType": "ProcessSafetyCertification",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
