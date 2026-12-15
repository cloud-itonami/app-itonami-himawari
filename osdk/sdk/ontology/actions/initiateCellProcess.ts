import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateCellProcess {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cellCount: {
      displayName: 'CellCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    conversionEfficiency: {
      displayName: 'ConversionEfficiency';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stateMachinePhase: {
      displayName: 'StateMachinePhase';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    waferBatchId: {
      displayName: 'WaferBatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new cell process run from a qualified ingot/wafer batch and advances the state machine to the first processing phase.
   */
  export interface Params {
    readonly cellCount: ActionParam.PrimitiveType<'integer'>;

    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly conversionEfficiency: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly stateMachinePhase?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly waferBatchId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new cell process run from a qualified ingot/wafer batch and advances the state machine to the first processing phase.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateCellProcess.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateCellProcess.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new cell process run from a qualified ingot/wafer batch and advances the state machine to the first processing phase.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} cellCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"double">} conversionEfficiency
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [stateMachinePhase]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} waferBatchId
 */
export interface initiateCellProcess extends ActionDefinition<initiateCellProcess.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateCellProcess';
    description: 'Creates a new cell process run from a qualified ingot/wafer batch and advances the state machine to the first processing phase.';
    displayName: 'Initiate Cell Process';
    modifiedEntities: {
      CellProcessRun: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateCellProcess.ParamsDefinition;
    rid: 'ri.action.initiate-cell-process';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-cell-process';

    signatures: initiateCellProcess.Signatures;
  };
  apiName: 'initiateCellProcess';
  type: 'action';
  unsanitizedApiName: 'initiate-cell-process';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateCellProcess: initiateCellProcess = {
  apiName: 'initiateCellProcess',
  type: 'action',
  unsanitizedApiName: 'initiate-cell-process',
  osdkMetadata: $osdkMetadata,
};
