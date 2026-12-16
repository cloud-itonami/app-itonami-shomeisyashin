import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objShomeishashinSpec = defineObject({
  apiName: "ShomeishashinSpec",
  displayName: "Shomeishashin Specification",
  pluralDisplayName: "Shomeishashin Specifications",
  description: "Immutable specification record for the shomeisyashin ID-photo conversion service, including ISIC classification and source provenance.",
  primaryKeyPropertyApiName: "specId",
  titlePropertyApiName: "specId",
  implementsInterfaces: interfaceMapping,
  properties: {
    specId: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    sourceFileCount: int(),
    sourceByteTotal: int(),
    artifactId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlueprintRegistryEntry = defineObject({
  apiName: "BlueprintRegistryEntry",
  displayName: "Blueprint Registry Entry",
  pluralDisplayName: "Blueprint Registry Entrys",
  description: "Registry entry linking a blueprint.edn definition to its ISIC classification and domain metadata.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    blueprintId: str(),
    blueprintName: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    registeredAt: ts(),
    specId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotodamaArtifact = defineObject({
  apiName: "KotodamaArtifact",
  displayName: "Kotodama Artifact",
  pluralDisplayName: "Kotodama Artifacts",
  description: "Kotodama S-form artifact representing a governed ontology or SDK bundle with execution-mode and egress posture.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    promotedAt: ts(),
    svelteEntryBytes: int(),
    statusLabel: str(),
    entryId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShashinCustodyRecord = defineObject({
  apiName: "ShashinCustodyRecord",
  displayName: "Shashin Custody Record",
  pluralDisplayName: "Shashin Custody Records",
  description: "Custody record tracking byte-exact provenance and cryptographic verification of repository files.",
  primaryKeyPropertyApiName: "custodyId",
  titlePropertyApiName: "custodyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    custodyId: str(),
    fileCount: int(),
    byteTotal: int(),
    sha256Digest: str(),
    custodyVerified: bool(),
    verifiedAt: ts(),
    specId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationLedger = defineObject({
  apiName: "MigrationLedger",
  displayName: "Migration Ledger",
  pluralDisplayName: "Migration Ledgers",
  description: "Ledger recording migration events and reconciliation state for the shomeisyashin repository.",
  primaryKeyPropertyApiName: "ledgerId",
  titlePropertyApiName: "ledgerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerId: str(),
    migrationWave: int(),
    reconciled: bool(),
    reconciledAt: ts(),
    sourceCommitHash: str(),
    entryCount: int(),
    custodyId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSpecHasBlueprintEntry = defineLink({
  apiName: "specHasBlueprintEntry",
  one: {
    object: objShomeishashinSpec,
    metadata: {
      apiName: "blueprintEntries",
      displayName: "blueprintEntries",
      pluralDisplayName: "blueprintEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlueprintRegistryEntry,
    metadata: {
      apiName: "specRecord",
      displayName: "specRecord",
      pluralDisplayName: "specRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "specId",
});

export const linkBlueprintEntryProducesArtifact = defineLink({
  apiName: "blueprintEntryProducesArtifact",
  one: {
    object: objBlueprintRegistryEntry,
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
      apiName: "blueprintEntry",
      displayName: "blueprintEntry",
      pluralDisplayName: "blueprintEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const linkSpecHasCustodyRecord = defineLink({
  apiName: "specHasCustodyRecord",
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
      apiName: "specRecord",
      displayName: "specRecord",
      pluralDisplayName: "specRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "specId",
});

export const linkCustodyRecordTracksMigration = defineLink({
  apiName: "custodyRecordTracksMigration",
  one: {
    object: objShashinCustodyRecord,
    metadata: {
      apiName: "migrationLedgers",
      displayName: "migrationLedgers",
      pluralDisplayName: "migrationLedgers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMigrationLedger,
    metadata: {
      apiName: "custodyRecord",
      displayName: "custodyRecord",
      pluralDisplayName: "custodyRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "custodyId",
});

export const linkArtifactGovernedBySpec = defineLink({
  apiName: "artifactGovernedBySpec",
  one: {
    object: objKotodamaArtifact,
    metadata: {
      apiName: "governingSpecs",
      displayName: "governingSpecs",
      pluralDisplayName: "governingSpecs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShomeishashinSpec,
    metadata: {
      apiName: "artifact",
      displayName: "artifact",
      pluralDisplayName: "artifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "artifactId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "shomeisyashinCustodyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "shomeisyashinCustodyGovernedRecords",
      displayName: "shomeisyashinCustodyGovernedRecords",
      pluralDisplayName: "shomeisyashinCustodyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShomeishashinSpec,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "shomeisyashinCustodyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "shomeisyashinCustodyDomainItems",
      displayName: "shomeisyashinCustodyDomainItems",
      pluralDisplayName: "shomeisyashinCustodyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShomeishashinSpec,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterBlueprintEntry = defineCreateObjectAction({
  objectType: objBlueprintRegistryEntry,
  apiName: "register-blueprint-entry",
  displayName: "Register Blueprint Entry",
  description: "Registers a new blueprint.edn entry with ISIC Rev.5 classification validated against the org-un-isic structure table.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    blueprintId: reqStr(),
    blueprintName: reqStr(),
    isicRev5Code: reqStr(),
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
  displayName: "Promote Kotodama Artifact",
  description: "Promotes a Kotodama artifact from VALIDATE_ONLY to VALIDATE_AND_EXECUTE, binding the validation digest.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    promotedAt: reqTs(),
    svelteEntryBytes: reqInt(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyShashinCustody = defineCreateObjectAction({
  objectType: objShashinCustodyRecord,
  apiName: "verify-shashin-custody",
  displayName: "Verify Shashin Custody",
  description: "Runs cryptographic custody verification to confirm byte-exact provenance against the source GitHub tree.",
  status: "active",
  parameterConfiguration: {
    custodyId: reqStr(),
    fileCount: reqInt(),
    byteTotal: reqInt(),
    sha256Digest: reqStr(),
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
  displayName: "Reconcile Migration Ledger",
  description: "Reconciles the migration ledger against the source commit hash and marks the ledger as reconciled.",
  status: "active",
  parameterConfiguration: {
    ledgerId: reqStr(),
    migrationWave: reqInt(),
    reconciled: reqBool(),
    reconciledAt: reqTs(),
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
  displayName: "Deprecate Shomeishashin Spec",
  description: "Marks a shomeishashin specification as deprecated, halting further artifact promotion against it.",
  status: "active",
  parameterConfiguration: {
    specId: reqStr(),
    isicRev5Code: reqStr(),
    domainSlug: reqStr(),
    sourceFileCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
