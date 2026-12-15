import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchLogisticsOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveryStatus: {
      displayName: 'DeliveryStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    destinationSite: {
      displayName: 'DestinationSite';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchDate: {
      displayName: 'DispatchDate';
      multiplicity: false;
      nullable: true;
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
    loadScheduleId: {
      displayName: 'LoadScheduleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transportVehicleId: {
      displayName: 'TransportVehicleId';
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
   * Dispatches an outbound logistics order by assigning a kami-autodrive transport vehicle and advancing delivery status to in-transit.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly destinationSite: ActionParam.PrimitiveType<'string'>;

    readonly dispatchDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly loadScheduleId: ActionParam.PrimitiveType<'string'>;

    readonly transportVehicleId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatches an outbound logistics order by assigning a kami-autodrive transport vehicle and advancing delivery status to in-transit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchLogisticsOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchLogisticsOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatches an outbound logistics order by assigning a kami-autodrive transport vehicle and advancing delivery status to in-transit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [deliveryStatus]
 * @param {ActionParam.PrimitiveType<"string">} destinationSite
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} loadScheduleId
 * @param {ActionParam.PrimitiveType<"string">} transportVehicleId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchLogisticsOrder extends ActionDefinition<dispatchLogisticsOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchLogisticsOrder';
    description: 'Dispatches an outbound logistics order by assigning a kami-autodrive transport vehicle and advancing delivery status to in-transit.';
    displayName: 'Dispatch Logistics Order';
    modifiedEntities: {
      OutboundLogisticsOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchLogisticsOrder.ParamsDefinition;
    rid: 'ri.action.dispatch-logistics-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-logistics-order';

    signatures: dispatchLogisticsOrder.Signatures;
  };
  apiName: 'dispatchLogisticsOrder';
  type: 'action';
  unsanitizedApiName: 'dispatch-logistics-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchLogisticsOrder: dispatchLogisticsOrder = {
  apiName: 'dispatchLogisticsOrder',
  type: 'action',
  unsanitizedApiName: 'dispatch-logistics-order',
  osdkMetadata: $osdkMetadata,
};
