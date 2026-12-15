import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteKotodamaArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactHash: {
      displayName: 'ArtifactHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    buildTarget: {
      displayName: 'BuildTarget';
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
    isDeployable: {
      displayName: 'IsDeployable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastBuiltAt: {
      displayName: 'LastBuiltAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    svelteEntryPath: {
      displayName: 'SvelteEntryPath';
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
    wasmModuleRef: {
      displayName: 'WasmModuleRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a Kotodama artifact as deployable after passing build and manifest validation.
   */
  export interface Params {
    readonly artifactHash: ActionParam.PrimitiveType<'string'>;

    readonly buildTarget?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeployable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastBuiltAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly svelteEntryPath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wasmModuleRef: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a Kotodama artifact as deployable after passing build and manifest validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteKotodamaArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteKotodamaArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a Kotodama artifact as deployable after passing build and manifest validation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactHash
 * @param {ActionParam.PrimitiveType<"string">} [buildTarget]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeployable]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastBuiltAt]
 * @param {ActionParam.PrimitiveType<"string">} svelteEntryPath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} wasmModuleRef
 */
export interface promoteKotodamaArtifact extends ActionDefinition<promoteKotodamaArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteKotodamaArtifact';
    description: 'Marks a Kotodama artifact as deployable after passing build and manifest validation.';
    displayName: '言霊昇格';
    modifiedEntities: {
      KotodamaArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteKotodamaArtifact.ParamsDefinition;
    rid: 'ri.action.promote-kotodama-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-kotodama-artifact';

    signatures: promoteKotodamaArtifact.Signatures;
  };
  apiName: 'promoteKotodamaArtifact';
  type: 'action';
  unsanitizedApiName: 'promote-kotodama-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteKotodamaArtifact: promoteKotodamaArtifact = {
  apiName: 'promoteKotodamaArtifact',
  type: 'action',
  unsanitizedApiName: 'promote-kotodama-artifact',
  osdkMetadata: $osdkMetadata,
};
