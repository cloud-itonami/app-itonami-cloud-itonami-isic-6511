import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renderPolicyDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvedPremium: {
      displayName: 'ApprovedPremium';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    auditTrailId: {
      displayName: 'AuditTrailId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionCode: {
      displayName: 'DecisionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionTimestamp: {
      displayName: 'DecisionTimestamp';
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
    governorOverride: {
      displayName: 'GovernorOverride';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Produces a final underwriting decision (bind, decline, refer, or modify) based on the risk assessment and applicable regulatory rules.
   */
  export interface Params {
    readonly approvedPremium: ActionParam.PrimitiveType<'double'>;

    readonly auditTrailId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionCode: ActionParam.PrimitiveType<'string'>;

    readonly decisionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorOverride?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produces a final underwriting decision (bind, decline, refer, or modify) based on the risk assessment and applicable regulatory rules.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renderPolicyDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renderPolicyDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produces a final underwriting decision (bind, decline, refer, or modify) based on the risk assessment and applicable regulatory rules.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} approvedPremium
 * @param {ActionParam.PrimitiveType<"string">} [auditTrailId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} decisionTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorOverride]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renderPolicyDecision extends ActionDefinition<renderPolicyDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renderPolicyDecision';
    description: 'Produces a final underwriting decision (bind, decline, refer, or modify) based on the risk assessment and applicable regulatory rules.';
    displayName: 'Render Policy Decision';
    modifiedEntities: {
      PolicyDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: renderPolicyDecision.ParamsDefinition;
    rid: 'ri.action.render-policy-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'render-policy-decision';

    signatures: renderPolicyDecision.Signatures;
  };
  apiName: 'renderPolicyDecision';
  type: 'action';
  unsanitizedApiName: 'render-policy-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const renderPolicyDecision: renderPolicyDecision = {
  apiName: 'renderPolicyDecision',
  type: 'action',
  unsanitizedApiName: 'render-policy-decision',
  osdkMetadata: $osdkMetadata,
};
