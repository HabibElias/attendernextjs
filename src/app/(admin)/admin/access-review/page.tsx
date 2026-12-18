import type { Metadata } from 'next';
import { AccessReviewForm } from '@/features/admin-console/components/access-review-form';
import { AdminPageHeader } from '@/features/admin-console/components/admin-page-header';
import { loadAccessReview } from '@/server/dal/admin';

export const metadata: Metadata = { title: 'Access review — Attender admin' };

export default async function AccessReviewPage() {
  const report = await loadAccessReview();
  return (
    <>
      <AdminPageHeader
        title="Quarterly access review"
        description="Confirm that every privileged account still needs its access. Completing a review is recorded in the audit trail."
      />
      <AccessReviewForm report={report} />
    </>
  );
}
