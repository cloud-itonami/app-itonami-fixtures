<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-fixtures — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-fixtures-v1`
- **Display Name**: Kami App Fixtures Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kamiAppFixturesToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kamiAppFixturesToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BlueprintDefinition` (PK: `entityId`) — An EDN blueprint file that classifies a repository domain using ISIC Rev.5 codes and declares its software domain.
- `FixtureArtifact` (PK: `entityId`) — An EDN fixture artifact moved out of Rust app crates, consumed by native app crates or deleted.
- `ProviderContract` (PK: `entityId`) — A split contract EDN file defining provider-side interfaces consumed by app fixtures.
- `KamiGame` (PK: `entityId`) — A Kami game definition containing logic, scene, and optional model resources for play or play3d targets.
- `KamiScene` (PK: `entityId`) — An EDN scene definition file associated with a Kami game, describing the visual or logical scene layout.
- `KotobaDependency` (PK: `entityId`) — A pinned dependency on a kotoba-lang library replacement, tracking git SHA and replacement semantics.
