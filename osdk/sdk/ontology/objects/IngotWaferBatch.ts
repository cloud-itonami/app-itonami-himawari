import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PolysiliconFeedstock } from './PolysiliconFeedstock.js';
import type { CellProcessRun } from './CellProcessRun.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace IngotWaferBatch {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'ingotCount'
    | 'productionDate'
    | 'stateMachinePhase'
    | 'updatedAt'
    | 'validationDigest'
    | 'waferCount'
    | 'waferDiameterMm';

  export interface Links {
    readonly refinedBatches: PolysiliconFeedstock.ObjectSet;
    readonly sourceBatch: $SingleLinkAccessor<CellProcessRun>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IngotCount'
     */
    readonly ingotCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductionDate'
     */
    readonly productionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StateMachinePhase'
     */
    readonly stateMachinePhase: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WaferCount'
     */
    readonly waferCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WaferDiameterMm'
     */
    readonly waferDiameterMm: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<IngotWaferBatch, IngotWaferBatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IngotWaferBatch.Props = keyof IngotWaferBatch.Props,
  > = $Osdk.Instance<IngotWaferBatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IngotWaferBatch.Props = keyof IngotWaferBatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IngotWaferBatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IngotWaferBatch';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IngotWaferBatch.ObjectSet;
    props: IngotWaferBatch.Props;
    linksType: IngotWaferBatch.Links;
    strictProps: IngotWaferBatch.StrictProps;
    requiredProps: 'entityId';
    apiName: 'IngotWaferBatch';
    description: 'A batch of silicon ingots or wafers produced from refined polysilicon feedstock.';
    displayName: 'Ingot/Wafer Batch';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      refinedBatches: $ObjectMetadata.Link<PolysiliconFeedstock, true>;
      sourceBatch: $ObjectMetadata.Link<CellProcessRun, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IngotCount'
       */
      ingotCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductionDate'
       */
      productionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StateMachinePhase'
       */
      stateMachinePhase: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WaferCount'
       */
      waferCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WaferDiameterMm'
       */
      waferDiameterMm: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.IngotWaferBatch';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const IngotWaferBatch = {
  type: 'object',
  apiName: 'IngotWaferBatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IngotWaferBatch',
  },
} satisfies IngotWaferBatch & { internalDoNotUseMetadata: { rid: string } } as IngotWaferBatch;
