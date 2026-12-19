import { Service, signal } from '@angular/core';
import { form, pattern, email, required } from '@angular/forms/signals';
import { StepFormKeys } from '../models/step-form-keys.enum';

interface FormModel {
  [StepFormKeys.PersonalData]: {
    name: string;
    email: string;
    cpf: string;
  };
  [StepFormKeys.AddressData]: {
    zipcode: string;
    street: string;
    number: string;
    complement: string;
    city: string;
    state: string;
  };
  [StepFormKeys.PaymentData]: {
    creditCardNumber: string;
    cvv: string;
    expirationDate: string;
  };
}

@Service()
export class FormService {
  private formModel = signal<FormModel>({
    [StepFormKeys.PersonalData]: {
      name: '',
      email: '',
      cpf: '',
    },
    [StepFormKeys.AddressData]: {
      zipcode: '',
      street: '',
      number: '',
      complement: '',
      city: '',
      state: '',
    },
    [StepFormKeys.PaymentData]: {
      creditCardNumber: '',
      cvv: '',
      expirationDate: '',
    },
  });

  readonly form = form(this.formModel, (schema) => {
    required(schema.personalData.name, { message: 'Nome é obrigatório' });
    required(schema.personalData.email, { message: 'Email é obrigatório' });
    email(schema.personalData.email, { message: 'Email inválido' });
    required(schema.personalData.cpf, { message: 'CPF é obrigatório' });
    pattern(schema.personalData.cpf, /^[0-9]{11}$/, {
      message: 'CPF deve ter 11 caracteres numéricos',
    });
    required(schema.addressData.zipcode, { message: 'CEP é obrigatório' });
    pattern(schema.addressData.zipcode, /^[0-9]{8}$/, {
      message: 'CEP deve ter 8 caracteres numéricos',
    });
    required(schema.addressData.street, { message: 'Rua é obrigatório' });
    required(schema.addressData.number, { message: 'Número é obrigatório' });
    required(schema.addressData.city, { message: 'Cidade é obrigatório' });
    required(schema.addressData.state, { message: 'Estado é obrigatório' });
    required(schema.paymentData.creditCardNumber, { message: 'Número do cartão é obrigatório' });
    pattern(schema.paymentData.creditCardNumber, /^[0-9]{16}$/, {
      message: 'O número do cartão deve ter 16 caracteres numéricos',
    });
    required(schema.paymentData.cvv, { message: 'CVV é obrigatório' });
    pattern(schema.paymentData.cvv, /^[0-9]{3,4}$/, {
      message: 'O CVV deve ter 3 ou 4 caracteres numéricos',
    });
    required(schema.paymentData.expirationDate, { message: 'Data de expiração é obrigatório' });
    pattern(schema.paymentData.expirationDate, /^[0-9]{2}\/[0-9]{2}$/, {
      message: 'A data de expiração deve estar no formato MM/AA',
    });
  });
}
