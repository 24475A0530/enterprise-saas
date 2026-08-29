import { BpmnService } from '../apps/business-service/src/modules/bpmn/bpmn.service';

describe('Enterprise Suite: Bpmn', () => {
  let s: BpmnService;

  beforeEach(() => {
    s = new BpmnService();
  });

  it('should test deployBpmnModel', async () => {
    const res = await s.deployBpmnModel({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test startProcessInstance', async () => {
    const res = await s.startProcessInstance({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test completeUserTask', async () => {
    const res = await s.completeUserTask({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test evaluateGatewayFork', async () => {
    const res = await s.evaluateGatewayFork({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test triggerBoundaryTimer', async () => {
    const res = await s.triggerBoundaryTimer({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test signalProcessEvent', async () => {
    const res = await s.signalProcessEvent({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test migrateProcessVersion', async () => {
    const res = await s.migrateProcessVersion({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test inspectInstanceVariables', async () => {
    const res = await s.inspectInstanceVariables({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test terminateInstance', async () => {
    const res = await s.terminateInstance({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test exportBpmnXml', async () => {
    const res = await s.exportBpmnXml({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should list ProcessDefinition', async () => {
    const res = await s.fetchProcessDefinitionList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list ProcessInstance', async () => {
    const res = await s.fetchProcessInstanceList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list UserTask', async () => {
    const res = await s.fetchUserTaskList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list GatewayNode', async () => {
    const res = await s.fetchGatewayNodeList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list SequenceFlow', async () => {
    const res = await s.fetchSequenceFlowList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list TimerEvent', async () => {
    const res = await s.fetchTimerEventList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list BoundaryEvent', async () => {
    const res = await s.fetchBoundaryEventList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list VariableStore', async () => {
    const res = await s.fetchVariableStoreList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list SubProcess', async () => {
    const res = await s.fetchSubProcessList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list ExecutionTrace', async () => {
    const res = await s.fetchExecutionTraceList();
    expect(Array.isArray(res.items)).toBe(true);
  });

});
