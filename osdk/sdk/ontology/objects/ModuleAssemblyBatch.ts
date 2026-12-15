import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CellProcessRun } from './CellProcessRun.js';
import type { PanelLoadSchedule } from './PanelLoadSchedule.js';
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

export namespace ModuleAssemblyBatch {
  export type PropertyKeys =
    | 'assemblyDate'
    | 'cellProcessRunId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'flashTestPassed'
    | 'governanceStatus'
    | 'moduleCount'
    | 'stateMachinePhase'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assemblyBatches: CellProcessRun.ObjectSet;
    readonly loadedBatch: $SingleLinkAccessor<PanelLoadSchedule>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssemblyDate'
     */
    readonly assemblyDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CellProcessRunId'
     */
    readonly cellProcessRunId: $PropType['string'] | undefined;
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
     *   display name: 'FlashTestPassed'
     */
    readonly flashTestPassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ModuleCount'
     */
    readonly moduleCount: $PropType['integer'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ModuleAssemblyBatch, ModuleAssemblyBatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ModuleAssemblyBatch.Props = keyof ModuleAssemblyBatch.Props,
  > = $Osdk.Instance<ModuleAssemblyBatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ModuleAssemblyBatch.Props = keyof ModuleAssemblyBatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ModuleAssemblyBatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ModuleAssemblyBatch';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ModuleAssemblyBatch.ObjectSet;
    props: ModuleAssemblyBatch.Props;
    linksType: ModuleAssemblyBatch.Links;
    strictProps: ModuleAssemblyBatch.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ModuleAssemblyBatch';
    description: 'A batch of PV modules assembled from processed cells, tracked through the module assembly state machine.';
    displayName: 'Module Assembly Batch';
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
      assemblyBatches: $ObjectMetadata.Link<CellProcessRun, true>;
      loadedBatch: $ObjectMetadata.Link<PanelLoadSchedule, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssemblyDate'
       */
      assemblyDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CellProcessRunId'
       */
      cellProcessRunId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FlashTestPassed'
       */
      flashTestPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModuleCount'
       */
      moduleCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    };
    rid: 'ri.ModuleAssemblyBatch';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ModuleAssemblyBatch = {
  type: 'object',
  apiName: 'ModuleAssemblyBatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ModuleAssemblyBatch',
  },
} satisfies ModuleAssemblyBatch & { internalDoNotUseMetadata: { rid: string } } as ModuleAssemblyBatch;
