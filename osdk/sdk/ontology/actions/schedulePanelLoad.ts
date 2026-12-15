import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace schedulePanelLoad {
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
    loaderRobotId: {
      displayName: 'LoaderRobotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    loadStatus: {
      displayName: 'LoadStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    moduleBatchId: {
      displayName: 'ModuleBatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    panelCount: {
      displayName: 'PanelCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Creates a new panel load schedule for a flash-test-passed module assembly batch and assigns a sarutahiko loader robot.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly loaderRobotId: ActionParam.PrimitiveType<'string'>;

    readonly loadStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly moduleBatchId: ActionParam.PrimitiveType<'string'>;

    readonly panelCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new panel load schedule for a flash-test-passed module assembly batch and assigns a sarutahiko loader robot.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: schedulePanelLoad.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<schedulePanelLoad.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new panel load schedule for a flash-test-passed module assembly batch and assigns a sarutahiko loader robot.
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
 * @param {ActionParam.PrimitiveType<"string">} loaderRobotId
 * @param {ActionParam.PrimitiveType<"string">} [loadStatus]
 * @param {ActionParam.PrimitiveType<"string">} moduleBatchId
 * @param {ActionParam.PrimitiveType<"integer">} [panelCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface schedulePanelLoad extends ActionDefinition<schedulePanelLoad.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'schedulePanelLoad';
    description: 'Creates a new panel load schedule for a flash-test-passed module assembly batch and assigns a sarutahiko loader robot.';
    displayName: 'Schedule Panel Load';
    modifiedEntities: {
      PanelLoadSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: schedulePanelLoad.ParamsDefinition;
    rid: 'ri.action.schedule-panel-load';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-panel-load';

    signatures: schedulePanelLoad.Signatures;
  };
  apiName: 'schedulePanelLoad';
  type: 'action';
  unsanitizedApiName: 'schedule-panel-load';
  osdkMetadata: typeof $osdkMetadata;
}

export const schedulePanelLoad: schedulePanelLoad = {
  apiName: 'schedulePanelLoad',
  type: 'action',
  unsanitizedApiName: 'schedule-panel-load',
  osdkMetadata: $osdkMetadata,
};
