'use client';

import { useEffect, useState } from 'react';
import type { DiscoverClassItem } from '@/lib/types/attender';

function extractDiscoverItems(json: unknown): DiscoverClassItem[] {
  if (Array.isArray(json)) return json as DiscoverClassItem[];
  if (json && typeof json === 'object') {
    const obj = json as { items?: unknown; data?: unknown };
    if (Array.isArray(obj.items)) return obj.items as DiscoverClassItem[];
    if (Array.isArray(obj.data)) return obj.data as DiscoverClassItem[];
  }
  return [];
}

async function loadDiscoverClasses(query: string) {
  const trimmed = query.trim();
  const suffix = trimmed ? `?q=${encodeURIComponent(trimmed)}` : '';
  const res = await fetch(`/api/v1/classes/discover${suffix}`, {
    cache: 'no-store',
  });
  const json = await res.json();
  if (!res.ok) {
    return {
      ok: false as const,
      error: String(json?.error?.message ?? 'Could not load courses.'),
    };
  }
  return { ok: true as const, items: extractDiscoverItems(json) };
}

function useDiscoverQueryEffect(query: string, nonce: number) {
  const [items, setItems] = useState<DiscoverClassItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      try {
        const res = await loadDiscoverClasses(query);
        if (!active) return;
        if (!res.ok) setError(res.error);
        else {
          setItems(res.items);
          setError(null);
        }
      } catch {
        if (active) setError('Could not load courses right now.');
      } finally {
        if (active) setLoading(false);
      }
    }, 150);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query, nonce]);

  return { items, setItems, loading, setLoading, error };
}

export function useDiscoverState(
  onRequestJoin?: (
    classId: number,
    note?: string,
  ) => Promise<{ ok: boolean; error?: string }>,
) {
  const [query, setQuery] = useState('');
  const [note, setNote] = useState('');
  const [nonce, setNonce] = useState(0);
  const [submittingId, setSubmittingId] = useState<number | null>(null);
  const fetched = useDiscoverQueryEffect(query, nonce);

  async function requestSingle(item: DiscoverClassItem) {
    if (!onRequestJoin) return;
    setSubmittingId(item.id);
    const res = await onRequestJoin(item.id, note.trim() || undefined);
    setSubmittingId(null);
    if (res.ok) {
      fetched.setItems((prev) =>
        prev.map((r) =>
          r.id === item.id ? { ...r, joinStatus: 'pending' } : r,
        ),
      );
    }
  }

  function refresh(nextQuery?: string) {
    fetched.setLoading(true);
    if (nextQuery !== undefined) setQuery(nextQuery);
    else setNonce((n) => n + 1);
  }

  return {
    query,
    note,
    setNote,
    items: fetched.items,
    loading: fetched.loading,
    error: fetched.error,
    submittingId,
    requestSingle,
    refresh,
  };
}
