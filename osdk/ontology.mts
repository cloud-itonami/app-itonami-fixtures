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
  description: "Common governed interface for cloud-itonami/app-itonami-fixtures under ADR-2608130100 and ADR-0093.",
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

export const objFixtureArtifact = defineObject({
  apiName: "FixtureArtifact",
  displayName: "Fixture Artifact",
  pluralDisplayName: "Fixture Artifacts",
  description: "An EDN fixture file or dataset moved out of a Rust app crate for consumption by KAMI Clojure apps.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fixturePath: str(),
    format: str(),
    isExecutable: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKamiGame = defineObject({
  apiName: "KamiGame",
  displayName: "Kami Game",
  pluralDisplayName: "Kami Games",
  description: "A KAMI play game defined by logic, scene, and optional author metadata within the fixtures repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gameSlug: str(),
    playMode: str(),
    hasAuthor: bool(),
    hasModels: bool(),
    created: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKamiScene = defineObject({
  apiName: "KamiScene",
  displayName: "Kami Scene",
  pluralDisplayName: "Kami Scenes",
  description: "An EDN scene definition file that describes the visual or logical layout of a KAMI game.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scenePath: str(),
    sceneType: str(),
    elementCount: int(),
    isDemo: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProviderContract = defineObject({
  apiName: "ProviderContract",
  displayName: "Provider Contract",
  pluralDisplayName: "Provider Contracts",
  description: "A split contract definition used by KAMI providers to define data exchange boundaries between app crates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractPath: str(),
    contractVersion: str(),
    isSplit: bool(),
    fieldCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlueprintDefinition = defineObject({
  apiName: "BlueprintDefinition",
  displayName: "Blueprint Definition",
  pluralDisplayName: "Blueprint Definitions",
  description: "A blueprint.edn file that classifies a repository within the Itonami registry using ISIC Rev.5 codes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    blueprintName: str(),
    isicCode: str(),
    domainKey: str(),
    registryVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaDependency = defineObject({
  apiName: "KotobaDependency",
  displayName: "Kotoba Dependency",
  pluralDisplayName: "Kotoba Dependencys",
  description: "A pinned dependency on a Kotoba library replacement for a Clojure standard library namespace.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    groupId: str(),
    artifactId: str(),
    replacedNamespace: str(),
    pinnedSha: str(),
    replacementDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGameContainsScene = defineLink({
  apiName: "gameContainsScene",
  one: {
    object: objKamiGame,
    metadata: {
      apiName: "scenes",
      displayName: "scenes",
      pluralDisplayName: "scenes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKamiScene,
    metadata: {
      apiName: "game",
      displayName: "game",
      pluralDisplayName: "game",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSceneBelongsToGame = defineLink({
  apiName: "sceneBelongsToGame",
  one: {
    object: objKamiScene,
    metadata: {
      apiName: "game",
      displayName: "game",
      pluralDisplayName: "game",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKamiGame,
    metadata: {
      apiName: "scenes",
      displayName: "scenes",
      pluralDisplayName: "scenes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFixtureConsumesContract = defineLink({
  apiName: "fixtureConsumesContract",
  one: {
    object: objFixtureArtifact,
    metadata: {
      apiName: "consumedContracts",
      displayName: "consumedContracts",
      pluralDisplayName: "consumedContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProviderContract,
    metadata: {
      apiName: "consumingFixtures",
      displayName: "consumingFixtures",
      pluralDisplayName: "consumingFixtures",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBlueprintClassifiesRepo = defineLink({
  apiName: "blueprintClassifiesRepo",
  one: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "classifiedFixtures",
      displayName: "classifiedFixtures",
      pluralDisplayName: "classifiedFixtures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFixtureArtifact,
    metadata: {
      apiName: "blueprint",
      displayName: "blueprint",
      pluralDisplayName: "blueprint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDependencySupportsGame = defineLink({
  apiName: "dependencySupportsGame",
  one: {
    object: objKotobaDependency,
    metadata: {
      apiName: "supportedGames",
      displayName: "supportedGames",
      pluralDisplayName: "supportedGames",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKamiGame,
    metadata: {
      apiName: "dependencies",
      displayName: "dependencies",
      pluralDisplayName: "dependencies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterFixtureArtifact = defineCreateObjectAction({
  objectType: objFixtureArtifact,
  apiName: "register-fixture-artifact",
  displayName: "Register Fixture Artifact",
  description: "Register a new EDN fixture file as a tracked artifact in the ontology.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fixturePath: reqStr(),
    format: reqStr(),
    isExecutable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifyGameScene = defineCreateObjectAction({
  objectType: objKamiScene,
  apiName: "classify-game-scene",
  displayName: "Classify Game Scene",
  description: "Assign a scene type classification and update element count metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scenePath: reqStr(),
    sceneType: reqStr(),
    elementCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateProviderContract = defineCreateObjectAction({
  objectType: objProviderContract,
  apiName: "validate-provider-contract",
  displayName: "Validate Provider Contract",
  description: "Run schema validation on a provider contract and update version and field count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractPath: reqStr(),
    contractVersion: reqStr(),
    isSplit: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyBlueprintIsic = defineCreateObjectAction({
  objectType: objBlueprintDefinition,
  apiName: "verify-blueprint-isic",
  displayName: "Verify Blueprint ISIC Code",
  description: "Cross-reference the ISIC Rev.5 code against the org-un-isic registry table.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintId: reqStr(),
    blueprintName: reqStr(),
    isicCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPinKotobaDependency = defineCreateObjectAction({
  objectType: objKotobaDependency,
  apiName: "pin-kotoba-dependency",
  displayName: "Pin Kotoba Dependency",
  description: "Update the pinned git SHA for a Kotoba library replacement dependency.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    groupId: reqStr(),
    artifactId: reqStr(),
    replacedNamespace: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
