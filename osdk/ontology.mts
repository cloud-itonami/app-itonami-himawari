import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPolysiliconFeedstock = defineObject({
  apiName: "PolysiliconFeedstock",
  displayName: "Polysilicon Feedstock Lot",
  pluralDisplayName: "Polysilicon Feedstock Lots",
  description: "A lot of solar-grade polysilicon feedstock received from procurement, tracked through QA validation and consumption.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplierCode: str(),
    purityGrade: str(),
    quantityKg: dbl(),
    qaStatus: str(),
    receivedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIngotWaferBatch = defineObject({
  apiName: "IngotWaferBatch",
  displayName: "Ingot/Wafer Batch",
  pluralDisplayName: "Ingot/Wafer Batchs",
  description: "A batch of silicon ingots pulled and sliced into wafers, tracked through the ingot-wafer cell state machine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    feedstockLotId: str(),
    ingotCount: int(),
    waferCount: int(),
    waferThicknessUm: dbl(),
    stateMachinePhase: str(),
    startedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCellProcessRun = defineObject({
  apiName: "CellProcessRun",
  displayName: "Cell Process Run",
  pluralDisplayName: "Cell Process Runs",
  description: "A single run of the cell process state machine converting wafers into finished solar cells.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ingotWaferBatchId: str(),
    cellCount: int(),
    conversionEfficiency: dbl(),
    stateMachinePhase: str(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objModuleAssemblyBatch = defineObject({
  apiName: "ModuleAssemblyBatch",
  displayName: "Module Assembly Batch",
  pluralDisplayName: "Module Assembly Batchs",
  description: "A batch of PV modules assembled from finished cells, tracked through the module assembly state machine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellProcessRunId: str(),
    moduleCount: int(),
    flashTestPassRate: dbl(),
    stateMachinePhase: str(),
    startedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPanelLoadSchedule = defineObject({
  apiName: "PanelLoadSchedule",
  displayName: "Panel Load Schedule",
  pluralDisplayName: "Panel Load Schedules",
  description: "A scheduled loading operation for finished PV modules onto transport pallets or containers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleAssemblyBatchId: str(),
    palletCount: int(),
    scheduledLoadAt: ts(),
    roboticsSlot: str(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOutboundLogisticsOrder = defineObject({
  apiName: "OutboundLogisticsOrder",
  displayName: "Outbound Logistics Order",
  pluralDisplayName: "Outbound Logistics Orders",
  description: "An outbound logistics order for shipping finished PV modules to the installation site (hikari actor).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    panelLoadScheduleId: str(),
    destinationSite: str(),
    carrierCode: str(),
    moduleCount: int(),
    stateMachinePhase: str(),
    dispatchedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFeedstockConsumedByBatch = defineLink({
  apiName: "feedstockConsumedByBatch",
  one: {
    object: objPolysiliconFeedstock,
    metadata: {
      apiName: "consumedByBatches",
      displayName: "consumedByBatches",
      pluralDisplayName: "consumedByBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIngotWaferBatch,
    metadata: {
      apiName: "sourceFeedstock",
      displayName: "sourceFeedstock",
      pluralDisplayName: "sourceFeedstock",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchYieldsCellRun = defineLink({
  apiName: "batchYieldsCellRun",
  one: {
    object: objIngotWaferBatch,
    metadata: {
      apiName: "yieldsCellRuns",
      displayName: "yieldsCellRuns",
      pluralDisplayName: "yieldsCellRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellProcessRun,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellRunAssembledIntoBatch = defineLink({
  apiName: "cellRunAssembledIntoBatch",
  one: {
    object: objCellProcessRun,
    metadata: {
      apiName: "assembledIntoBatches",
      displayName: "assembledIntoBatches",
      pluralDisplayName: "assembledIntoBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModuleAssemblyBatch,
    metadata: {
      apiName: "sourceCellRun",
      displayName: "sourceCellRun",
      pluralDisplayName: "sourceCellRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssemblyBatchScheduledForLoad = defineLink({
  apiName: "assemblyBatchScheduledForLoad",
  one: {
    object: objModuleAssemblyBatch,
    metadata: {
      apiName: "scheduledForLoads",
      displayName: "scheduledForLoads",
      pluralDisplayName: "scheduledForLoads",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPanelLoadSchedule,
    metadata: {
      apiName: "sourceAssemblyBatch",
      displayName: "sourceAssemblyBatch",
      pluralDisplayName: "sourceAssemblyBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLoadScheduleDispatchedViaOrder = defineLink({
  apiName: "loadScheduleDispatchedViaOrder",
  one: {
    object: objPanelLoadSchedule,
    metadata: {
      apiName: "dispatchedViaOrders",
      displayName: "dispatchedViaOrders",
      pluralDisplayName: "dispatchedViaOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOutboundLogisticsOrder,
    metadata: {
      apiName: "sourceLoadSchedule",
      displayName: "sourceLoadSchedule",
      pluralDisplayName: "sourceLoadSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "himawariSolarPvManufacturingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "himawariSolarPvManufacturingGovernedRecords",
      displayName: "himawariSolarPvManufacturingGovernedRecords",
      pluralDisplayName: "himawariSolarPvManufacturingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPolysiliconFeedstock,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "himawariSolarPvManufacturingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "himawariSolarPvManufacturingDomainItems",
      displayName: "himawariSolarPvManufacturingDomainItems",
      pluralDisplayName: "himawariSolarPvManufacturingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPolysiliconFeedstock,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionApproveFeedstockQa = defineCreateObjectAction({
  objectType: objPolysiliconFeedstock,
  apiName: "approve-feedstock-qa",
  displayName: "Approve Feedstock QA",
  description: "Approve a polysilicon feedstock lot after QA validation, transitioning qaStatus to APPROVED and binding the validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplierCode: reqStr(),
    purityGrade: reqStr(),
    quantityKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateCellProcess = defineCreateObjectAction({
  objectType: objCellProcessRun,
  apiName: "initiate-cell-process",
  displayName: "Initiate Cell Process",
  description: "Create and start a new cell process run from an approved IngotWaferBatch, entering the cell process state machine.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ingotWaferBatchId: reqStr(),
    cellCount: reqInt(),
    conversionEfficiency: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteModuleAssembly = defineCreateObjectAction({
  objectType: objModuleAssemblyBatch,
  apiName: "complete-module-assembly",
  displayName: "Complete Module Assembly",
  description: "Mark a module assembly batch as complete after flash/EL testing, recording the pass rate and transitioning the state machine.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellProcessRunId: reqStr(),
    moduleCount: reqInt(),
    flashTestPassRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSchedulePanelLoad = defineCreateObjectAction({
  objectType: objPanelLoadSchedule,
  apiName: "schedule-panel-load",
  displayName: "Schedule Panel Load",
  description: "Create a panel load schedule for a completed module assembly batch, assigning a robotics slot and scheduled load time.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moduleAssemblyBatchId: reqStr(),
    palletCount: reqInt(),
    scheduledLoadAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchLogisticsOrder = defineCreateObjectAction({
  objectType: objOutboundLogisticsOrder,
  apiName: "dispatch-logistics-order",
  displayName: "Dispatch Logistics Order",
  description: "Dispatch an outbound logistics order for a loaded panel schedule, assigning a carrier and recording the dispatch timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    panelLoadScheduleId: reqStr(),
    destinationSite: reqStr(),
    carrierCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
