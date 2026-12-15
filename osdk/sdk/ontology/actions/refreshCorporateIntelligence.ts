import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshCorporateIntelligence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: true;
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
    enrichmentTimestamp: {
      displayName: 'EnrichmentTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entityLegalName: {
      displayName: 'EntityLegalName';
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
    ownershipStructure: {
      displayName: 'OwnershipStructure';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sanctionsFlag: {
      displayName: 'SanctionsFlag';
      multiplicity: false;
      nullable: false;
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
   * Triggers a re-enrichment of corporate intelligence data for an application's associated entities, checking for sanctions and ownership changes.
   */
  export interface Params {
    readonly confidenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enrichmentTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entityLegalName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ownershipStructure: ActionParam.PrimitiveType<'string'>;

    readonly sanctionsFlag: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a re-enrichment of corporate intelligence data for an application's associated entities, checking for sanctions and ownership changes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshCorporateIntelligence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshCorporateIntelligence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a re-enrichment of corporate intelligence data for an application's associated entities, checking for sanctions and ownership changes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [confidenceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [enrichmentTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} entityLegalName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ownershipStructure
 * @param {ActionParam.PrimitiveType<"boolean">} sanctionsFlag
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshCorporateIntelligence extends ActionDefinition<refreshCorporateIntelligence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshCorporateIntelligence';
    description: "Triggers a re-enrichment of corporate intelligence data for an application's associated entities, checking for sanctions and ownership changes.";
    displayName: 'Refresh Corporate Intelligence';
    modifiedEntities: {
      CorporateIntelligence: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshCorporateIntelligence.ParamsDefinition;
    rid: 'ri.action.refresh-corporate-intelligence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-corporate-intelligence';

    signatures: refreshCorporateIntelligence.Signatures;
  };
  apiName: 'refreshCorporateIntelligence';
  type: 'action';
  unsanitizedApiName: 'refresh-corporate-intelligence';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshCorporateIntelligence: refreshCorporateIntelligence = {
  apiName: 'refreshCorporateIntelligence',
  type: 'action',
  unsanitizedApiName: 'refresh-corporate-intelligence',
  osdkMetadata: $osdkMetadata,
};
