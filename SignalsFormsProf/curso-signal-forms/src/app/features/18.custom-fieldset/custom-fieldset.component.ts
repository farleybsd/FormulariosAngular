import { Component, signal } from '@angular/core';
import { Fieldset } from './components/fieldset/fieldset.component';
import { email, form, FormField, required } from "@angular/forms/signals";

@Component({
  selector: 'app-custom-fieldset',
  imports: [Fieldset, FormField],
  templateUrl: './custom-fieldset.component.html',
  styleUrl: './custom-fieldset.component.css',
})
export class CustomFieldset {

  protected formModel = signal({
    email: '',
  })

  form = form(this.formModel, schema => {
    required(schema.email, { message: 'Email é obrigatório' });
    email(schema.email, { message: 'Email inválido' });
  })

}
