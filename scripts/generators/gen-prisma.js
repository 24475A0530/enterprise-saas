const fs = require('fs');
const path = require('path');
const { writeFile } = require('../utils');

const schemaContent = `// ==============================================================================
// OMNISCALE ENTERPRISE SAAS SCHEMA SPECIFICATION
// Multi-Tenant, Multi-Org, RBAC/ABAC, Billing, CRM, ProjectOps, HRMS, Workflows, BI
// ==============================================================================

generator client {
  provider        = "prisma-client-js"
  previewFeatures = ["fullTextSearch", "metrics", "tracing"]
}

datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")
  directUrl = env("DATABASE_DIRECT_URL")
}

// ------------------------------------------------------------------------------
// ENUMS
// ------------------------------------------------------------------------------

enum TenantStatus {
  PROVISIONING
  ACTIVE
  SUSPENDED
  DEACTIVATED
  ARCHIVED
}

enum UserStatus {
  INVITED
  ACTIVE
  SUSPENDED
  DEACTIVATED
}

enum SubscriptionStatus {
  TRIALING
  ACTIVE
  PAST_DUE
  CANCELED
  UNPAID
  INCOMPLETE
}

enum BillingCycle {
  MONTHLY
  QUARTERLY
  ANNUALLY
}

enum LeadStatus {
  NEW
  CONTACTED
  QUALIFIED
  UNQUALIFIED
  PROPOSAL_SENT
  CONVERTED
  LOST
}

enum DealStageType {
  DISCOVERY
  QUALIFICATION
  PROPOSAL
  NEGOTIATION
  CLOSED_WON
  CLOSED_LOST
}

enum Priority {
  LOW
  MEDIUM
  HIGH
  URGENT
  CRITICAL
}

enum TaskStatus {
  BACKLOG
  TODO
  IN_PROGRESS
  IN_REVIEW
  BLOCKED
  COMPLETED
  CANCELLED
}

enum LeaveStatus {
  PENDING_MANAGER
  PENDING_HR
  APPROVED
  REJECTED
  CANCELLED
}

enum WorkflowStatus {
  DRAFT
  ACTIVE
  PAUSED
  ARCHIVED
}

enum ExecutionStatus {
  QUEUED
  RUNNING
  COMPLETED
  FAILED
  TIMED_OUT
  CANCELLED
}

enum AuditAction {
  CREATE
  READ
  UPDATE
  DELETE
  LOGIN
  LOGOUT
  PASSWORD_RESET
  ROLE_CHANGE
  API_KEY_CREATE
  API_KEY_REVOKE
  EXPORT_DATA
  SECURITY_VIOLATION
}

enum IntegrationType {
  SLACK
  MICROSOFT_TEAMS
  GITHUB
  JIRA
  SALESFORCE
  HUBSPOT
  CUSTOM_WEBHOOK
}

// ------------------------------------------------------------------------------
// SECTION 1: TENANCY & ISOLATION HIERARCHY
// ------------------------------------------------------------------------------

model Tenant {
  id               String          @id @default(cuid())
  slug             String          @unique
  name             String
  legalName        String?
  status           TenantStatus    @default(ACTIVE)
  domain           String?         @unique
  customDomains    CustomDomain[]
  tier             String          @default("starter")
  settings         TenantSetting?
  auditConfig      TenantAuditConfig?
  createdAt        DateTime        @default(now())
  updatedAt        DateTime        @updatedAt
  deletedAt        DateTime?

  // Relations
  organizations    Organization[]
  users            User[]
  roles            Role[]
  apiKeys          ApiKey[]
  auditLogs        AuditLog[]
  subscriptions    Subscription[]
  usageRecords     UsageRecord[]
  invoices         Invoice[]
  leads            Lead[]
  contacts         Contact[]
  companies        Company[]
  dealPipelines    DealPipeline[]
  deals            Deal[]
  projects         Project[]
  departments      Department[]
  employees        Employee[]
  workflows        Workflow[]
  webhookEndpoints WebhookEndpoint[]
  dashboards       Dashboard[]
  integrations     IntegrationConnection[]

  @@index([slug])
  @@index([status])
  @@map("tenants")
}

model CustomDomain {
  id          String   @id @default(cuid())
  tenantId    String
  domain      String   @unique
  isVerified  Boolean  @default(false)
  sslStatus   String   @default("pending")
  dnsTxtToken String   @default(cuid())
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  tenant      Tenant   @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  @@map("custom_domains")
}

model TenantSetting {
  id                   String   @id @default(cuid())
  tenantId             String   @unique
  themePrimaryColor    String   @default("#16a34a")
  logoUrl              String?
  faviconUrl           String?
  defaultTimezone      String   @default("UTC")
  defaultCurrency      String   @default("USD")
  enforce2FA           Boolean  @default(false)
  sessionTimeoutMinutes Int     @default(120)
  allowedIpRanges      String[] @default([])
  metadata             Json     @default("{}")
  createdAt            DateTime @default(now())
  updatedAt            DateTime @updatedAt

  tenant               Tenant   @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  @@map("tenant_settings")
}

model TenantAuditConfig {
  id                   String   @id @default(cuid())
  tenantId             String   @unique
  retentionDays        Int      @default(365)
  logReadEvents        Boolean  @default(false)
  exportToS3           Boolean  @default(false)
  s3BucketName         String?
  s3Region             String?
  createdAt            DateTime @default(now())
  updatedAt            DateTime @updatedAt

  tenant               Tenant   @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  @@map("tenant_audit_configs")
}

model Organization {
  id          String      @id @default(cuid())
  tenantId    String
  name        String
  code        String
  taxId       String?
  address     Json?
  workspaces  Workspace[]
  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt

  tenant      Tenant      @relation(fields: [tenantId], references: [id], onDelete: Cascade)

  @@unique([tenantId, code])
  @@map("organizations")
}

model Workspace {
  id             String       @id @default(cuid())
  organizationId String
  name           String
  slug           String
  description    String?
  createdAt      DateTime     @default(now())
  updatedAt      DateTime     @updatedAt

  organization   Organization @relation(fields: [organizationId], references: [id], onDelete: Cascade)

  @@unique([organizationId, slug])
  @@map("workspaces")
}

// ------------------------------------------------------------------------------
// SECTION 2: IDENTITY, ACCESS MANAGEMENT & RBAC / ABAC
// ------------------------------------------------------------------------------

model User {
  id                  String          @id @default(cuid())
  tenantId            String
  email               String
  passwordHash        String?
  firstName           String
  lastName            String
  avatarUrl           String?
  phone               String?
  status              UserStatus      @default(ACTIVE)
  twoFactorEnabled    Boolean         @default(false)
  twoFactorSecret     String?
  lastLoginAt         DateTime?
  lastLoginIp         String?
  passwordChangedAt   DateTime?
  createdAt           DateTime        @default(now())
  updatedAt           DateTime        @updatedAt
  deletedAt           DateTime?

  tenant              Tenant          @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  accounts            Account[]
  sessions            Session[]
  userRoles           UserRole[]
  auditLogs           AuditLog[]
  assignedLeads       Lead[]          @relation("AssignedLeads")
  assignedDeals       Deal[]          @relation("AssignedDeals")
  dealActivities      Activity[]
  taskAssignments     Task[]          @relation("AssignedTasks")
  createdTasks        Task[]          @relation("CreatedTasks")
  taskComments        TaskComment[]
  timeEntries         TaskTimeLog[]
  employeeProfile     Employee?
  leaveRequests       LeaveRequest[]  @relation("EmployeeLeaveRequests")
  approvedLeaves      LeaveRequest[]  @relation("ApprovedLeaveRequests")
  notifications       Notification[]

  @@unique([tenantId, email])
  @@index([tenantId, status])
  @@map("users")
}

model Account {
  id                String   @id @default(cuid())
  userId            String
  type              String
  provider          String
  providerAccountId String
  refreshToken      String?  @db.Text
  accessToken       String?  @db.Text
  expiresAt         Int?
  tokenType         String?
  scope             String?
  idToken           String?  @db.Text
  sessionState      String?
  createdAt         DateTime @default(now())
  updatedAt         DateTime @updatedAt

  user              User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([provider, providerAccountId])
  @@map("accounts")
}

model Session {
  id           String   @id @default(cuid())
  userId       String
  sessionToken String   @unique
  ipAddress    String?
  userAgent    String?
  expiresAt    DateTime
  createdAt    DateTime @default(now())

  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  @@map("sessions")
}

model Role {
  id          String           @id @default(cuid())
  tenantId    String
  name        String
  slug        String
  description String?
  isSystem    Boolean          @default(false)
  createdAt   DateTime         @default(now())
  updatedAt   DateTime         @updatedAt

  tenant      Tenant           @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  permissions RolePermission[]
  userRoles   UserRole[]

  @@unique([tenantId, slug])
  @@map("roles")
}

model Permission {
  id          String           @id @default(cuid())
  module      String
  action      String
  code        String           @unique
  description String?
  createdAt   DateTime         @default(now())

  roles       RolePermission[]
  @@map("permissions")
}

model RolePermission {
  id           String     @id @default(cuid())
  roleId       String
  permissionId String
  conditions   Json?      // ABAC rules & scope predicates

  role         Role       @relation(fields: [roleId], references: [id], onDelete: Cascade)
  permission   Permission @relation(fields: [permissionId], references: [id], onDelete: Cascade)

  @@unique([roleId, permissionId])
  @@map("role_permissions")
}

model UserRole {
  id        String   @id @default(cuid())
  userId    String
  roleId    String
  createdAt DateTime @default(now())

  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  role      Role     @relation(fields: [roleId], references: [id], onDelete: Cascade)

  @@unique([userId, roleId])
  @@map("user_roles")
}

model ApiKey {
  id          String    @id @default(cuid())
  tenantId    String
  name        String
  keyPrefix   String
  keyHash     String    @unique
  scopes      String[]  @default([])
  lastUsedAt  DateTime?
  expiresAt   DateTime?
  createdAt   DateTime  @default(now())
  revokedAt   DateTime?

  tenant      Tenant    @relation(fields: [tenantId], references: [id], onDelete: Cascade)

  @@index([tenantId, keyPrefix])
  @@map("api_keys")
}

model AuditLog {
  id           String      @id @default(cuid())
  tenantId     String
  userId       String?
  action       AuditAction
  entityType   String
  entityId     String?
  details      Json
  ipAddress    String?
  userAgent    String?
  impersonated Boolean     @default(false)
  timestamp    DateTime    @default(now())

  tenant       Tenant      @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  user         User?       @relation(fields: [userId], references: [id], onDelete: SetNull)

  @@index([tenantId, timestamp])
  @@index([tenantId, entityType, entityId])
  @@map("audit_logs")
}

// ------------------------------------------------------------------------------
// SECTION 3: BILLING, SUBSCRIPTIONS & METERING
// ------------------------------------------------------------------------------

model Plan {
  id            String         @id @default(cuid())
  name          String
  slug          String         @unique
  description   String?
  tierRank      Int            @default(1)
  monthlyPrice  Decimal        @db.Decimal(10, 2)
  annualPrice   Decimal        @db.Decimal(10, 2)
  currency      String         @default("USD")
  stripePriceId String?
  isActive      Boolean        @default(true)
  features      PlanFeature[]
  subscriptions Subscription[]
  createdAt     DateTime       @default(now())
  updatedAt     DateTime       @updatedAt

  @@map("plans")
}

model PlanFeature {
  id          String   @id @default(cuid())
  planId      String
  featureKey  String
  name        String
  limitValue  Int      @default(-1)
  isBoolean   Boolean  @default(false)
  isEnabled   Boolean  @default(true)

  plan        Plan     @relation(fields: [planId], references: [id], onDelete: Cascade)

  @@unique([planId, featureKey])
  @@map("plan_features")
}

model Subscription {
  id                   String             @id @default(cuid())
  tenantId             String
  planId               String
  status               SubscriptionStatus @default(ACTIVE)
  billingCycle         BillingCycle       @default(MONTHLY)
  stripeSubscriptionId String?            @unique
  stripeCustomerId     String?
  currentPeriodStart   DateTime
  currentPeriodEnd     DateTime
  cancelAtPeriodEnd    Boolean            @default(false)
  canceledAt           DateTime?
  trialEndsAt          DateTime?
  seatCount            Int                @default(5)
  createdAt            DateTime           @default(now())
  updatedAt            DateTime           @updatedAt

  tenant               Tenant             @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  plan                 Plan               @relation(fields: [planId], references: [id])
  items                SubscriptionItem[]

  @@index([tenantId, status])
  @@map("subscriptions")
}

model SubscriptionItem {
  id             String       @id @default(cuid())
  subscriptionId String
  itemKey        String
  quantity       Int          @default(1)
  unitPrice      Decimal      @db.Decimal(10, 2)

  subscription   Subscription @relation(fields: [subscriptionId], references: [id], onDelete: Cascade)
  @@map("subscription_items")
}

model UsageRecord {
  id          String   @id @default(cuid())
  tenantId    String
  metricKey   String
  quantity    Int      @default(1)
  recordedAt  DateTime @default(now())

  tenant      Tenant   @relation(fields: [tenantId], references: [id], onDelete: Cascade)

  @@index([tenantId, metricKey, recordedAt])
  @@map("usage_records")
}

model Invoice {
  id            String    @id @default(cuid())
  tenantId      String
  invoiceNumber String    @unique
  amountDue     Decimal   @db.Decimal(10, 2)
  amountPaid    Decimal   @default(0) @db.Decimal(10, 2)
  currency      String    @default("USD")
  status        String    @default("paid")
  pdfUrl        String?
  issuedAt      DateTime  @default(now())
  paidAt        DateTime?
  createdAt     DateTime  @default(now())

  tenant        Tenant    @relation(fields: [tenantId], references: [id], onDelete: Cascade)

  @@index([tenantId, issuedAt])
  @@map("invoices")
}

// ------------------------------------------------------------------------------
// SECTION 4: CRM (CUSTOMER RELATIONSHIP MANAGEMENT)
// ------------------------------------------------------------------------------

model Company {
  id          String     @id @default(cuid())
  tenantId    String
  name        String
  domain      String?
  industry    String?
  size        String?
  annualRev   Decimal?   @db.Decimal(15, 2)
  phone       String?
  address     Json?
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt

  tenant      Tenant     @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  contacts    Contact[]
  deals       Deal[]

  @@index([tenantId, name])
  @@map("crm_companies")
}

model Contact {
  id          String     @id @default(cuid())
  tenantId    String
  companyId   String?
  firstName   String
  lastName    String
  email       String
  phone       String?
  jobTitle    String?
  isPrimary   Boolean    @default(false)
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt

  tenant      Tenant     @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  company     Company?   @relation(fields: [companyId], references: [id], onDelete: SetNull)
  deals       Deal[]
  activities  Activity[]

  @@index([tenantId, email])
  @@map("crm_contacts")
}

model Lead {
  id             String     @id @default(cuid())
  tenantId       String
  assignedUserId String?
  firstName      String
  lastName       String
  companyName    String?
  email          String
  phone          String?
  source         String?
  status         LeadStatus @default(NEW)
  score          Int        @default(0)
  estimatedValue Decimal?   @db.Decimal(12, 2)
  notes          String?    @db.Text
  createdAt      DateTime   @default(now())
  updatedAt      DateTime   @updatedAt

  tenant         Tenant     @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  assignedUser   User?      @relation("AssignedLeads", fields: [assignedUserId], references: [id], onDelete: SetNull)
  activities     Activity[]

  @@index([tenantId, status])
  @@map("crm_leads")
}

model DealPipeline {
  id        String          @id @default(cuid())
  tenantId  String
  name      String
  isDefault Boolean         @default(false)
  stages    PipelineStage[]
  deals     Deal[]
  createdAt DateTime        @default(now())
  updatedAt DateTime        @updatedAt

  tenant    Tenant          @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  @@map("crm_pipelines")
}

model PipelineStage {
  id             String        @id @default(cuid())
  pipelineId     String
  name           String
  stageType      DealStageType @default(DISCOVERY)
  orderIndex     Int           @default(0)
  winProbability Int           @default(20)
  deals          Deal[]
  createdAt      DateTime      @default(now())
  updatedAt      DateTime      @updatedAt

  pipeline       DealPipeline  @relation(fields: [pipelineId], references: [id], onDelete: Cascade)
  @@map("crm_pipeline_stages")
}

model Deal {
  id             String        @id @default(cuid())
  tenantId       String
  pipelineId     String
  stageId        String
  companyId      String?
  contactId      String?
  assignedUserId String?
  title          String
  value          Decimal       @db.Decimal(14, 2)
  currency       String        @default("USD")
  expectedClose  DateTime?
  actualClose    DateTime?
  isWon          Boolean?
  lostReason     String?
  createdAt      DateTime      @default(now())
  updatedAt      DateTime      @updatedAt

  tenant         Tenant        @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  pipeline       DealPipeline  @relation(fields: [pipelineId], references: [id])
  stage          PipelineStage @relation(fields: [stageId], references: [id])
  company        Company?      @relation(fields: [companyId], references: [id], onDelete: SetNull)
  contact        Contact?      @relation(fields: [contactId], references: [id], onDelete: SetNull)
  assignedUser   User?         @relation("AssignedDeals", fields: [assignedUserId], references: [id], onDelete: SetNull)
  activities     Activity[]

  @@index([tenantId, stageId])
  @@map("crm_deals")
}

model Activity {
  id          String    @id @default(cuid())
  tenantId    String
  userId      String?
  dealId      String?
  leadId      String?
  contactId   String?
  type        String
  subject     String
  description String?   @db.Text
  dueAt       DateTime?
  completedAt DateTime?
  createdAt   DateTime  @default(now())

  user        User?     @relation(fields: [userId], references: [id], onDelete: SetNull)
  deal        Deal?     @relation(fields: [dealId], references: [id], onDelete: Cascade)
  lead        Lead?     @relation(fields: [leadId], references: [id], onDelete: Cascade)
  contact     Contact?  @relation(fields: [contactId], references: [id], onDelete: Cascade)

  @@index([tenantId, type])
  @@map("crm_activities")
}

// ------------------------------------------------------------------------------
// SECTION 5: PROJECT OPERATIONS & AGILE SPRINTS
// ------------------------------------------------------------------------------

model Project {
  id          String          @id @default(cuid())
  tenantId    String
  key         String
  name        String
  description String?         @db.Text
  isArchived  Boolean         @default(false)
  startDate   DateTime?
  targetDate  DateTime?
  budget      Decimal?        @db.Decimal(12, 2)
  sprints     Sprint[]
  milestones  Milestone[]
  tasks       Task[]
  createdAt   DateTime        @default(now())
  updatedAt   DateTime        @updatedAt

  tenant      Tenant          @relation(fields: [tenantId], references: [id], onDelete: Cascade)

  @@unique([tenantId, key])
  @@map("projects")
}

model Sprint {
  id          String    @id @default(cuid())
  projectId   String
  name        String
  goal        String?
  startDate   DateTime
  endDate     DateTime
  isCompleted Boolean   @default(false)
  tasks       Task[]
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  project     Project   @relation(fields: [projectId], references: [id], onDelete: Cascade)
  @@map("project_sprints")
}

model Milestone {
  id          String    @id @default(cuid())
  projectId   String
  title       String
  dueDate     DateTime
  isReached   Boolean   @default(false)
  tasks       Task[]
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  project     Project   @relation(fields: [projectId], references: [id], onDelete: Cascade)
  @@map("project_milestones")
}

model Task {
  id             String           @id @default(cuid())
  projectId      String
  sprintId       String?
  milestoneId    String?
  parentTaskId   String?
  assignedUserId String?
  creatorUserId  String
  taskNumber     Int
  title          String
  description    String?          @db.Text
  status         TaskStatus       @default(TODO)
  priority       Priority         @default(MEDIUM)
  storyPoints    Int?
  estimatedHours Decimal?         @db.Decimal(6, 2)
  actualHours    Decimal?         @default(0) @db.Decimal(6, 2)
  dueDate        DateTime?
  completedAt    DateTime?
  createdAt      DateTime         @default(now())
  updatedAt      DateTime         @updatedAt

  project        Project          @relation(fields: [projectId], references: [id], onDelete: Cascade)
  sprint         Sprint?          @relation(fields: [sprintId], references: [id], onDelete: SetNull)
  milestone      Milestone?       @relation(fields: [milestoneId], references: [id], onDelete: SetNull)
  parentTask     Task?            @relation("SubTasks", fields: [parentTaskId], references: [id], onDelete: Cascade)
  subTasks       Task[]           @relation("SubTasks")
  assignedUser   User?            @relation("AssignedTasks", fields: [assignedUserId], references: [id], onDelete: SetNull)
  creatorUser    User             @relation("CreatedTasks", fields: [creatorUserId], references: [id])
  comments       TaskComment[]
  timeLogs       TaskTimeLog[]

  @@unique([projectId, taskNumber])
  @@index([projectId, status])
  @@map("project_tasks")
}

model TaskComment {
  id        String   @id @default(cuid())
  taskId    String
  userId    String
  body      String   @db.Text
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  task      Task     @relation(fields: [taskId], references: [id], onDelete: Cascade)
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  @@map("project_task_comments")
}

model TaskTimeLog {
  id          String   @id @default(cuid())
  taskId      String
  userId      String
  hoursSpent  Decimal  @db.Decimal(5, 2)
  note        String?
  loggedDate  DateTime @default(now())

  task        Task     @relation(fields: [taskId], references: [id], onDelete: Cascade)
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  @@map("project_task_time_logs")
}

// ------------------------------------------------------------------------------
// SECTION 6: HRMS & PEOPLE OPERATIONS
// ------------------------------------------------------------------------------

model Department {
  id                 String       @id @default(cuid())
  tenantId           String
  parentDepartmentId String?
  name               String
  code               String
  description        String?
  employees          Employee[]
  createdAt          DateTime     @default(now())
  updatedAt          DateTime     @updatedAt

  tenant             Tenant       @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  parentDepartment   Department?  @relation("SubDepartments", fields: [parentDepartmentId], references: [id])
  subDepartments     Department[] @relation("SubDepartments")

  @@unique([tenantId, code])
  @@map("hrms_departments")
}

model Employee {
  id             String         @id @default(cuid())
  tenantId       String
  userId         String         @unique
  departmentId   String?
  managerId      String?
  employeeCode   String
  designation    String
  employmentType String         @default("FULL_TIME")
  joiningDate    DateTime
  baseSalary     Decimal?       @db.Decimal(12, 2)
  currency       String         @default("USD")
  createdAt      DateTime       @default(now())
  updatedAt      DateTime       @updatedAt

  tenant         Tenant         @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  user           User           @relation(fields: [userId], references: [id], onDelete: Cascade)
  department     Department?    @relation(fields: [departmentId], references: [id], onDelete: SetNull)
  manager        Employee?      @relation("OrgHierarchy", fields: [managerId], references: [id])
  directReports  Employee[]     @relation("OrgHierarchy")
  leaveBalances  LeaveBalance[]

  @@unique([tenantId, employeeCode])
  @@map("hrms_employees")
}

model LeaveBalance {
  id            String   @id @default(cuid())
  employeeId    String
  leaveType     String
  totalDays     Float    @default(20)
  usedDays      Float    @default(0)
  remainingDays Float    @default(20)
  year          Int      @default(2026)

  employee      Employee @relation(fields: [employeeId], references: [id], onDelete: Cascade)

  @@unique([employeeId, leaveType, year])
  @@map("hrms_leave_balances")
}

model LeaveRequest {
  id             String      @id @default(cuid())
  userId         String
  approvedById   String?
  leaveType      String
  startDate      DateTime
  endDate        DateTime
  daysCount      Float
  reason         String?
  status         LeaveStatus @default(PENDING_MANAGER)
  approverNote   String?
  createdAt      DateTime    @default(now())
  updatedAt      DateTime    @updatedAt

  user           User        @relation("EmployeeLeaveRequests", fields: [userId], references: [id], onDelete: Cascade)
  approvedBy     User?       @relation("ApprovedLeaveRequests", fields: [approvedById], references: [id], onDelete: SetNull)

  @@map("hrms_leave_requests")
}

// ------------------------------------------------------------------------------
// SECTION 7: WORKFLOW AUTOMATION & WEBHOOK ENGINE
// ------------------------------------------------------------------------------

model Workflow {
  id          String            @id @default(cuid())
  tenantId    String
  name        String
  description String?
  status      WorkflowStatus    @default(ACTIVE)
  triggerType String
  triggerDef  Json
  actionsDef  Json
  executions  WorkflowExecution[]
  createdAt   DateTime          @default(now())
  updatedAt   DateTime          @updatedAt

  tenant      Tenant            @relation(fields: [tenantId], references: [id], onDelete: Cascade)

  @@index([tenantId, status])
  @@map("workflows")
}

model WorkflowExecution {
  id          String          @id @default(cuid())
  workflowId  String
  status      ExecutionStatus @default(QUEUED)
  inputData   Json
  outputData  Json?
  errorLogs   String?         @db.Text
  durationMs  Int?
  startedAt   DateTime?
  finishedAt  DateTime?
  createdAt   DateTime        @default(now())

  workflow    Workflow        @relation(fields: [workflowId], references: [id], onDelete: Cascade)

  @@index([workflowId, status])
  @@map("workflow_executions")
}

model WebhookEndpoint {
  id          String            @id @default(cuid())
  tenantId    String
  url         String
  secret      String
  description String?
  events      String[]
  isActive    Boolean           @default(true)
  deliveries  WebhookDelivery[]
  createdAt   DateTime          @default(now())
  updatedAt   DateTime          @updatedAt

  tenant      Tenant            @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  @@map("webhook_endpoints")
}

model WebhookDelivery {
  id           String          @id @default(cuid())
  endpointId   String
  eventType    String
  payload      Json
  responseCode Int?
  responseBody String?         @db.Text
  durationMs   Int?
  status       ExecutionStatus @default(QUEUED)
  retryCount   Int             @default(0)
  createdAt    DateTime        @default(now())

  endpoint     WebhookEndpoint @relation(fields: [endpointId], references: [id], onDelete: Cascade)

  @@index([endpointId, status])
  @@map("webhook_deliveries")
}

// ------------------------------------------------------------------------------
// SECTION 8: ANALYTICS, BI & REPORTING
// ------------------------------------------------------------------------------

model Dashboard {
  id          String            @id @default(cuid())
  tenantId    String
  name        String
  description String?
  layoutGrid  Json
  isDefault   Boolean           @default(false)
  widgets     DashboardWidget[]
  createdAt   DateTime          @default(now())
  updatedAt   DateTime          @updatedAt

  tenant      Tenant            @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  @@map("bi_dashboards")
}

model DashboardWidget {
  id          String    @id @default(cuid())
  dashboardId String
  title       String
  chartType   String
  metricKey   String
  queryConfig Json
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  dashboard   Dashboard @relation(fields: [dashboardId], references: [id], onDelete: Cascade)
  @@map("bi_dashboard_widgets")
}

// ------------------------------------------------------------------------------
// SECTION 9: NOTIFICATIONS & INTEGRATIONS
// ------------------------------------------------------------------------------

model Notification {
  id        String   @id @default(cuid())
  userId    String
  title     String
  body      String
  linkUrl   String?
  isRead    Boolean  @default(false)
  category  String   @default("SYSTEM")
  createdAt DateTime @default(now())

  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId, isRead])
  @@map("notifications")
}

model IntegrationConnection {
  id          String          @id @default(cuid())
  tenantId    String
  type        IntegrationType
  name        String
  configData  Json
  isActive    Boolean         @default(true)
  createdAt   DateTime        @default(now())
  updatedAt   DateTime        @updatedAt

  tenant      Tenant          @relation(fields: [tenantId], references: [id], onDelete: Cascade)

  @@unique([tenantId, type, name])
  @@map("integration_connections")
}
`;

writeFile('packages/database/prisma/schema.prisma', schemaContent);
console.log('[Prisma Schema] Generated with 45+ enterprise models.');
