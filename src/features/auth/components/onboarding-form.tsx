'use client';

import { OnboardingIllustration } from './onboarding-illustration';
import { OnboardingProgress } from './onboarding-progress';
import { OnboardingStepPayoff } from './onboarding-step-payoff';
import { OnboardingStepPersonalize } from './onboarding-step-personalize';
import { OnboardingStepSetup } from './onboarding-step-setup';
import { OnboardingStepWelcome } from './onboarding-step-welcome';
import {
  defaultSetupForRole,
  useOnboardingWizard,
} from './onboarding-wizard-state';

type WizardHandle = ReturnType<typeof useOnboardingWizard>;

function PersonalizeOrSetupStep({ wizard }: { wizard: WizardHandle }) {
  const { subStep, role, goal, preference, setup } = wizard;
  if (wizard.step === 2) {
    return (
      <OnboardingStepPersonalize
        subStep={subStep}
        role={role}
        goal={goal}
        preference={preference}
        onSelectRole={wizard.handleSelectRole}
        onSelectGoal={(g) => {
          wizard.setGoal(g);
          wizard.setSubStep('preference');
        }}
        onSelectPreference={(p) => {
          wizard.setPreference(p);
          wizard.goToStep(3);
        }}
        onBack={wizard.handleBackFromPersonalize}
        onSkip={() => {
          if (subStep === 'goal') wizard.setSubStep('preference');
          else wizard.goToStep(3);
        }}
      />
    );
  }
  return (
    <OnboardingStepSetup
      role={role ?? 'teacher'}
      values={setup}
      onChange={(patch) => wizard.setSetup((prev) => ({ ...prev, ...patch }))}
      onNext={() => wizard.goToStep(4)}
      onSkip={() => {
        wizard.setSetup(defaultSetupForRole(role ?? 'teacher'));
        wizard.goToStep(4);
      }}
      onBack={() => {
        wizard.setSubStep('preference');
        wizard.setStep(2);
      }}
    />
  );
}

function ActiveStepView({ wizard }: { wizard: WizardHandle }) {
  if (wizard.step === 1) {
    return (
      <OnboardingStepWelcome
        firstName={wizard.firstName}
        onStart={() => {
          wizard.setSubStep('role');
          wizard.goToStep(2);
        }}
        onSkipIntro={() => {
          wizard.setSubStep('role');
          wizard.goToStep(2);
        }}
      />
    );
  }
  if (wizard.step === 2 || wizard.step === 3) {
    return <PersonalizeOrSetupStep wizard={wizard} />;
  }
  return (
    <OnboardingStepPayoff
      role={wizard.role ?? 'teacher'}
      goal={wizard.goal}
      preference={wizard.preference}
      setup={wizard.setup}
      isPending={wizard.isPending}
      onBack={() => wizard.setStep(3)}
      onComplete={wizard.handleComplete}
    />
  );
}

export function OnboardingForm() {
  const wizard = useOnboardingWizard();
  const subProgress =
    wizard.subStep === 'role' ? 8 : wizard.subStep === 'goal' ? 16 : 25;

  return (
    <section
      aria-label="Attender Onboarding"
      className="onboarding-stage p-5 sm:p-8 lg:p-10"
    >
      <OnboardingProgress
        currentStep={wizard.step}
        subProgress={subProgress}
        maxVisited={wizard.maxVisited}
        onJumpStep={(target) => {
          if (target === 2) wizard.setSubStep('role');
          wizard.setStep(target);
        }}
      />

      {wizard.error && (
        <div className="alert-error" role="alert">
          {wizard.error}
        </div>
      )}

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
