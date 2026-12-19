import { Routes } from '@angular/router';
import { StepperRouter } from './stepper-router.component';
import { PersonalData } from './steps/personal-data/personal-data.component';
import { AddressData } from './steps/address-data/address-data.component';
import { PaymentData } from './steps/payment-data/payment-data.component';
import { isFormValidGuard } from './guards/is-form-valid.guard';
import { StepKeys } from './models/step-keys.enum';

export const stepperRouterRoutes: Routes = [
  {
    path: '',
    redirectTo: 'dados-pessoais',
    pathMatch: 'full',
  },
  {
    path: '',
    component: StepperRouter,
    children: [
      {
        path: 'dados-pessoais',
        component: PersonalData,
        canActivate: [isFormValidGuard(StepKeys.Personal)],
      },
      {
        path: 'endereco',
        component: AddressData,
        canActivate: [isFormValidGuard(StepKeys.Address)],
      },
      {
        path: 'pagamento',
        component: PaymentData,
        canActivate: [isFormValidGuard(StepKeys.Payment)],
      },
    ],
  },
];
