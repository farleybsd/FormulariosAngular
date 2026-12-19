import { StepFormKeys } from '../models/step-form-keys.enum';
import { StepKeys } from '../models/step-keys.enum';
import { Step } from '../models/step.interface';

export const steps: Step[] = [
  {
    key: StepKeys.Personal,
    label: 'Dados pessoais',
    path: 'dados-pessoais',
    formKey: StepFormKeys.PersonalData,
  },
  {
    key: StepKeys.Address,
    label: 'Endereço',
    path: 'endereco',
    formKey: StepFormKeys.AddressData,
  },
  {
    key: StepKeys.Payment,
    label: 'Pagamento',
    path: 'pagamento',
    formKey: StepFormKeys.PaymentData,
  },
];
