import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { email, FormField } from '@angular/forms/signals';
import { SignalFormControl } from '@angular/forms/signals/compat';

@Component({
  selector: 'app-reactive-forms-migration',
  imports: [ReactiveFormsModule, FormField],
  templateUrl: './reactive-forms-migration.component.html',
  styleUrl: './reactive-forms-migration.component.css',
})
export class ReactiveFormsMigration {
  protected email = new SignalFormControl('', (schema) => {
    email(schema, { message: 'Email inválido' });
  });

  form = new FormGroup({
    name: new FormControl(''),
    email: this.email,
  });
}
