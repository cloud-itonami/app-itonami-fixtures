export const REPO_FULL_NAME = "cloud-itonami/app-itonami-fixtures" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-fixtures-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kamiappfixtures" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiFixtures" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kami App Fixtures Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for EDN fixture artifacts, game scenes, and provider contracts used by KAMI Clojure app crates." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kami-app-fixtures-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FixtureArtifact": "entityId",
  "KamiGame": "entityId",
  "KamiScene": "entityId",
  "ProviderContract": "entityId",
  "BlueprintDefinition": "entityId",
  "KotobaDependency": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-fixture-artifact": {
    "objectType": "FixtureArtifact",
    "primaryKey": "entityId"
  },
  "classify-game-scene": {
    "objectType": "KamiScene",
    "primaryKey": "entityId"
  },
  "validate-provider-contract": {
    "objectType": "ProviderContract",
    "primaryKey": "entityId"
  },
  "verify-blueprint-isic": {
    "objectType": "BlueprintDefinition",
    "primaryKey": "entityId"
  },
  "pin-kotoba-dependency": {
    "objectType": "KotobaDependency",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
