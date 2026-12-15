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

export namespace ShomeishashinSpec {
  export type PropertyKeys =
    | 'backgroundHex'
    | 'createdAt'
    | 'dpiValue'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'faceRatioMin'
    | 'governanceStatus'
    | 'heightPx'
    | 'specCode'
    | 'updatedAt'
    | 'validationDigest'
    | 'widthPx';

  export interface Links {
    readonly custodyRecords: ShashinCustodyRecord.ObjectSet;
    readonly registeringBlueprint: $SingleLinkAccessor<BlueprintRegistryEntry>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BackgroundHex'
     */
    readonly backgroundHex: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DpiValue'
     */
    readonly dpiValue: $PropType['double'] | undefined;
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
     *   display name: 'FaceRatioMin'
     */
    readonly faceRatioMin: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HeightPx'
     */
    readonly heightPx: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpecCode'
     */
    readonly specCode: $PropType['string'] | undefined;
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
     *   display name: 'WidthPx'
     */
    readonly widthPx: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ShomeishashinSpec, ShomeishashinSpec.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShomeishashinSpec.Props = keyof ShomeishashinSpec.Props,
  > = $Osdk.Instance<ShomeishashinSpec, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShomeishashinSpec.Props = keyof ShomeishashinSpec.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ShomeishashinSpec extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ShomeishashinSpec';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ShomeishashinSpec.ObjectSet;
    props: ShomeishashinSpec.Props;
    linksType: ShomeishashinSpec.Links;
    strictProps: ShomeishashinSpec.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ShomeishashinSpec';
    description: 'A passport or resume photo specification record defining pixel dimensions, DPI, background color, and face positioning rules.';
    displayName: '証明写真仕様';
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
      custodyRecords: $ObjectMetadata.Link<ShashinCustodyRecord, true>;
      registeringBlueprint: $ObjectMetadata.Link<BlueprintRegistryEntry, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BackgroundHex'
       */
      backgroundHex: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DpiValue'
       */
      dpiValue: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'FaceRatioMin'
       */
      faceRatioMin: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HeightPx'
       */
      heightPx: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpecCode'
       */
      specCode: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'WidthPx'
       */
      widthPx: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.ShomeishashinSpec';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ShomeishashinSpec = {
  type: 'object',
  apiName: 'ShomeishashinSpec',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ShomeishashinSpec',
  },
} satisfies ShomeishashinSpec & { internalDoNotUseMetadata: { rid: string } } as ShomeishashinSpec;
