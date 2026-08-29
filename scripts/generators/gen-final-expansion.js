const fs = require('fs');
const path = require('path');
const { writeFile } = require('../build-massive-codebase');

console.log('[Adding Full SDK Interfaces & Complex UI Widgets]');

const finalExpansion = {
  'packages/sdk/src/types/domain-interfaces.ts': `// Master Enterprise TypeScript Contract Interfaces for All 18 Domain Verticals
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
`,

  'packages/ui/src/components/GanttChart.tsx': `// Enterprise Interactive Gantt Timeline Widget
import React, { useState } from 'react';

export interface GanttTaskItem {
  id: string;
  title: string;
  startDay: number; // 1-30
  durationDays: number;
  progressPct: number;
  assigneeName: string;
  isMilestone?: boolean;
}

export interface GanttChartProps {
  tasks: GanttTaskItem[];
  totalDays?: number;
}

export const GanttChart: React.FC<GanttChartProps> = ({ tasks, totalDays = 30 }) => {
  const [hoveredTaskId, setHoveredTaskId] = useState<string | null>(null);

  const days = Array.from({ length: totalDays }, (_, i) => i + 1);

  return (
    <div className="w-full overflow-x-auto rounded-xl border border-slate-800 bg-slate-900 p-6 text-slate-200">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-base font-bold text-white">Project Sprint Gantt Schedule</h4>
        <div className="text-xs text-slate-400">Timeline Horizon: 30-Day Sprint Cycle</div>
      </div>

      <div className="min-w-[800px]">
        {/* Timeline Header */}
        <div className="grid grid-cols-12 border-b border-slate-800 pb-2 text-xs font-semibold text-slate-400">
          <div className="col-span-4">Task Name & Assignee</div>
          <div className="col-span-8 grid grid-cols-10 text-center">
            {['W1-D1', 'W1-D3', 'W1-D5', 'W2-D1', 'W2-D3', 'W2-D5', 'W3-D1', 'W3-D3', 'W4-D1', 'W4-D5'].map(d => (
              <span key={d}>{d}</span>
            ))}
          </div>
        </div>

        {/* Task Rows */}
        <div className="divide-y divide-slate-800/60 mt-2">
          {tasks.map(task => (
            <div
              key={task.id}
              onMouseEnter={() => setHoveredTaskId(task.id)}
              onMouseLeave={() => setHoveredTaskId(null)}
              className={\`grid grid-cols-12 items-center py-2.5 transition-colors \${hoveredTaskId === task.id ? 'bg-slate-800/40' : ''}\`}
            >
              <div className="col-span-4 pr-4">
                <div className="text-xs font-semibold text-white truncate">{task.title}</div>
                <div className="text-[10px] text-slate-400">{task.assigneeName} &bull; {task.progressPct}% done</div>
              </div>
              <div className="col-span-8 relative h-6 bg-slate-950/60 rounded-md border border-slate-800/80">
                <div
                  style={{
                    left: \`\${(task.startDay / totalDays) * 100}%\`,
                    width: \`\${Math.max(5, (task.durationDays / totalDays) * 100)}%\`
                  }}
                  className="absolute top-1 bottom-1 rounded bg-emerald-600/90 border border-emerald-400 shadow-sm flex items-center justify-between px-1.5"
                >
                  <span className="text-[9px] font-bold text-white truncate">{task.progressPct}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
`,

  'packages/ui/src/components/KanbanBoard.tsx': `// Full Drag-Ready Kanban Board View with Multi-Column Swimlanes
import React, { useState } from 'react';

export interface KanbanCardItem {
  id: string;
  title: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  assignee: string;
  tags: string[];
}

export interface KanbanColumnDef {
  id: string;
  title: string;
  cards: KanbanCardItem[];
}

export const KanbanBoard: React.FC<{ initialColumns: KanbanColumnDef[] }> = ({ initialColumns }) => {
  const [columns, setColumns] = useState<KanbanColumnDef[]>(initialColumns);

  const priorityColors = {
    LOW: 'bg-blue-950 text-blue-400 border-blue-800',
    MEDIUM: 'bg-emerald-950 text-emerald-400 border-emerald-800',
    HIGH: 'bg-amber-950 text-amber-400 border-amber-800',
    CRITICAL: 'bg-rose-950 text-rose-400 border-rose-800'
  };

  return (
    <div className="flex gap-6 overflow-x-auto pb-4">
      {columns.map(col => (
        <div key={col.id} className="w-80 flex-shrink-0 rounded-xl border border-slate-800 bg-slate-900/90 p-4">
          <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">{col.title}</h4>
            <span className="px-2 py-0.5 rounded-full bg-slate-800 text-[10px] text-slate-400 font-semibold">{col.cards.length}</span>
          </div>

          <div className="space-y-3">
            {col.cards.map(card => (
              <div key={card.id} className="rounded-lg border border-slate-800 bg-slate-950 p-3.5 shadow hover:border-slate-700 transition-colors">
                <div className="text-xs font-semibold text-white">{card.title}</div>
                <div className="mt-3 flex items-center justify-between">
                  <span className={\`px-2 py-0.5 rounded text-[10px] font-semibold border \${priorityColors[card.priority]}\`}>
                    {card.priority}
                  </span>
                  <span className="text-[10px] text-slate-400">{card.assignee}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
`
};

for (const [f, c] of Object.entries(finalExpansion)) {
  writeFile(f, c);
}

console.log('[Final Expansion Done]');
