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
  description: "Common governed interface for cloud-itonami/app-itonami-himawari under ADR-2608130100 and ADR-0093.",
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

export const objPolysiliconFeedstock = defineObject({
  apiName: "PolysiliconFeedstock",
  displayName: "Polysilicon Feedstock Lot",
  pluralDisplayName: "Polysilicon Feedstock Lots",
  description: "A lot of polysilicon feedstock received through supply procurement, tracked through QA and refinement stages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    grade: str(),
    massKg: dbl(),
    qaStatus: str(),
    procurementDate: ts(),
    refined: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIngotWaferBatch = defineObject({
  apiName: "IngotWaferBatch",
  displayName: "Ingot/Wafer Batch",
  pluralDisplayName: "Ingot/Wafer Batchs",
  description: "A batch of silicon ingots or wafers produced from refined polysilicon feedstock.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ingotCount: int(),
    waferCount: int(),
    waferDiameterMm: dbl(),
    stateMachinePhase: str(),
    productionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCellProcessRun = defineObject({
  apiName: "CellProcessRun",
  displayName: "Cell Process Run",
  pluralDisplayName: "Cell Process Runs",
  description: "A single run of the cell process state machine that converts wafers into finished solar cells.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    waferBatchId: str(),
    cellCount: int(),
    conversionEfficiency: dbl(),
    stateMachinePhase: str(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objModuleAssemblyBatch = defineObject({
  apiName: "ModuleAssemblyBatch",
  displayName: "Module Assembly Batch",
  pluralDisplayName: "Module Assembly Batchs",
  description: "A batch of PV modules assembled from processed cells, tracked through the module assembly state machine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellProcessRunId: str(),
    moduleCount: int(),
    stateMachinePhase: str(),
    assemblyDate: ts(),
    flashTestPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPanelLoadSchedule = defineObject({
  apiName: "PanelLoadSchedule",
  displayName: "Panel Load Schedule",
  pluralDisplayName: "Panel Load Schedules",
  description: "A scheduled loading operation for finished PV modules onto transport vehicles via the sarutahiko loader robot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleBatchId: str(),
    scheduledDate: ts(),
    loaderRobotId: str(),
    loadStatus: str(),
    panelCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOutboundLogisticsOrder = defineObject({
  apiName: "OutboundLogisticsOrder",
  displayName: "Outbound Logistics Order",
  pluralDisplayName: "Outbound Logistics Orders",
  description: "An outbound logistics order tracking the handoff of finished modules to kami-autodrive transport for delivery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    loadScheduleId: str(),
    destinationSite: str(),
    transportVehicleId: str(),
    dispatchDate: ts(),
    deliveryStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRefinedFromFeedstock = defineLink({
  apiName: "refinedFromFeedstock",
  one: {
    object: objIngotWaferBatch,
    metadata: {
      apiName: "refinedBatches",
      displayName: "refinedBatches",
      pluralDisplayName: "refinedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPolysiliconFeedstock,
    metadata: {
      apiName: "sourceFeedstock",
      displayName: "sourceFeedstock",
      pluralDisplayName: "sourceFeedstock",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcessesFromBatch = defineLink({
  apiName: "processesFromBatch",
  one: {
    object: objCellProcessRun,
    metadata: {
      apiName: "processRuns",
      displayName: "processRuns",
      pluralDisplayName: "processRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIngotWaferBatch,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssembledFromRun = defineLink({
  apiName: "assembledFromRun",
  one: {
    object: objModuleAssemblyBatch,
    metadata: {
      apiName: "assemblyBatches",
      displayName: "assemblyBatches",
      pluralDisplayName: "assemblyBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellProcessRun,
    metadata: {
      apiName: "sourceRun",
      displayName: "sourceRun",
      pluralDisplayName: "sourceRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLoadedFromBatch = defineLink({
  apiName: "loadedFromBatch",
  one: {
    object: objPanelLoadSchedule,
    metadata: {
      apiName: "loadSchedules",
      displayName: "loadSchedules",
      pluralDisplayName: "loadSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModuleAssemblyBatch,
    metadata: {
      apiName: "loadedBatch",
      displayName: "loadedBatch",
      pluralDisplayName: "loadedBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchedForLoad = defineLink({
  apiName: "dispatchedForLoad",
  one: {
    object: objOutboundLogisticsOrder,
    metadata: {
      apiName: "logisticsOrders",
      displayName: "logisticsOrders",
      pluralDisplayName: "logisticsOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPanelLoadSchedule,
    metadata: {
      apiName: "dispatchedLoad",
      displayName: "dispatchedLoad",
      pluralDisplayName: "dispatchedLoad",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveFeedstockQa = defineCreateObjectAction({
  objectType: objPolysiliconFeedstock,
  apiName: "approve-feedstock-qa",
  displayName: "Approve Feedstock QA",
  description: "Marks a polysilicon feedstock lot as QA-passed, enabling it to enter the ingot/wafer production pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    grade: reqStr(),
    massKg: reqDbl(),
    qaStatus: reqStr(),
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
  description: "Creates a new cell process run from a qualified ingot/wafer batch and advances the state machine to the first processing phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    waferBatchId: reqStr(),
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
  description: "Marks a module assembly batch as fully assembled and triggers flash/EL testing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellProcessRunId: reqStr(),
    moduleCount: reqInt(),
    stateMachinePhase: reqStr(),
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
  description: "Creates a new panel load schedule for a flash-test-passed module assembly batch and assigns a sarutahiko loader robot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moduleBatchId: reqStr(),
    scheduledDate: reqTs(),
    loaderRobotId: reqStr(),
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
  description: "Dispatches an outbound logistics order by assigning a kami-autodrive transport vehicle and advancing delivery status to in-transit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    loadScheduleId: reqStr(),
    destinationSite: reqStr(),
    transportVehicleId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
