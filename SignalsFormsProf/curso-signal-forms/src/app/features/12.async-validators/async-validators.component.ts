import { Component, resource, signal } from '@angular/core';
import { form, FormField, validateAsync, validateHttp } from '@angular/forms/signals';

interface FormModel {
  email: string;
  username: string;
}

@Component({
  selector: 'app-async-validators',
  imports: [FormField],
  templateUrl: './async-validators.component.html',
  styleUrl: './async-validators.component.css',
})
export class AsyncValidators {
  formModel = signal<FormModel>({
    email: '',
    username: '',
  });

  form = form(this.formModel, (schema) => {
    validateAsync(schema.email, {
      params: ({ value }) => {
        const email = value();

        if (!email) {
          return undefined;
        }

        return { email };
      },
      factory: (params) => {
        return resource({
          params: () => ({ email: params()?.email }),
          loader: ({ params: { email } }) => {
            if (!email) {
              return Promise.resolve(undefined);
            }

            // return this.isEmailTaken(email);

            throw new Error('Alguma coisa deu errado');
          },
        });
      },

      onSuccess: (result, { fieldTree }) => {
        if (!result) {
          return null;
        }

        return {
          kind: 'emailTaken',
          message: 'Email já cadastrado',
          fieldTree,
        };
      },

      onError: (error) => {
        return {
          kind: 'randomError',
          message: (error as Error).message,
        };
      },
    });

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
  });

  private takenEmails = signal<string[]>(['teste@gmail.com', 'joao@test.com']);

  private isEmailTaken(email: string) {
    return new Promise<boolean>((resolve) => {
      setTimeout(() => {
        const isTaken = this.takenEmails().includes(email);
        resolve(isTaken);
      }, 1000);
    });
  }
}
