import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitInsuranceApplication {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicantDob: {
      displayName: 'ApplicantDob';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    applicantName: {
      displayName: 'ApplicantName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    coverageAmount: {
      displayName: 'CoverageAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    kycComplete: {
      displayName: 'KycComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    policyTermYears: {
      displayName: 'PolicyTermYears';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    submissionTimestamp: {
      displayName: 'SubmissionTimestamp';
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
   * Creates a new insurance application record from applicant intake data, triggering the underwriting pipeline.
   */
  export interface Params {
    readonly applicantDob: ActionParam.PrimitiveType<'timestamp'>;

    readonly applicantName: ActionParam.PrimitiveType<'string'>;

    readonly coverageAmount: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly kycComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly policyTermYears?: ActionParam.PrimitiveType<'integer'> | null;

    readonly submissionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new insurance application record from applicant intake data, triggering the underwriting pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitInsuranceApplication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitInsuranceApplication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new insurance application record from applicant intake data, triggering the underwriting pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} applicantDob
 * @param {ActionParam.PrimitiveType<"string">} applicantName
 * @param {ActionParam.PrimitiveType<"double">} coverageAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [kycComplete]
 * @param {ActionParam.PrimitiveType<"integer">} [policyTermYears]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submissionTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitInsuranceApplication extends ActionDefinition<submitInsuranceApplication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitInsuranceApplication';
    description: 'Creates a new insurance application record from applicant intake data, triggering the underwriting pipeline.';
    displayName: 'Submit Insurance Application';
    modifiedEntities: {
      InsuranceApplication: {
        created: true;
        modified: false;
      };
    };
    parameters: submitInsuranceApplication.ParamsDefinition;
    rid: 'ri.action.submit-insurance-application';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-insurance-application';

    signatures: submitInsuranceApplication.Signatures;
  };
  apiName: 'submitInsuranceApplication';
  type: 'action';
  unsanitizedApiName: 'submit-insurance-application';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitInsuranceApplication: submitInsuranceApplication = {
  apiName: 'submitInsuranceApplication',
  type: 'action',
  unsanitizedApiName: 'submit-insurance-application',
  osdkMetadata: $osdkMetadata,
};
