import type { UserProfileState } from './attender';

export interface SecurityStatus {
  emailVerified: boolean;
  mfaEnabled: boolean;
  mfaRequired: boolean;
  backupCodesRemaining: number;
  passwordChangedAt?: string;
  lastLoginAt?: string;
  passwordMinLength: number;
}

export interface AccountSession {
  id: string;
  ip: string;
  userAgent: string;
  createdAt: string;
  lastUsedAt: string;
  expiresAt: string;
  current: boolean;
}

export interface MfaSetup {
  secret: string;
  otpauthUri: string;
  qrDataUrl: string;
}

export type RoleName = 'student' | 'teacher' | 'admin';

export interface RoleRequest {
  id: string;
  targetUserId: string;
  targetEmail: string;
  targetName: string;
  requestedBy: string;
  fromRole: string;
  toRole: RoleName;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  reviewNote: string;
  reviewedAt?: string;
  createdAt: string;
}

export interface AdminUser {
  id: string;
  email: string;
  fullName: string;
  role: string;
  disabled: boolean;
  locked: boolean;
  mfaEnabled: boolean;
  emailVerified: boolean;
  lastLoginAt?: string;
  createdAt: string;
}

export interface AuditEntry {
  id: number;
  occurredAt: string;
  actorId: string;
  actorEmail: string;
  ip: string;
  userAgent: string;
  category: 'auth' | 'authz' | 'data' | 'admin' | 'system';
  action: string;
  outcome: 'success' | 'failure' | 'denied';
  resource: string;
  hash: string;
  details?: Record<string, unknown>;
}

export interface IntegrityReport {
  valid: boolean;
  entries: number;
  brokenAtId?: number;
  reason?: string;
  checkedAt: string;
}

export interface SecurityAlert {
  id: string;
  type: string;
  severity: 'critical' | 'high' | 'medium';
  message: string;
  subject: string;
  status: 'open' | 'acknowledged';
  routedTo: string;
  ackAt?: string;
  createdAt: string;
}

export interface BackupInfo {
  name: string;
  sizeBytes: number;
  createdAt: string;
  sha256: string;
  offsite: boolean;
}

export interface RestoreReport {
  name: string;
  ok: boolean;
  integrity: string;
  users: number;
  testedAt: string;
}

export interface AccessReviewReport {
  staleUsers: AdminUser[];
  staleAfterDays: number;
  pendingRequests: number;
  lastReviewAt?: string;
  nextReviewDue: string;
  overdue: boolean;
}

export interface RoleMatrixEntry {
  role: string;
  description: string;
  permissions: string[];
}

export interface AdminOverview {
  openAlerts: SecurityAlert[];
  pendingRoleRequests: RoleRequest[];
  accessReview: AccessReviewReport | null;
  backups: BackupInfo[];
  auditIntegrity: IntegrityReport;
}

export interface AccountSecurityData {
  profile: UserProfileState;
  status: SecurityStatus;
  sessions: AccountSession[];
  roleRequests: RoleRequest[];
}
