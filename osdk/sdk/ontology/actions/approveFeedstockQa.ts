import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveFeedstockQa {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    grade: {
      displayName: 'Grade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    massKg: {
      displayName: 'MassKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    procurementDate: {
      displayName: 'ProcurementDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    qaStatus: {
      displayName: 'QaStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    refined: {
      displayName: 'Refined';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Marks a polysilicon feedstock lot as QA-passed, enabling it to enter the ingot/wafer production pipeline.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grade: ActionParam.PrimitiveType<'string'>;

    readonly massKg: ActionParam.PrimitiveType<'double'>;

    readonly procurementDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly qaStatus: ActionParam.PrimitiveType<'string'>;

    readonly refined?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a polysilicon feedstock lot as QA-passed, enabling it to enter the ingot/wafer production pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveFeedstockQa.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveFeedstockQa.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a polysilicon feedstock lot as QA-passed, enabling it to enter the ingot/wafer production pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} grade
 * @param {ActionParam.PrimitiveType<"double">} massKg
 * @param {ActionParam.PrimitiveType<"timestamp">} [procurementDate]
 * @param {ActionParam.PrimitiveType<"string">} qaStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [refined]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveFeedstockQa extends ActionDefinition<approveFeedstockQa.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveFeedstockQa';
    description: 'Marks a polysilicon feedstock lot as QA-passed, enabling it to enter the ingot/wafer production pipeline.';
    displayName: 'Approve Feedstock QA';
    modifiedEntities: {
      PolysiliconFeedstock: {
        created: true;
        modified: false;
      };
    };
    parameters: approveFeedstockQa.ParamsDefinition;
    rid: 'ri.action.approve-feedstock-qa';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-feedstock-qa';

    signatures: approveFeedstockQa.Signatures;
  };
  apiName: 'approveFeedstockQa';
  type: 'action';
  unsanitizedApiName: 'approve-feedstock-qa';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveFeedstockQa: approveFeedstockQa = {
  apiName: 'approveFeedstockQa',
  type: 'action',
  unsanitizedApiName: 'approve-feedstock-qa',
  osdkMetadata: $osdkMetadata,
};
