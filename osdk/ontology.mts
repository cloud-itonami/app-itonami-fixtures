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

export const objBlueprintDefinition = defineObject({
  apiName: "BlueprintDefinition",
  displayName: "Blueprint Definition",
  pluralDisplayName: "Blueprint Definitions",
  description: "An EDN blueprint file that classifies a repository domain using ISIC Rev.5 codes and declares its software domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    blueprintName: str(),
    isicRev5Code: str(),
    domainKeyword: str(),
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

export const objFixtureArtifact = defineObject({
  apiName: "FixtureArtifact",
  displayName: "Fixture Artifact",
  pluralDisplayName: "Fixture Artifacts",
  description: "An EDN fixture artifact moved out of Rust app crates, consumed by native app crates or deleted.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    fixtureCategory: str(),
    isExecutable: bool(),
    registeredAt: ts(),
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

export const objProviderContract = defineObject({
  apiName: "ProviderContract",
  displayName: "Provider Contract",
  pluralDisplayName: "Provider Contracts",
  description: "A split contract EDN file defining provider-side interfaces consumed by app fixtures.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractPath: str(),
    contractVersion: str(),
    lastValidatedAt: ts(),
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

export const objKamiGame = defineObject({
  apiName: "KamiGame",
  displayName: "Kami Game",
  pluralDisplayName: "Kami Games",
  description: "A Kami game definition containing logic, scene, and optional model resources for play or play3d targets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gameSlug: str(),
    playTarget: str(),
    hasLogic: bool(),
    hasAuthor: bool(),
    registeredAt: ts(),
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

export const objKamiScene = defineObject({
  apiName: "KamiScene",
  displayName: "Kami Scene",
  pluralDisplayName: "Kami Scenes",
  description: "An EDN scene definition file associated with a Kami game, describing the visual or logical scene layout.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scenePath: str(),
    sceneFormat: str(),
    renderComplexity: dbl(),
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

export const objKotobaDependency = defineObject({
  apiName: "KotobaDependency",
  displayName: "Kotoba Dependency",
  pluralDisplayName: "Kotoba Dependencys",
  description: "A pinned dependency on a kotoba-lang library replacement, tracking git SHA and replacement semantics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    depGav: str(),
    gitSha: str(),
    replacesClojureLib: str(),
    pinnedAt: ts(),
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

export const linkBlueprintClassifiesFixture = defineLink({
  apiName: "blueprintClassifiesFixture",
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
      apiName: "classifyingBlueprint",
      displayName: "classifyingBlueprint",
      pluralDisplayName: "classifyingBlueprint",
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
      apiName: "parentGame",
      displayName: "parentGame",
      pluralDisplayName: "parentGame",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContractValidatesGame = defineLink({
  apiName: "contractValidatesGame",
  one: {
    object: objProviderContract,
    metadata: {
      apiName: "validatedGames",
      displayName: "validatedGames",
      pluralDisplayName: "validatedGames",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKamiGame,
    metadata: {
      apiName: "validatingContract",
      displayName: "validatingContract",
      pluralDisplayName: "validatingContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFixtureDeclaresDependency = defineLink({
  apiName: "fixtureDeclaresDependency",
  one: {
    object: objFixtureArtifact,
    metadata: {
      apiName: "declaredDependencies",
      displayName: "declaredDependencies",
      pluralDisplayName: "declaredDependencies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaDependency,
    metadata: {
      apiName: "declaringFixtures",
      displayName: "declaringFixtures",
      pluralDisplayName: "declaringFixtures",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kamiAppFixturesToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kamiAppFixturesGovernedRecords",
      displayName: "kamiAppFixturesGovernedRecords",
      pluralDisplayName: "kamiAppFixturesGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlueprintDefinition,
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
  apiName: "kamiAppFixturesToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kamiAppFixturesDomainItems",
      displayName: "kamiAppFixturesDomainItems",
      pluralDisplayName: "kamiAppFixturesDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterFixtureArtifact = defineCreateObjectAction({
  objectType: objFixtureArtifact,
  apiName: "register-fixture-artifact",
  displayName: "Register Fixture Artifact",
  description: "Registers a new EDN fixture artifact from the repository file tree, validating its path and category.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactPath: reqStr(),
    fixtureCategory: reqStr(),
    isExecutable: reqBool(),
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
  description: "Runs contract validation against the provider split_contract.edn, computing the validation digest and updating egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractPath: reqStr(),
    contractVersion: reqStr(),
    lastValidatedAt: reqTs(),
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
  description: "Classifies a Kami scene by format and computes render complexity based on scene.edn contents.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scenePath: reqStr(),
    sceneFormat: reqStr(),
    renderComplexity: reqDbl(),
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
  description: "Pins a kotoba-lang library dependency to a specific git SHA, recording the replacement semantics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    depGav: reqStr(),
    gitSha: reqStr(),
    replacesClojureLib: reqStr(),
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
  displayName: "Verify Blueprint ISIC",
  description: "Verifies that the blueprint's ISIC Rev.5 code matches the registry catalog in cloud-itonami/app-itonami-org-un-isic.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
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
