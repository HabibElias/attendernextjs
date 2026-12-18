import 'server-only';
import type { z } from 'zod';
import type { auditFilterInput } from '@/lib/contracts/admin';
import type {
  AccessReviewReport,
  AdminOverview,
  AdminUser,
  AuditEntry,
  BackupInfo,
  RoleMatrixEntry,
  RoleRequest,
  SecurityAlert,
} from '@/lib/types/security';
import { safeArray } from './go-mappers';
import { goRequest } from './go-client';

function query(params: Record<string, string | number | undefined>) {
  const qs = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '') qs.set(key, String(value));
  }
  const text = qs.toString();
  return text ? `?${text}` : '';
}

export function loadAdminOverview() {
  return goRequest<AdminOverview>('/admin/overview');
}

export async function loadAdminUsers(q?: string, role?: string) {
  return safeArray(
    await goRequest<AdminUser[]>(`/admin/users${query({ q, role })}`),
  );
}

export async function loadRoleAdmin() {
  const [requests, matrix] = await Promise.all([
    goRequest<RoleRequest[]>('/admin/role-requests'),
    goRequest<RoleMatrixEntry[]>('/admin/roles'),
  ]);
  return { requests: safeArray(requests), matrix: safeArray(matrix) };
}

export async function loadAuditLogs(filter: z.infer<typeof auditFilterInput>) {
  return safeArray(
    await goRequest<AuditEntry[]>(
      `/admin/audit-logs${query({ ...filter, limit: 50 })}`,
    ),
  );
}

export async function loadAlerts(status?: string) {
  return safeArray(
    await goRequest<SecurityAlert[]>(`/admin/alerts${query({ status })}`),
  );
}

export async function loadBackups() {
  return safeArray(await goRequest<BackupInfo[]>('/admin/backups'));
}

export function loadAccessReview() {
  return goRequest<AccessReviewReport>('/admin/access-review');
}
