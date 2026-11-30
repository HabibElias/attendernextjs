import 'server-only';
import type { JoinRequestItem, JoinRequestStatus } from '@/lib/types/attender';
import { formatStampLabel } from './go-mappers';

export interface RawGoJoinRequest {
  id: string;
  classId: number;
  courseCode: string;
  courseName: string;
  instructor: string;
  room: string;
  studentId: string;
  studentName: string;
  studentCode: string;
  studentEmail: string;
  note?: string;
  status: JoinRequestStatus;
  createdAt?: string;
}

export function mapGoJoinRequest(raw: RawGoJoinRequest): JoinRequestItem {
  return {
    id: raw.id,
    classId: raw.classId,
    courseCode: raw.courseCode,
    courseName: raw.courseName,
    instructor: raw.instructor,
    room: raw.room,
    studentId: raw.studentId,
    studentName: raw.studentName,
    studentCode: raw.studentCode,
    studentEmail: raw.studentEmail,
    note: raw.note,
    status: raw.status,
    createdAt: formatStampLabel(raw.createdAt),
  };
}
