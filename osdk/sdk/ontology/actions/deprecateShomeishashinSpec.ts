import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deprecateShomeishashinSpec {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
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
    domainSlug: {
      displayName: 'DomainSlug';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    isicRev5Code: {
      displayName: 'IsicRev5Code';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceByteTotal: {
      displayName: 'SourceByteTotal';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    sourceFileCount: {
      displayName: 'SourceFileCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    specId: {
      displayName: 'SpecId';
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
   * Marks a shomeishashin specification as deprecated, halting further artifact promotion against it.
   */
  export interface Params {
    readonly artifactId?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly domainSlug: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicRev5Code: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceByteTotal?: ActionParam.PrimitiveType<'integer'> | null;

    readonly sourceFileCount: ActionParam.PrimitiveType<'integer'>;

    readonly specId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a shomeishashin specification as deprecated, halting further artifact promotion against it.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deprecateShomeishashinSpec.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deprecateShomeishashinSpec.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a shomeishashin specification as deprecated, halting further artifact promotion against it.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [artifactId]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} domainSlug
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} isicRev5Code
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [sourceByteTotal]
 * @param {ActionParam.PrimitiveType<"integer">} sourceFileCount
 * @param {ActionParam.PrimitiveType<"string">} specId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deprecateShomeishashinSpec extends ActionDefinition<deprecateShomeishashinSpec.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deprecateShomeishashinSpec';
    description: 'Marks a shomeishashin specification as deprecated, halting further artifact promotion against it.';
    displayName: 'Deprecate Shomeishashin Spec';
    modifiedEntities: {
      ShomeishashinSpec: {
        created: true;
        modified: false;
      };
    };
    parameters: deprecateShomeishashinSpec.ParamsDefinition;
    rid: 'ri.action.deprecate-shomeishashin-spec';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deprecate-shomeishashin-spec';

    signatures: deprecateShomeishashinSpec.Signatures;
  };
  apiName: 'deprecateShomeishashinSpec';
  type: 'action';
  unsanitizedApiName: 'deprecate-shomeishashin-spec';
  osdkMetadata: typeof $osdkMetadata;
}

export const deprecateShomeishashinSpec: deprecateShomeishashinSpec = {
  apiName: 'deprecateShomeishashinSpec',
  type: 'action',
  unsanitizedApiName: 'deprecate-shomeishashin-spec',
  osdkMetadata: $osdkMetadata,
};
