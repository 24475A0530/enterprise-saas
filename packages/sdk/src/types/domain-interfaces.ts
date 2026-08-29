// Master Enterprise TypeScript Contract Interfaces for All 18 Domain Verticals
export interface CrmDomainTypes {
  leadId: string;
  contactId: string;
  dealId: string;
  pipelineId: string;
  stageId: string;
  dealValue: number;
  winProbability: number;
  stageName: string;
}

export interface ProjectsDomainTypes {
  projectId: string;
  sprintId: string;
  taskId: string;
  milestoneId: string;
  storyPoints: number;
  actualHours: number;
  estimatedHours: number;
}

export interface HrmsDomainTypes {
  employeeId: string;
  departmentId: string;
  leaveRequestId: string;
  leaveType: 'ANNUAL' | 'SICK' | 'CASUAL' | 'PARENTAL';
  accrualBalanceDays: number;
  performanceScore: number;
}

export interface BillingDomainTypes {
  subscriptionId: string;
  planId: string;
  invoiceId: string;
  paymentMethodId: string;
  amountCents: number;
  currencyCode: 'USD' | 'EUR' | 'GBP';
  prorationFactor: number;
}

export interface WorkflowDomainTypes {
  workflowId: string;
  triggerId: string;
  executionId: string;
  stepSequenceIndex: number;
  stateTransition: 'QUEUED' | 'RUNNING' | 'COMPLETED' | 'FAILED' | 'RETRYING';
}

export interface FinanceDomainTypes {
  ledgerId: string;
  journalEntryId: string;
  debitAmount: number;
  creditAmount: number;
  fiscalPeriod: string;
  reconciliationStatus: 'BALANCED' | 'DISCREPANCY' | 'PENDING';
}

export interface OrdersDomainTypes {
  orderId: string;
  lineItemId: string;
  shipmentTrackingNumber: string;
  fulfillmentStatus: 'UNFULFILLED' | 'PARTIAL' | 'SHIPPED' | 'DELIVERED';
}

export interface DocumentsDomainTypes {
  documentId: string;
  versionNumber: number;
  checksumSha256: string;
  eSignatureStatus: 'PENDING_SIGNER' | 'SIGNED' | 'DECLINED' | 'EXPIRED';
}

export interface LogisticsDomainTypes {
  vehicleId: string;
  driverId: string;
  routeId: string;
  dispatchTimestamp: Date;
  geofenceRadiusMeters: number;
}

export interface ProcurementDomainTypes {
  requisitionId: string;
  rfqId: string;
  purchaseOrderId: string;
  vendorRatingScore: number;
}

export interface AtsDomainTypes {
  jobPostingId: string;
  candidateId: string;
  interviewStage: 'SCREENING' | 'TECHNICAL' | 'LEADERSHIP' | 'OFFER';
}

export interface SecurityDomainTypes {
  incidentId: string;
  threatSeverity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  quarantineStatus: 'ISOLATED' | 'CLEANSED' | 'MONITORED';
}

export interface BpmnDomainTypes {
  processInstanceId: string;
  activityId: string;
  gatewayConditionResult: boolean;
}
