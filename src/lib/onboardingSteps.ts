// Onboarding step map.
// Step 4 is the manual server-day question. Known servers skip it.
// Saved step numbers stay the same for every later screen, so a commander
// who stopped on season (5) or HQ (6) resumes on that same screen.
// A commander who stopped ON the manual day step (4) resumes on season (5)
// when their server is on the table, and stays on step 4 when it is not.

export function remapOnboardingStep(savedStep: number, serverKnown: boolean): number {
  if (!Number.isFinite(savedStep) || savedStep < 1) return 1
  const step = Math.trunc(savedStep)
  if (serverKnown && step === 4) return 5
  return step
}

export function nextOnboardingStep(currentStep: number, serverKnown: boolean): number {
  if (currentStep === 3 && serverKnown) return 5
  return currentStep + 1
}

export function previousOnboardingStep(currentStep: number, serverKnown: boolean): number {
  if (currentStep === 5 && serverKnown) return 3
  return Math.max(1, currentStep - 1)
}
