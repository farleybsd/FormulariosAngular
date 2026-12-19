import { Component, signal } from '@angular/core';
import { form, FormField, FormRoot, required } from '@angular/forms/signals';

interface User {
  name: string;
  username: string;
  email: string;
}

@Component({
  selector: 'app-field-focus',
  imports: [FormField, FormRoot],
  templateUrl: './field-focus.component.html',
  styleUrl: './field-focus.component.css',
})
export class FieldFocus {
  formModel = signal<User>({
    name: '',
    username: '',
    email: '',
  });

  form = form(
    this.formModel,
    (schema) => {
      required(schema.name, { message: 'Campo obrigatório' });
      required(schema.username, { message: 'Campo obrigatório' });
      required(schema.email, { message: 'Campo obrigatório' });
    },
    {
      submission: {
        action: async () => {
          console.log(this.formModel());
        },
        onInvalid: (form) => {
          form().errorSummary()[0]?.fieldTree().focusBoundControl();
        },
      },
    },
  );

  applyFocus() {}
}
