import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace draftDesignProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    analysisDraft: {
      displayName: 'AnalysisDraft';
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
    effectState: {
      displayName: 'EffectState';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    proposalTitle: {
      displayName: 'ProposalTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    safetyReviewDraft: {
      displayName: 'SafetyReviewDraft';
      multiplicity: false;
      nullable: true;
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
   * Creates a new engineering design proposal with process calculations and safety review draft for a registered project.
   */
  export interface Params {
    readonly analysisDraft: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectState: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly proposalTitle: ActionParam.PrimitiveType<'string'>;

    readonly safetyReviewDraft?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new engineering design proposal with process calculations and safety review draft for a registered project.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: draftDesignProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<draftDesignProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new engineering design proposal with process calculations and safety review draft for a registered project.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} analysisDraft
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} effectState
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} proposalTitle
 * @param {ActionParam.PrimitiveType<"string">} [safetyReviewDraft]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface draftDesignProposal extends ActionDefinition<draftDesignProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'draftDesignProposal';
    description: 'Creates a new engineering design proposal with process calculations and safety review draft for a registered project.';
    displayName: 'Draft Design Proposal';
    modifiedEntities: {
      DesignProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: draftDesignProposal.ParamsDefinition;
    rid: 'ri.action.draft-design-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'draft-design-proposal';

    signatures: draftDesignProposal.Signatures;
  };
  apiName: 'draftDesignProposal';
  type: 'action';
  unsanitizedApiName: 'draft-design-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const draftDesignProposal: draftDesignProposal = {
  apiName: 'draftDesignProposal',
  type: 'action',
  unsanitizedApiName: 'draft-design-proposal',
  osdkMetadata: $osdkMetadata,
};
