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
    backgroundHex: {
      displayName: 'BackgroundHex';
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
    dpiValue: {
      displayName: 'DpiValue';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    faceRatioMin: {
      displayName: 'FaceRatioMin';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    heightPx: {
      displayName: 'HeightPx';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    specCode: {
      displayName: 'SpecCode';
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
    widthPx: {
      displayName: 'WidthPx';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Sets isActive to false on a photo specification, preventing new conversions from referencing it.
   */
  export interface Params {
    readonly backgroundHex?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dpiValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly faceRatioMin?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly heightPx: ActionParam.PrimitiveType<'integer'>;

    readonly specCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly widthPx: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets isActive to false on a photo specification, preventing new conversions from referencing it.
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
 * Sets isActive to false on a photo specification, preventing new conversions from referencing it.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [backgroundHex]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [dpiValue]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [faceRatioMin]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} heightPx
 * @param {ActionParam.PrimitiveType<"string">} specCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} widthPx
 */
export interface deprecateShomeishashinSpec extends ActionDefinition<deprecateShomeishashinSpec.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deprecateShomeishashinSpec';
    description: 'Sets isActive to false on a photo specification, preventing new conversions from referencing it.';
    displayName: '仕様廃止';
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
