'use client';

import { useEffect, useState } from 'react';
import { z } from 'zod';
import { parseBulkEmailTokens } from '@/lib/mock/directory-helpers';
import type { StudentLookupItem } from '@/lib/types/attender';

const emailSchema = z.string().trim().email();

export function extractLookupEmails(raw: string, requireSeparator = false) {
  const tokens = parseBulkEmailTokens(raw);
  if (requireSeparator && !/[,\s;\n]$/.test(raw)) {
    const trailing = raw
      .split(/[\s,;]+/)
      .pop()
      ?.trim()
      .toLowerCase();
    return tokens.filter(
      (t) => t !== trailing && emailSchema.safeParse(t).success,
    );
  }
  return tokens.filter((t) => emailSchema.safeParse(t).success);
}

async function fetchLookup(emails: string[]): Promise<StudentLookupItem[]> {
  if (emails.length === 0) return [];
  const res = await fetch('/api/v1/classes/students/lookup', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ emails }),
  });
  if (!res.ok) return [];
  const json = (await res.json()) as { items?: StudentLookupItem[] };
  return Array.isArray(json?.items) ? json.items : [];
}

export function useStudentEmailLookup(emails: string[]) {
  const [results, setResults] = useState<StudentLookupItem[]>([]);
  const [checking, setChecking] = useState(false);
  const key = emails.join('|');

  useEffect(() => {
    if (!key) {
      const clearTimer = setTimeout(() => {
        setResults([]);
        setChecking(false);
      }, 0);
      return () => clearTimeout(clearTimer);
    }

    let active = true;
    const timer = setTimeout(async () => {
      setChecking(true);
      try {
        const items = await fetchLookup(key.split('|').filter(Boolean));
        if (active) setResults(items);
      } finally {
        if (active) setChecking(false);
      }
    }, 180);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [key]);

  return { results: key ? results : [], checking };
}

export function StudentLookupPills({
  items,
  checking,
}: {
  items: StudentLookupItem[];
  checking: boolean;
}) {
  if (checking && items.length === 0) {
    return (
      <p className="text-[12px] text-[var(--muted)]">
        Searching student accounts…
      </p>
    );
  }
  if (items.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1.5 pt-1">
      {items.map((item) => (
        <span
          key={item.email}
          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11.5px] font-medium ${
            item.found
              ? 'bg-[var(--success-subtle)] text-[var(--success-ink)]'
              : 'bg-[var(--danger-subtle)] text-[var(--danger-ink)]'
          }`}
        >
          {item.found
            ? `${item.name || 'Student'} (${item.email})`
            : `${item.email} — No account`}
        </span>
      ))}
    </div>
  );
}
