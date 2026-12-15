import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueProcessSafetyCertification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificationExpiry: {
      displayName: 'CertificationExpiry';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    certificationStatus: {
      displayName: 'CertificationStatus';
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
    signedOffAt: {
      displayName: 'SignedOffAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    signOffEngineerId: {
      displayName: 'SignOffEngineerId';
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
   * Records a licensed engineer's professional sign-off on a design proposal's process safety certification.
   */
  export interface Params {
    readonly certificationExpiry: ActionParam.PrimitiveType<'timestamp'>;

    readonly certificationStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly signedOffAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly signOffEngineerId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a licensed engineer's professional sign-off on a design proposal's process safety certification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueProcessSafetyCertification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueProcessSafetyCertification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a licensed engineer's professional sign-off on a design proposal's process safety certification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} certificationExpiry
 * @param {ActionParam.PrimitiveType<"string">} certificationStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [signedOffAt]
 * @param {ActionParam.PrimitiveType<"string">} signOffEngineerId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueProcessSafetyCertification extends ActionDefinition<issueProcessSafetyCertification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueProcessSafetyCertification';
    description: "Records a licensed engineer's professional sign-off on a design proposal's process safety certification.";
    displayName: 'Issue Process Safety Certification';
    modifiedEntities: {
      ProcessSafetyCertification: {
        created: true;
        modified: false;
      };
    };
    parameters: issueProcessSafetyCertification.ParamsDefinition;
    rid: 'ri.action.issue-process-safety-certification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-process-safety-certification';

    signatures: issueProcessSafetyCertification.Signatures;
  };
  apiName: 'issueProcessSafetyCertification';
  type: 'action';
  unsanitizedApiName: 'issue-process-safety-certification';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueProcessSafetyCertification: issueProcessSafetyCertification = {
  apiName: 'issueProcessSafetyCertification',
  type: 'action',
  unsanitizedApiName: 'issue-process-safety-certification',
  osdkMetadata: $osdkMetadata,
};
