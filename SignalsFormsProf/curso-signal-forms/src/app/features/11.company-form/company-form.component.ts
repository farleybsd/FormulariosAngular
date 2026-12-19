import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  applyWhen,
  applyWhenValue,
  disabled,
  form,
  FormField,
  hidden,
  readonly,
  required,
} from '@angular/forms/signals';

interface CompanyRegistration {
  // isTaxPayer: boolean,
  company: {
    cnpj: string;
    legalName: string;
  };
  stateRegistration: string;
  sellsProduct: boolean;
  taxRegime: string;
  addressState: string;
  payment: {
    method: 'pix' | 'bank';
    pix: {
      key: string;
    };
    bank: {
      code: string;
      agency: string;
      account: string;
    };
  };
}

@Component({
  selector: 'app-company-form',
  imports: [FormField, FormsModule, JsonPipe],
  templateUrl: './company-form.component.html',
  styleUrl: './company-form.component.css',
})
export class CompanyForm {
  protected isTaxPayer = signal(false);

  protected isApproved = signal(false);

  protected formModel = signal<CompanyRegistration>({
    company: {
      cnpj: '',
      legalName: '',
    },
    stateRegistration: '',
    sellsProduct: false,
    taxRegime: '',
    addressState: '',
    payment: {
      method: 'pix',
      pix: {
        key: '',
      },
      bank: {
        code: '',
        agency: '',
        account: '',
      },
    },
  });

  protected form = form(this.formModel, (schema) => {
    required(schema.stateRegistration, {
      when: ({ valueOf }) => this.isTaxPayer(),
      message: 'Inscrição estadual é obrigatório',
    });

    applyWhenValue(
      schema,
      ({ sellsProduct }) => sellsProduct === true,
      (schema) => {
        required(schema.stateRegistration, { message: 'Inscrição estadual é obrigatório' });
        required(schema.taxRegime, { message: 'Regime tributário é obrigatório' });
        required(schema.addressState, { message: 'Estado é obrigatório' });
      },
    );

    hidden(schema.payment.bank, {
      when: ({ valueOf }) => valueOf(schema.payment.method) !== 'bank',
    });

    hidden(schema.payment.pix, {
      when: ({ valueOf }) => valueOf(schema.payment.method) !== 'pix',
    });

    readonly(schema.company.cnpj, {
      when: () => this.isApproved(),
    });

    readonly(schema.company.legalName, {
      when: () => this.isApproved(),
    });

    disabled(schema.payment, {
      when: ({ valueOf }) =>
        !valueOf(schema.company.cnpj) ? 'Preencha o CNPJ da empresa primeiro' : false,
    });

    disabled(schema.payment, {
      when: ({ valueOf }) =>
        !valueOf(schema.company.cnpj) ? 'Preencha o CNPJ da empresa primeiro 2' : false,
    });
  });
}
