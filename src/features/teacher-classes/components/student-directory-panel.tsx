'use client';

import { useState } from 'react';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { CheckCircle1Stroke, Search1Stroke } from '@lineiconshq/free-icons';
import { useAppPreview } from '@/components/app/app-preview-context';
import { TablePagination } from '@/components/ui/data-table/table-pagination';
import { AddStudentsDialog } from './add-students-dialog';
import {
  CourseFilterSelect,
  DirectoryViewButtons,
  EmptyDirectoryMatches,
  StudentGridCard,
  StudentListRow,
} from './directory-cards';

const PAGE_SIZE = 4;

function DirectoryFilterToolbar({
  query,
  courseFilter,
  courses,
  viewMode,
  onQuery,
  onCourse,
  onMode,
  onAdded,
}: {
  query: string;
  courseFilter: string;
  courses: string[];
  viewMode: 'grid' | 'list';
  onQuery: (v: string) => void;
  onCourse: (v: string) => void;
  onMode: (v: 'grid' | 'list') => void;
  onAdded: (msg: string) => void;
}) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1">
        <label className="relative flex-1 sm:max-w-[300px]">
          <span className="sr-only">Search students</span>
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]">
            <Lineicons icon={Search1Stroke} size={15} />
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Search student or STU ID..."
            className="field-input pl-9 min-h-[44px] py-2 text-[13.5px]"
          />
        </label>
        <CourseFilterSelect
          courses={courses}
          value={courseFilter}
          onChange={onCourse}
        />
      </div>
      <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5">
        <DirectoryViewButtons viewMode={viewMode} onMode={onMode} />
        <AddStudentsDialog onAdded={onAdded} />
      </div>
    </div>
  );
}

function DirectoryContent({
  paginated,
  viewMode,
  onReset,
}: {
  paginated: ReturnType<typeof useAppPreview>['directory'];
  viewMode: 'grid' | 'list';
  onReset: () => void;
}) {
  if (paginated.length === 0)
    return <EmptyDirectoryMatches onReset={onReset} />;
  if (viewMode === 'grid') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {paginated.map((item) => (
          <StudentGridCard key={item.id} item={item} />
        ))}
      </div>
    );
  }
  return (
    <div className="app-card p-5 divide-y divide-[var(--line)]">
      {paginated.map((item) => (
        <StudentListRow key={item.id} item={item} />
      ))}
    </div>
  );
}

function DirectoryStatusBanner({ message }: { message: string }) {
  return (
    <div
      role="status"
      className="rounded-xl bg-[var(--success-subtle)] text-[var(--success-ink)] px-4 py-3 flex items-center gap-2.5 text-[13.5px] font-medium"
    >
      <Lineicons icon={CheckCircle1Stroke} size={16} />
      <span>{message}</span>
    </div>
  );
}

function filterStudents(
  directory: ReturnType<typeof useAppPreview>['directory'],
  query: string,
  courseFilter: string,
) {
  const q = query.toLowerCase();
  return directory.filter((student) => {
    const matchesText =
      student.name.toLowerCase().includes(q) ||
      student.studentCode.toLowerCase().includes(q) ||
      student.email.toLowerCase().includes(q);
    const matchesCourse =
      courseFilter === 'All Courses' ||
      student.courseCodes.includes(courseFilter);
    return matchesText && matchesCourse;
  });
}

export function StudentDirectoryPanel() {
  const { classes, directory } = useAppPreview();
  const [query, setQuery] = useState('');
  const [courseFilter, setCourseFilter] = useState('All Courses');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [page, setPage] = useState(1);
  const [feedback, setFeedback] = useState<string | null>(null);

  const courseOptions = ['All Courses', ...classes.map((c) => c.code)];
  const filtered = filterStudents(directory, query, courseFilter);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="space-y-4">
      <DirectoryFilterToolbar
        query={query}
        courseFilter={courseFilter}
        courses={courseOptions}
        viewMode={viewMode}
        onQuery={(v) => {
          setQuery(v);
          setPage(1);
        }}
        onCourse={(v) => {
          setCourseFilter(v);
          setPage(1);
        }}
        onMode={setViewMode}
        onAdded={(msg) => {
          setFeedback(msg);
          setPage(1);
        }}
      />
      {feedback ? <DirectoryStatusBanner message={feedback} /> : null}
      <DirectoryContent
        paginated={paginated}
        viewMode={viewMode}
        onReset={() => {
          setQuery('');
          setCourseFilter('All Courses');
          setPage(1);
        }}
      />
      <div className="app-card px-5 py-3.5">
        <TablePagination
          page={page}
          totalItems={filtered.length}
          pageSize={PAGE_SIZE}
          onPageChange={setPage}
        />
      </div>
    </div>
  );
}
