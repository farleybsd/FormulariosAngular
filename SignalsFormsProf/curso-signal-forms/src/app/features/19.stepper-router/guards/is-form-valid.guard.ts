import { CanActivateFn } from '@angular/router';
import { StepKeys } from '../models/step-keys.enum';
import { FormService } from '../services/form.service';
import { inject } from '@angular/core';
import { steps } from '../data/steps';

export const isFormValidGuard = (stepKey: StepKeys) => {
  const guardFn: CanActivateFn = (route, state) => {
    const formService = inject(FormService);

    if (stepKey === StepKeys.Personal) {
      return true;
    }

    const formKey = findFormKeyFromPreviousStep(stepKey);

    const isValid = formService.form[formKey]().valid();

    return isValid;
  };

  return guardFn;
};

function findFormKeyFromPreviousStep(stepKey: StepKeys) {
  const stepIndex = steps.findIndex((step) => step.key === stepKey);
  const formKey = steps[stepIndex - 1].formKey;
  return formKey;
}
