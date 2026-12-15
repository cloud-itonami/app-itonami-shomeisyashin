import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ShashinCustodyRecord } from './ShashinCustodyRecord.js';
import type { BlueprintRegistryEntry } from './BlueprintRegistryEntry.js';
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

export namespace KotodamaArtifact {
  export type PropertyKeys =
    | 'artifactHash'
    | 'buildTarget'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isDeployable'
    | 'lastBuiltAt'
    | 'svelteEntryPath'
    | 'updatedAt'
    | 'validationDigest'
    | 'wasmModuleRef';

  export interface Links {
    readonly custodyRecord: $SingleLinkAccessor<ShashinCustodyRecord>;
    readonly sourceBlueprints: BlueprintRegistryEntry.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArtifactHash'
     */
    readonly artifactHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BuildTarget'
     */
    readonly buildTarget: $PropType['string'] | undefined;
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
     *   display name: 'IsDeployable'
     */
    readonly isDeployable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastBuiltAt'
     */
    readonly lastBuiltAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SvelteEntryPath'
     */
    readonly svelteEntryPath: $PropType['string'] | undefined;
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
     *   display name: 'WasmModuleRef'
     */
    readonly wasmModuleRef: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<KotodamaArtifact, KotodamaArtifact.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KotodamaArtifact.Props = keyof KotodamaArtifact.Props,
  > = $Osdk.Instance<KotodamaArtifact, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KotodamaArtifact.Props = keyof KotodamaArtifact.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KotodamaArtifact extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KotodamaArtifact';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KotodamaArtifact.ObjectSet;
    props: KotodamaArtifact.Props;
    linksType: KotodamaArtifact.Links;
    strictProps: KotodamaArtifact.StrictProps;
    requiredProps: 'entityId';
    apiName: 'KotodamaArtifact';
    description: 'A Kotodama S-form artifact record containing the JSON-LD manifest and WASM module reference for a deployable unit.';
    displayName: '言霊アーティファクト';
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
      custodyRecord: $ObjectMetadata.Link<ShashinCustodyRecord, false>;
      sourceBlueprints: $ObjectMetadata.Link<BlueprintRegistryEntry, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArtifactHash'
       */
      artifactHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BuildTarget'
       */
      buildTarget: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsDeployable'
       */
      isDeployable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastBuiltAt'
       */
      lastBuiltAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SvelteEntryPath'
       */
      svelteEntryPath: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'WasmModuleRef'
       */
      wasmModuleRef: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.KotodamaArtifact';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const KotodamaArtifact = {
  type: 'object',
  apiName: 'KotodamaArtifact',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KotodamaArtifact',
  },
} satisfies KotodamaArtifact & { internalDoNotUseMetadata: { rid: string } } as KotodamaArtifact;
