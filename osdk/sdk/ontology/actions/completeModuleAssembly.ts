import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeModuleAssembly {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assemblyDate: {
      displayName: 'AssemblyDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    cellProcessRunId: {
      displayName: 'CellProcessRunId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    flashTestPassed: {
      displayName: 'FlashTestPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    moduleCount: {
      displayName: 'ModuleCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    stateMachinePhase: {
      displayName: 'StateMachinePhase';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Marks a module assembly batch as fully assembled and triggers flash/EL testing.
   */
  export interface Params {
    readonly assemblyDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly cellProcessRunId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flashTestPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly moduleCount: ActionParam.PrimitiveType<'integer'>;

    readonly stateMachinePhase: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a module assembly batch as fully assembled and triggers flash/EL testing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeModuleAssembly.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeModuleAssembly.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a module assembly batch as fully assembled and triggers flash/EL testing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assemblyDate]
 * @param {ActionParam.PrimitiveType<"string">} cellProcessRunId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [flashTestPassed]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} moduleCount
 * @param {ActionParam.PrimitiveType<"string">} stateMachinePhase
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeModuleAssembly extends ActionDefinition<completeModuleAssembly.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeModuleAssembly';
    description: 'Marks a module assembly batch as fully assembled and triggers flash/EL testing.';
    displayName: 'Complete Module Assembly';
    modifiedEntities: {
      ModuleAssemblyBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: completeModuleAssembly.ParamsDefinition;
    rid: 'ri.action.complete-module-assembly';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-module-assembly';

    signatures: completeModuleAssembly.Signatures;
  };
  apiName: 'completeModuleAssembly';
  type: 'action';
  unsanitizedApiName: 'complete-module-assembly';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeModuleAssembly: completeModuleAssembly = {
  apiName: 'completeModuleAssembly',
  type: 'action',
  unsanitizedApiName: 'complete-module-assembly',
  osdkMetadata: $osdkMetadata,
};
