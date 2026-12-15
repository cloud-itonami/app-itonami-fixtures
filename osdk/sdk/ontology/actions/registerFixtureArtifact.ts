import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerFixtureArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    fixturePath: {
      displayName: 'FixturePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    format: {
      displayName: 'Format';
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
    isExecutable: {
      displayName: 'IsExecutable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Register a new EDN fixture file as a tracked artifact in the ontology.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fixturePath: ActionParam.PrimitiveType<'string'>;

    readonly format: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isExecutable: ActionParam.PrimitiveType<'boolean'>;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new EDN fixture file as a tracked artifact in the ontology.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerFixtureArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerFixtureArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new EDN fixture file as a tracked artifact in the ontology.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fixturePath
 * @param {ActionParam.PrimitiveType<"string">} format
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isExecutable
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerFixtureArtifact extends ActionDefinition<registerFixtureArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerFixtureArtifact';
    description: 'Register a new EDN fixture file as a tracked artifact in the ontology.';
    displayName: 'Register Fixture Artifact';
    modifiedEntities: {
      FixtureArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: registerFixtureArtifact.ParamsDefinition;
    rid: 'ri.action.register-fixture-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-fixture-artifact';

    signatures: registerFixtureArtifact.Signatures;
  };
  apiName: 'registerFixtureArtifact';
  type: 'action';
  unsanitizedApiName: 'register-fixture-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerFixtureArtifact: registerFixtureArtifact = {
  apiName: 'registerFixtureArtifact',
  type: 'action',
  unsanitizedApiName: 'register-fixture-artifact',
  osdkMetadata: $osdkMetadata,
};
