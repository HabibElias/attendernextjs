'use client';

import Image from 'next/image';
import type { LineiconsProps } from '@lineiconshq/react-lineicons';
import {
  Alarm1Stroke,
  Bolt2Stroke,
  Book1Stroke,
  CalendarDaysStroke,
  Camera1Stroke,
  FileMultipleStroke,
  GraduationCap1Stroke,
  Locked1Stroke,
  Shield2CheckStroke,
} from '@lineiconshq/free-icons';
import {
  ONBOARDING_STEP_META,
  type OnboardingIconKey,
} from '@/lib/mock/onboarding-options';

const ICON_MAP: Record<OnboardingIconKey, LineiconsProps['icon']> = {
  book: Book1Stroke,
  graduation: GraduationCap1Stroke,
  bolt: Bolt2Stroke,
  shield: Shield2CheckStroke,
  calendar: CalendarDaysStroke,
  file: FileMultipleStroke,
  qr: Camera1Stroke,
  clock: Alarm1Stroke,
  lock: Locked1Stroke,
};

export function resolveOnboardingIcon(
  key: OnboardingIconKey,
): LineiconsProps['icon'] {
  return ICON_MAP[key];
}

export function OnboardingIllustration({ step }: { step: 1 | 2 | 3 | 4 }) {
  const active = ONBOARDING_STEP_META[step - 1];

  return (
    <div className="onboarding-art-well relative w-full h-[200px] sm:h-[260px] lg:h-full lg:min-h-[380px] aspect-[16/10] lg:aspect-square shrink-0">
      <Image
        src={active.illustration}
        alt={active.alt}
        width={800}
        height={800}
        priority={step === 1}
        className="w-full h-full object-cover transition-opacity duration-300"
      />
    </div>
  );
}
