import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reconcileMigrationLedger {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bytesMatch: {
      displayName: 'BytesMatch';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    migratedAt: {
      displayName: 'MigratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    migrationStatus: {
      displayName: 'MigrationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceByteTotal: {
      displayName: 'SourceByteTotal';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sourceRepo: {
      displayName: 'SourceRepo';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetByteTotal: {
      displayName: 'TargetByteTotal';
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
   * Reconciles source and target byte totals and updates the bytesMatch flag.
   */
  export interface Params {
    readonly bytesMatch?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly migratedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly migrationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceByteTotal: ActionParam.PrimitiveType<'integer'>;

    readonly sourceRepo: ActionParam.PrimitiveType<'string'>;

    readonly targetByteTotal: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Reconciles source and target byte totals and updates the bytesMatch flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reconcileMigrationLedger.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reconcileMigrationLedger.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Reconciles source and target byte totals and updates the bytesMatch flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [bytesMatch]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [migratedAt]
 * @param {ActionParam.PrimitiveType<"string">} [migrationStatus]
 * @param {ActionParam.PrimitiveType<"integer">} sourceByteTotal
 * @param {ActionParam.PrimitiveType<"string">} sourceRepo
 * @param {ActionParam.PrimitiveType<"integer">} targetByteTotal
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reconcileMigrationLedger extends ActionDefinition<reconcileMigrationLedger.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reconcileMigrationLedger';
    description: 'Reconciles source and target byte totals and updates the bytesMatch flag.';
    displayName: '移行照合';
    modifiedEntities: {
      MigrationLedger: {
        created: true;
        modified: false;
      };
    };
    parameters: reconcileMigrationLedger.ParamsDefinition;
    rid: 'ri.action.reconcile-migration-ledger';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reconcile-migration-ledger';

    signatures: reconcileMigrationLedger.Signatures;
  };
  apiName: 'reconcileMigrationLedger';
  type: 'action';
  unsanitizedApiName: 'reconcile-migration-ledger';
  osdkMetadata: typeof $osdkMetadata;
}

export const reconcileMigrationLedger: reconcileMigrationLedger = {
  apiName: 'reconcileMigrationLedger',
  type: 'action',
  unsanitizedApiName: 'reconcile-migration-ledger',
  osdkMetadata: $osdkMetadata,
};
