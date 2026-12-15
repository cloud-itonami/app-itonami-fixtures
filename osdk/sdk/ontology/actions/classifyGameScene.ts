import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace classifyGameScene {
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
    elementCount: {
      displayName: 'ElementCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isDemo: {
      displayName: 'IsDemo';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scenePath: {
      displayName: 'ScenePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sceneType: {
      displayName: 'SceneType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Assign a scene type classification and update element count metadata.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly elementCount: ActionParam.PrimitiveType<'integer'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDemo?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scenePath: ActionParam.PrimitiveType<'string'>;

    readonly sceneType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assign a scene type classification and update element count metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: classifyGameScene.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<classifyGameScene.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assign a scene type classification and update element count metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} elementCount
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDemo]
 * @param {ActionParam.PrimitiveType<"string">} scenePath
 * @param {ActionParam.PrimitiveType<"string">} sceneType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface classifyGameScene extends ActionDefinition<classifyGameScene.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'classifyGameScene';
    description: 'Assign a scene type classification and update element count metadata.';
    displayName: 'Classify Game Scene';
    modifiedEntities: {
      KamiScene: {
        created: true;
        modified: false;
      };
    };
    parameters: classifyGameScene.ParamsDefinition;
    rid: 'ri.action.classify-game-scene';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'classify-game-scene';

    signatures: classifyGameScene.Signatures;
  };
  apiName: 'classifyGameScene';
  type: 'action';
  unsanitizedApiName: 'classify-game-scene';
  osdkMetadata: typeof $osdkMetadata;
}

export const classifyGameScene: classifyGameScene = {
  apiName: 'classifyGameScene',
  type: 'action',
  unsanitizedApiName: 'classify-game-scene',
  osdkMetadata: $osdkMetadata,
};
