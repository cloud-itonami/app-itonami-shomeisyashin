import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-shomeisyashin under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objShomeishashinSpec = defineObject({
  apiName: "ShomeishashinSpec",
  displayName: "証明写真仕様",
  pluralDisplayName: "証明写真仕様s",
  description: "A passport or resume photo specification record defining pixel dimensions, DPI, background color, and face positioning rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specCode: str(),
    widthPx: int(),
    heightPx: int(),
    dpiValue: dbl(),
    backgroundHex: str(),
    faceRatioMin: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShashinCustodyRecord = defineObject({
  apiName: "ShashinCustodyRecord",
  displayName: "写真保管記録",
  pluralDisplayName: "写真保管記録s",
  description: "A custody record tracking the provenance, byte-level integrity, and cryptographic verification of a stored photo artifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceTreeHash: str(),
    byteCount: int(),
    fileCount: int(),
    isVerified: bool(),
    verifiedAt: ts(),
    custodyChainDepth: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotodamaArtifact = defineObject({
  apiName: "KotodamaArtifact",
  displayName: "言霊アーティファクト",
  pluralDisplayName: "言霊アーティファクトs",
  description: "A Kotodama S-form artifact record containing the JSON-LD manifest and WASM module reference for a deployable unit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactHash: str(),
    wasmModuleRef: str(),
    svelteEntryPath: str(),
    buildTarget: str(),
    isDeployable: bool(),
    lastBuiltAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlueprintRegistryEntry = defineObject({
  apiName: "BlueprintRegistryEntry",
  displayName: "設計図登録",
  pluralDisplayName: "設計図登録s",
  description: "A registry entry linking a blueprint.edn definition to its ISIC Rev.5 classification and domain tag.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    isicCode: str(),
    domainTag: str(),
    waveNumber: int(),
    isRegistered: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationLedger = defineObject({
  apiName: "MigrationLedger",
  displayName: "移行台帳",
  pluralDisplayName: "移行台帳s",
  description: "A migration ledger record tracking source-to-target extraction, byte-level reconciliation, and custody chain continuity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceRepo: str(),
    sourceByteTotal: int(),
    targetByteTotal: int(),
    bytesMatch: bool(),
    migratedAt: ts(),
    migrationStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSpecGovernsCustody = defineLink({
  apiName: "specGovernsCustody",
  one: {
    object: objShomeishashinSpec,
    metadata: {
      apiName: "custodyRecords",
      displayName: "custodyRecords",
      pluralDisplayName: "custodyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShashinCustodyRecord,
    metadata: {
      apiName: "governingSpec",
      displayName: "governingSpec",
      pluralDisplayName: "governingSpec",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCustodyContainsArtifact = defineLink({
  apiName: "custodyContainsArtifact",
  one: {
    object: objShashinCustodyRecord,
    metadata: {
      apiName: "kotodamaArtifacts",
      displayName: "kotodamaArtifacts",
      pluralDisplayName: "kotodamaArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotodamaArtifact,
    metadata: {
      apiName: "custodyRecord",
      displayName: "custodyRecord",
      pluralDisplayName: "custodyRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBlueprintRegistersEntry = defineLink({
  apiName: "blueprintRegistersEntry",
  one: {
    object: objBlueprintRegistryEntry,
    metadata: {
      apiName: "governedSpecs",
      displayName: "governedSpecs",
      pluralDisplayName: "governedSpecs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShomeishashinSpec,
    metadata: {
      apiName: "registeringBlueprint",
      displayName: "registeringBlueprint",
      pluralDisplayName: "registeringBlueprint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationTracksCustody = defineLink({
  apiName: "migrationTracksCustody",
  one: {
    object: objMigrationLedger,
    metadata: {
      apiName: "custodyRecords",
      displayName: "custodyRecords",
      pluralDisplayName: "custodyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShashinCustodyRecord,
    metadata: {
      apiName: "trackingMigration",
      displayName: "trackingMigration",
      pluralDisplayName: "trackingMigration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArtifactBuildsFromBlueprint = defineLink({
  apiName: "artifactBuildsFromBlueprint",
  one: {
    object: objKotodamaArtifact,
    metadata: {
      apiName: "sourceBlueprints",
      displayName: "sourceBlueprints",
      pluralDisplayName: "sourceBlueprints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlueprintRegistryEntry,
    metadata: {
      apiName: "builtArtifacts",
      displayName: "builtArtifacts",
      pluralDisplayName: "builtArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyShashinCustody = defineCreateObjectAction({
  objectType: objShashinCustodyRecord,
  apiName: "verify-shashin-custody",
  displayName: "保管検証",
  description: "Runs cryptographic verification against the source tree hash and byte count to confirm custody integrity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceTreeHash: reqStr(),
    byteCount: reqInt(),
    fileCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterBlueprintEntry = defineCreateObjectAction({
  objectType: objBlueprintRegistryEntry,
  apiName: "register-blueprint-entry",
  displayName: "設計図登録",
  description: "Registers a new blueprint.edn definition into the Itonami registry with ISIC Rev.5 classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintId: reqStr(),
    isicCode: reqStr(),
    domainTag: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteKotodamaArtifact = defineCreateObjectAction({
  objectType: objKotodamaArtifact,
  apiName: "promote-kotodama-artifact",
  displayName: "言霊昇格",
  description: "Marks a Kotodama artifact as deployable after passing build and manifest validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactHash: reqStr(),
    wasmModuleRef: reqStr(),
    svelteEntryPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReconcileMigrationLedger = defineCreateObjectAction({
  objectType: objMigrationLedger,
  apiName: "reconcile-migration-ledger",
  displayName: "移行照合",
  description: "Reconciles source and target byte totals and updates the bytesMatch flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceRepo: reqStr(),
    sourceByteTotal: reqInt(),
    targetByteTotal: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeprecateShomeishashinSpec = defineCreateObjectAction({
  objectType: objShomeishashinSpec,
  apiName: "deprecate-shomeishashin-spec",
  displayName: "仕様廃止",
  description: "Sets isActive to false on a photo specification, preventing new conversions from referencing it.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specCode: reqStr(),
    widthPx: reqInt(),
    heightPx: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
