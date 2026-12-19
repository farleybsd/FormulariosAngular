import { Component, signal } from '@angular/core';
import {
  form,
  FormField,
  FormRoot,
  required,
  schema,
  submit,
  validateHttp,
} from '@angular/forms/signals';

@Component({
  selector: 'app-submit-form',
  imports: [FormField, FormRoot],
  templateUrl: './submit-form.component.html',
  styleUrl: './submit-form.component.css',
})
export class SubmitForm {
  errorMessage = signal('');

  formModel = signal({
    username: '',
  });

  form = form(
    this.formModel,
    (schema) => {
      required(schema.username, { message: 'Username é obrigatório' });

      validateHttp(schema.username, {
        request: ({ value }) => {
          const username = value();
          return `http://localhost:3000/usernames?username:eq=${username}`;
        },
        onError: (error) => {},
        onSuccess: (result: { id: number; username: string }[], { fieldTree }) => {
          if (result.length > 0) {
            return {
              fieldTree,
              kind: 'usernameIsTaken',
              message: 'Username já está em uso',
            };
          }

          return null;
        },
        debounce: 500,
        when: ({ value }) => !!value(),
      });
    },
    {
      submission: {
        action: async (form) => {
          console.log('submit', form().value());

          await new Promise((resolve) => {
            setTimeout(() => {
              resolve(true);
            }, 3000);
          });

          console.log('finalizou o timer');

          // return {
          //   kind: 'serverError',
          //   fieldTree: form.username().fieldTree,
          //   message: 'Esse erro veio do servidor'
          // };
        },
        onInvalid: (form) => {
          this.errorMessage.set('Ainda existe erros no formulário');
        },
        ignoreValidators: 'none',
      },
    },
  );

  async save() {
    const result = await submit(this.form);

    console.log('resultado', result);
  }
}
