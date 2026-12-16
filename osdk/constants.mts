export const REPO_FULL_NAME = "cloud-itonami/app-itonami-himawari" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-himawari-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.himawarisolarpvmanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHimawari" as const;
export const ONTOLOGY_DISPLAY_NAME = "Himawari Solar PV Module Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Tier-B actor ontology for crystalline-silicon PV module manufacturing spanning polysilicon feedstock QA through ingot/wafer, cell process, module assembly, panel loading, and outbound logistics." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "himawariSolarPvManufacturingToRepositoryAnchor",
    "fromObject": "PolysiliconFeedstock",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "himawariSolarPvManufacturingToCanonicalParent",
    "fromObject": "PolysiliconFeedstock",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 8 as const;
export const SDK_PACKAGE_NAME = "@itonami/himawari-solar-pv-manufacturing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PolysiliconFeedstock": "entityId",
  "IngotWaferBatch": "entityId",
  "CellProcessRun": "entityId",
  "ModuleAssemblyBatch": "entityId",
  "PanelLoadSchedule": "entityId",
  "OutboundLogisticsOrder": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-feedstock-qa": {
    "objectType": "PolysiliconFeedstock",
    "primaryKey": "entityId"
  },
  "initiate-cell-process": {
    "objectType": "CellProcessRun",
    "primaryKey": "entityId"
  },
  "complete-module-assembly": {
    "objectType": "ModuleAssemblyBatch",
    "primaryKey": "entityId"
  },
  "schedule-panel-load": {
    "objectType": "PanelLoadSchedule",
    "primaryKey": "entityId"
  },
  "dispatch-logistics-order": {
    "objectType": "OutboundLogisticsOrder",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
