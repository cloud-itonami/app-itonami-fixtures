export const REPO_FULL_NAME = "cloud-itonami/app-itonami-fixtures" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-fixtures-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kamiappfixtures" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiFixtures" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kami App Fixtures Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for EDN fixture artifacts, blueprint definitions, provider contracts, and Kami game scenes used in the cloud-itonami app-itonami-fixtures repository." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kamiAppFixturesToRepositoryAnchor",
    "fromObject": "BlueprintDefinition",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kamiAppFixturesToCanonicalParent",
    "fromObject": "BlueprintDefinition",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/kami-app-fixtures-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BlueprintDefinition": "entityId",
  "FixtureArtifact": "entityId",
  "ProviderContract": "entityId",
  "KamiGame": "entityId",
  "KamiScene": "entityId",
  "KotobaDependency": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-fixture-artifact": {
    "objectType": "FixtureArtifact",
    "primaryKey": "entityId"
  },
  "validate-provider-contract": {
    "objectType": "ProviderContract",
    "primaryKey": "entityId"
  },
  "classify-game-scene": {
    "objectType": "KamiScene",
    "primaryKey": "entityId"
  },
  "pin-kotoba-dependency": {
    "objectType": "KotobaDependency",
    "primaryKey": "entityId"
  },
  "verify-blueprint-isic": {
    "objectType": "BlueprintDefinition",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
