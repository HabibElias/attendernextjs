'use client';

import { useEffect, useRef, useState } from 'react';
import { Lineicons } from '@lineiconshq/react-lineicons';
import { Camera1Stroke } from '@lineiconshq/free-icons';

type CameraState = 'idle' | 'starting' | 'live' | 'denied';

function ScannerFrame({
  state,
  videoRef,
}: {
  state: CameraState;
  videoRef: React.RefObject<HTMLVideoElement | null>;
}) {
  return (
    <div className="relative mx-auto max-w-[300px] aspect-[4/3] rounded-2xl border border-[var(--line)] bg-[#071525] flex flex-col items-center justify-center p-5 text-white overflow-hidden">
      {state === 'live' ? (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : null}
      <span className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-[var(--secondary)] rounded-tl-sm z-10" />
      <span className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-[var(--secondary)] rounded-tr-sm z-10" />
      <span className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-[var(--secondary)] rounded-bl-sm z-10" />
      <span className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-[var(--secondary)] rounded-br-sm z-10" />
      {state !== 'live' ? (
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-3">
            <Lineicons icon={Camera1Stroke} size={22} />
          </div>
          <p className="text-[13px] font-heading font-semibold">
            {state === 'denied'
              ? 'Camera access blocked'
              : 'Classroom QR Scanner Ready'}
          </p>
          <p className="text-[12px] text-[#cde3f5] mt-1">
            {state === 'denied'
              ? 'Allow camera access in browser settings or switch to code entry.'
              : 'Point your rear camera at the projected classroom QR code.'}
          </p>
        </div>
      ) : null}
    </div>
  );
}

function ScannerActions({
  camState,
  onEnable,
  onFallbackToCode,
  onSimulate,
}: {
  camState: CameraState;
  onEnable: () => void;
  onFallbackToCode: () => void;
  onSimulate: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {camState === 'denied' ? (
        <button
          type="button"
          onClick={onFallbackToCode}
          className="button button-primary min-h-[44px] px-4 py-2 text-[13.5px]"
        >
          Switch to Session Code
        </button>
      ) : (
        <button
          type="button"
          onClick={onEnable}
          disabled={camState === 'starting'}
          className="button button-primary min-h-[44px] px-4 py-2 text-[13.5px]"
        >
          {camState === 'live' ? 'Camera Active' : 'Enable Camera'}
        </button>
      )}
      <button
        type="button"
        onClick={onSimulate}
        className="min-h-[44px] px-3 rounded-lg border border-dashed border-[var(--line-strong)] bg-transparent text-[12px] font-heading font-medium text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--primary)]"
      >
        Preview: Simulate Scan
      </button>
    </div>
  );
}

export function CameraScanPanel({
  activeCode,
  isSessionActive,
  onSimulateScan,
  onFallbackToCode,
}: {
  activeCode: string;
  isSessionActive: boolean;
  onSimulateScan: (code: string) => void;
  onFallbackToCode: () => void;
}) {
  const [camState, setCamState] = useState<CameraState>('idle');
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  async function enableCamera() {
    if (!navigator.mediaDevices?.getUserMedia) {
      setCamState('denied');
      return;
    }
    setCamState('starting');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setCamState('live');
    } catch {
      setCamState('denied');
    }
  }

  return (
    <div className="space-y-4 text-center">
      <ScannerFrame state={camState} videoRef={videoRef} />
      <ScannerActions
        camState={camState}
        onEnable={enableCamera}
        onFallbackToCode={onFallbackToCode}
        onSimulate={() =>
          onSimulateScan(isSessionActive ? activeCode : '000000')
        }
      />
    </div>
  );
}
