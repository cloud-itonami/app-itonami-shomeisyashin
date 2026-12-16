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
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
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
    promotedAt: {
      displayName: 'PromotedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    statusLabel: {
      displayName: 'StatusLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    svelteEntryBytes: {
      displayName: 'SvelteEntryBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Promotes a Kotodama artifact from VALIDATE_ONLY to VALIDATE_AND_EXECUTE, binding the validation digest.
   */
  export interface Params {
    readonly artifactId: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly promotedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly statusLabel: ActionParam.PrimitiveType<'string'>;

    readonly svelteEntryBytes: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promotes a Kotodama artifact from VALIDATE_ONLY to VALIDATE_AND_EXECUTE, binding the validation digest.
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
 * Promotes a Kotodama artifact from VALIDATE_ONLY to VALIDATE_AND_EXECUTE, binding the validation digest.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactId
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} promotedAt
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} statusLabel
 * @param {ActionParam.PrimitiveType<"integer">} svelteEntryBytes
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteKotodamaArtifact extends ActionDefinition<promoteKotodamaArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteKotodamaArtifact';
    description: 'Promotes a Kotodama artifact from VALIDATE_ONLY to VALIDATE_AND_EXECUTE, binding the validation digest.';
    displayName: 'Promote Kotodama Artifact';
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
