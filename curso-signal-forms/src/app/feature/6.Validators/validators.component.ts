import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  email,
  form,
  FormField,
  max,
  maxLength,
  min,
  minLength,
  pattern,
  required,
  validate,
} from '@angular/forms/signals';

interface Employee {
  username: string;
  age: number;
  email: string;
}

@Component({
  selector: 'app-validators',
  imports: [FormField],
  templateUrl: './validators.component.html',
  styleUrl: './validators.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Validators {
  employeeModel = signal<Employee>({
    username: '',
    age: 0,
    email: '',
  });
  form = form(this.employeeModel, (schema) => {
    required(schema.username, { message: 'Username is required' });
    minLength(schema.username, 5, {
      message: 'Username precisa ter no mínimo 5 caracteres',
    });
    maxLength(schema.username, 15, {
      message: 'Username pode ter no máximo 15 caracteres',
    });
    min(schema.age, 18, { message: 'Idade deve ser no mínimo 18 anos' });
    max(schema.age, 65, { message: 'Idade deve ser no máximo 65 anos' });
    required(schema.email, { message: 'Email is required' });
    email(schema.email, { message: 'Email invalido' });
    pattern(schema.username, /^[a-z0-9@]+$/, {
      message: 'Username deve conter apenas letras minúsculas e números',
    });
    validate(schema.username, ({ value }) => {
      if (!value().startsWith('@')) {
        return {
          kind: 'missingAt',
          message: 'Username deve começar com @',
        };
      }
      return null;
    });
  });
}
