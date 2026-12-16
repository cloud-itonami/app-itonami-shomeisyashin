<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-shomeisyashin — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-shomeisyashin-v1`
- **Display Name**: Shomeishashin Custody Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `shomeisyashinCustodyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `shomeisyashinCustodyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `ShomeishashinSpec` (PK: `specId`) — Immutable specification record for the shomeisyashin ID-photo conversion service, including ISIC classification and source provenance.
- `BlueprintRegistryEntry` (PK: `entryId`) — Registry entry linking a blueprint.edn definition to its ISIC classification and domain metadata.
- `KotodamaArtifact` (PK: `artifactId`) — Kotodama S-form artifact representing a governed ontology or SDK bundle with execution-mode and egress posture.
- `ShashinCustodyRecord` (PK: `custodyId`) — Custody record tracking byte-exact provenance and cryptographic verification of repository files.
- `MigrationLedger` (PK: `ledgerId`) — Ledger recording migration events and reconciliation state for the shomeisyashin repository.
