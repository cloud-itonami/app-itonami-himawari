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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    purityGrade: {
      displayName: 'PurityGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    qaStatus: {
      displayName: 'QaStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    quantityKg: {
      displayName: 'QuantityKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    receivedAt: {
      displayName: 'ReceivedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    supplierCode: {
      displayName: 'SupplierCode';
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
   * Approve a polysilicon feedstock lot after QA validation, transitioning qaStatus to APPROVED and binding the validation digest.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly purityGrade: ActionParam.PrimitiveType<'string'>;

    readonly qaStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly quantityKg: ActionParam.PrimitiveType<'double'>;

    readonly receivedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly supplierCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approve a polysilicon feedstock lot after QA validation, transitioning qaStatus to APPROVED and binding the validation digest.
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
 * Approve a polysilicon feedstock lot after QA validation, transitioning qaStatus to APPROVED and binding the validation digest.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} purityGrade
 * @param {ActionParam.PrimitiveType<"string">} [qaStatus]
 * @param {ActionParam.PrimitiveType<"double">} quantityKg
 * @param {ActionParam.PrimitiveType<"timestamp">} [receivedAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} supplierCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveFeedstockQa extends ActionDefinition<approveFeedstockQa.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveFeedstockQa';
    description: 'Approve a polysilicon feedstock lot after QA validation, transitioning qaStatus to APPROVED and binding the validation digest.';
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
