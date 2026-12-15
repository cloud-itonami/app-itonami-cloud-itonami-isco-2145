import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerChemicalProcessProject {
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
    facilityCode: {
      displayName: 'FacilityCode';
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
    hazardLevel: {
      displayName: 'HazardLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    projectName: {
      displayName: 'ProjectName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    registrationStatus: {
      displayName: 'RegistrationStatus';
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
   * Registers a new chemical process project or facility for design governance, setting registration status to pending.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityCode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly projectName: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly registrationStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new chemical process project or facility for design governance, setting registration status to pending.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerChemicalProcessProject.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerChemicalProcessProject.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new chemical process project or facility for design governance, setting registration status to pending.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} facilityCode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [hazardLevel]
 * @param {ActionParam.PrimitiveType<"string">} projectName
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"string">} registrationStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerChemicalProcessProject extends ActionDefinition<registerChemicalProcessProject.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerChemicalProcessProject';
    description: 'Registers a new chemical process project or facility for design governance, setting registration status to pending.';
    displayName: 'Register Chemical Process Project';
    modifiedEntities: {
      ChemicalProcessProject: {
        created: true;
        modified: false;
      };
    };
    parameters: registerChemicalProcessProject.ParamsDefinition;
    rid: 'ri.action.register-chemical-process-project';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-chemical-process-project';

    signatures: registerChemicalProcessProject.Signatures;
  };
  apiName: 'registerChemicalProcessProject';
  type: 'action';
  unsanitizedApiName: 'register-chemical-process-project';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerChemicalProcessProject: registerChemicalProcessProject = {
  apiName: 'registerChemicalProcessProject',
  type: 'action',
  unsanitizedApiName: 'register-chemical-process-project',
  osdkMetadata: $osdkMetadata,
};
