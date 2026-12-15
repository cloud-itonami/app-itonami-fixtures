import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace pinKotobaDependency {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    groupId: {
      displayName: 'GroupId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pinnedSha: {
      displayName: 'PinnedSha';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    replacedNamespace: {
      displayName: 'ReplacedNamespace';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    replacementDate: {
      displayName: 'ReplacementDate';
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
   * Update the pinned git SHA for a Kotoba library replacement dependency.
   */
  export interface Params {
    readonly artifactId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly groupId: ActionParam.PrimitiveType<'string'>;

    readonly pinnedSha?: ActionParam.PrimitiveType<'string'> | null;

    readonly replacedNamespace: ActionParam.PrimitiveType<'string'>;

    readonly replacementDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the pinned git SHA for a Kotoba library replacement dependency.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: pinKotobaDependency.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<pinKotobaDependency.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the pinned git SHA for a Kotoba library replacement dependency.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} groupId
 * @param {ActionParam.PrimitiveType<"string">} [pinnedSha]
 * @param {ActionParam.PrimitiveType<"string">} replacedNamespace
 * @param {ActionParam.PrimitiveType<"timestamp">} [replacementDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface pinKotobaDependency extends ActionDefinition<pinKotobaDependency.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'pinKotobaDependency';
    description: 'Update the pinned git SHA for a Kotoba library replacement dependency.';
    displayName: 'Pin Kotoba Dependency';
    modifiedEntities: {
      KotobaDependency: {
        created: true;
        modified: false;
      };
    };
    parameters: pinKotobaDependency.ParamsDefinition;
    rid: 'ri.action.pin-kotoba-dependency';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'pin-kotoba-dependency';

    signatures: pinKotobaDependency.Signatures;
  };
  apiName: 'pinKotobaDependency';
  type: 'action';
  unsanitizedApiName: 'pin-kotoba-dependency';
  osdkMetadata: typeof $osdkMetadata;
}

export const pinKotobaDependency: pinKotobaDependency = {
  apiName: 'pinKotobaDependency',
  type: 'action',
  unsanitizedApiName: 'pin-kotoba-dependency',
  osdkMetadata: $osdkMetadata,
};
