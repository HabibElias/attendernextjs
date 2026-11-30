import type {
  AppRole,
  ClassroomItem,
  LiveSessionState,
  UserProfileState,
} from '@/lib/types/attender';

export interface WorkspaceProfileView {
  id: string;
  name: string;
  fullName: string;
  email: string;
  department: string;
  code: string;
  photo: string;
  role: AppRole | null;
  profileComplete: boolean;
}

export function defaultAvatarForRole(role: AppRole | null): string {
  return role === 'teacher'
    ? '/images/avatars/prof-eleanor.jpg'
    : '/images/avatars/student-david.jpg';
}

export function toWorkspaceProfileView(
  profile: UserProfileState,
): WorkspaceProfileView {
  const photo = profile.photoUrl?.trim()
    ? profile.photoUrl
    : defaultAvatarForRole(profile.role);

  return {
    id: profile.id,
    name: profile.fullName,
    fullName: profile.fullName,
    email: profile.email,
    department: profile.department || 'Computer Science',
    code:
      profile.code || (profile.role === 'teacher' ? 'FAC-0001' : 'STU-0001'),
    photo,
    role: profile.role,
    profileComplete: profile.profileComplete,
  };
}

export function idleSessionState(classes: ClassroomItem[]): LiveSessionState {
  const first = classes[0];
  return {
    id: 0,
    classId: first?.id ?? 0,
    className: first?.name ?? 'No Active Session',
    room: first?.room ?? 'Room TBA',
    code: '------',
    isActive: false,
    startedAt: 'Not started',
    secondsRemaining: 0,
    rotationSeconds: 60,
    lateAfterMinutes: 10,
    enforceGeofence: true,
    geofenceRadiusMeters: 50,
  };
}
