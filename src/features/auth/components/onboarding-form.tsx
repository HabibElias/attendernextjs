'use client';

import { OnboardingIllustration } from './onboarding-illustration';
import { OnboardingProgress } from './onboarding-progress';
import { OnboardingStepPayoff } from './onboarding-step-payoff';
import { OnboardingStepFeatures } from './onboarding-step-personalize';
import { OnboardingStepSetup } from './onboarding-step-setup';
import { OnboardingStepWelcome } from './onboarding-step-welcome';
import { useOnboardingWizard } from './onboarding-wizard-state';

type WizardHandle = ReturnType<typeof useOnboardingWizard>;

function SetupStepAdapter({ wizard }: { wizard: WizardHandle }) {
  return (
    <OnboardingStepSetup
      role={wizard.role ?? 'teacher'}
      fullName={wizard.fullName}
      draftCourse={wizard.draftCourse}
      requestedClassIds={wizard.requestedClassIds}
      actions={{
        onSaveCourse: (payload) => {
          wizard.setDraftCourse(payload);
          wizard.setStep(4);
        },
        onSkipCourse: () => {
          wizard.setDraftCourse(null);
          wizard.setStep(4);
        },
        onToggleRequestedClass: wizard.toggleRequestedClass,
        onContinueStudent: () => wizard.setStep(4),
        onSkipStudent: () => {
          wizard.clearRequestedClasses();
          wizard.setStep(4);
        },
        onBack: () => wizard.setStep(2),
      }}
    />
  );
}

function ActiveStepView({ wizard }: { wizard: WizardHandle }) {
  const role = wizard.role ?? 'teacher';

  if (wizard.step === 1) {
    return (
      <OnboardingStepWelcome
        firstName={wizard.firstName}
        role={wizard.role}
        onSelectRole={wizard.selectRole}
      />
    );
  }
  if (wizard.step === 2) {
    return (
      <OnboardingStepFeatures
        role={role}
        department={wizard.department}
        onBack={() => wizard.setStep(1)}
        onContinue={(dept) => {
          wizard.setDepartment(dept);
          wizard.setStep(3);
        }}
      />
    );
  }
  if (wizard.step === 3) return <SetupStepAdapter wizard={wizard} />;
  return (
    <OnboardingStepPayoff
      role={role}
      department={wizard.department}
      draftCourse={wizard.draftCourse}
      requestedCount={wizard.requestedClassIds.length}
      isPending={wizard.isPending}
      onBack={() => wizard.setStep(3)}
      onComplete={wizard.handleComplete}
    />
  );
}

export function OnboardingForm({
  initialFirstName = '',
  initialFullName = '',
  userId,
}: {
  initialFirstName?: string;
  initialFullName?: string;
  userId?: string;
}) {
  const wizard = useOnboardingWizard(initialFirstName, initialFullName, userId);

  return (
    <section
      aria-label="Attender Onboarding"
      className="onboarding-stage p-5 sm:p-8 lg:p-10"
    >
      <OnboardingProgress
        currentStep={wizard.step}
        subProgress={0}
        maxVisited={wizard.maxVisited}
        onJumpStep={(target) => wizard.setStep(target)}
      />

      {wizard.error ? (
        <div className="alert-error" role="alert">
          {wizard.error}
        </div>
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
        <div className="lg:col-span-5">
          <OnboardingIllustration step={wizard.step} />
        </div>
        <div className="lg:col-span-7 min-w-0">
          <ActiveStepView wizard={wizard} />
        </div>
      </div>
    </section>
  );
}
