'use client';

import { toast } from 'sonner';

function CodeGrid({ codes }: { codes: string[] }) {
  return (
    <ul className="grid grid-cols-2 gap-2 sm:grid-cols-5">
      {codes.map((code) => (
        <li
          key={code}
          className="rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--paper)] px-2 py-2 text-center font-mono text-[14px] tracking-wide text-[var(--ink)]"
        >
          {code}
        </li>
      ))}
    </ul>
  );
}

function download(text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'attender-backup-codes.txt';
  link.click();
  URL.revokeObjectURL(url);
}

/** Shows freshly generated backup codes once, with copy and download. */
export function BackupCodesView({
  codes,
  onDone,
}: {
  codes: string[];
  onDone: () => void;
}) {
  const text = `Attender backup codes (each works once)\n\n${codes.join('\n')}\n`;

  async function copy() {
    await navigator.clipboard.writeText(text);
    toast.success('Backup codes copied.');
  }

  return (
    <div className="space-y-4">
      <div
        role="alert"
        className="rounded-[var(--radius-sm)] border border-[var(--warning)]/50 bg-[var(--warning-subtle)] p-4 text-[13px] text-[var(--warning-ink)]"
      >
        Save these codes somewhere safe now. They will not be shown again, and
        each one can replace an authenticator code a single time.
      </div>
      <CodeGrid codes={codes} />
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={copy}
          className="button button-secondary min-h-[44px] px-4"
        >
          Copy
        </button>
        <button
          type="button"
          onClick={() => download(text)}
          className="button button-secondary min-h-[44px] px-4"
        >
          Download .txt
        </button>
        <button
          type="button"
          onClick={onDone}
          className="button button-primary min-h-[44px] px-4"
        >
          I saved them
        </button>
      </div>
    </div>
  );
}
