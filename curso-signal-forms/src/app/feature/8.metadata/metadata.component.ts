import { httpResource } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  Signal,
  signal,
  untracked,
} from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import {
  createMetadataKey,
  form,
  metadata,
  FormField,
  required,
  minLength,
  maxLength,
  MetadataReducer,
  createManagedMetadataKey,
} from '@angular/forms/signals';
import { debounceTime } from 'rxjs';

const sumReducer: MetadataReducer<number, number> = {
  getInitial: () => 0,
  reduce: (acc, item) => acc + item,
};

const USERNAME_HELP = createMetadataKey<string>();
const HELP_LIST = createMetadataKey<string, string[]>(MetadataReducer.list());
const PASSWORD_SCORE = createMetadataKey<number, number>(sumReducer);

const USERNAME_GENERATOR = createManagedMetadataKey((value: Signal<string | undefined>) => {
  const response = signal<string | null>(null);

  const debouncedValue = toSignal(toObservable(value).pipe(debounceTime(500)));

  const resourceRef = httpResource<{ id: number; username: string }[]>(() => {
    const username = debouncedValue();
    if (!username) {
      return undefined;
    }
    return `http://localhost:3000/usernames?username:eq=${username}`;
  });
  effect(() => {
    if (!resourceRef.hasValue()) {
      return undefined;
    }

    const isUsernameTaken = resourceRef.value().length > 0;

    if (isUsernameTaken) {
      const randowNumber = Math.floor(Math.random() * 1000);
      const newUsername = `${value()}${randowNumber}`;

      untracked(() => {
        response.set(newUsername);
      }); // Evitar loop infinito de atualização do sinal
    } else {
      untracked(() => {
        response.set(null);
      }); // Evitar loop infinito de atualização do sinal
    }
  });

  return response;
});

interface FormModel {
  username: string;
  password: string;
}
@Component({
  selector: 'app-metadata',
  imports: [FormField],
  templateUrl: './metadata.component.html',
  styleUrl: './metadata.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Metadata {
  protected readonly USERNAME_HELP = USERNAME_HELP;
  protected readonly HELP_LIST = HELP_LIST;
  protected readonly USERNAME_GENERATOR = USERNAME_GENERATOR;

  protected formModel = signal<FormModel>({
    username: '',
    password: '',
  });
  protected form = form(this.formModel, (schema) => {
    required(schema.username, { message: 'Username é obrigatorio' });
    minLength(schema.username, 5, { message: 'Username precisa ter no minimo 5 caracteres' });
    maxLength(schema.username, 20, { message: 'Username precisa ter no maximo 20 caracteres' });
    metadata(schema.username, USERNAME_GENERATOR, (fieldContext) => {
      return fieldContext.value();
    });
    metadata(schema.username, USERNAME_HELP, (fieldContext) => {
      const value = fieldContext.value();
      const valueLength = value.length;
      const minLength = fieldContext.state.minLength!()!;
      const maxLength = fieldContext.state.maxLength!()!;
      const touched = fieldContext.state.touched();

      if (!touched) {
        if (valueLength === 0) {
          return `Digite um username com no minino ${minLength} caracteres e no maximo ${maxLength}`;
        }

        if (valueLength < 5) {
          return 'Boa Continue Digitando';
        }
      }

      if (valueLength >= 5 && valueLength < 20) {
        return 'Muito bom! Esse username esta otimo';
      }

      if (valueLength > 20) {
        return 'O Username precisa ter menos de 20 caracteres';
      }

      return '';
    });

    metadata(schema.password, HELP_LIST, () => 'Mensagem 1');
    metadata(schema.password, HELP_LIST, () => 'Mensagem 2');

    metadata(schema.password, PASSWORD_SCORE, (fieldContext) => {
      if (fieldContext.value().length > 5) {
        return 25;
      } else {
        return 0;
      }
    });

    metadata(schema.password, PASSWORD_SCORE, (fieldContext) => {
      if (/[A-Z]/.test(fieldContext.value())) {
        return 25;
      } else {
        return 0;
      }
    });

    metadata(schema.password, PASSWORD_SCORE, (fieldContext) => {
      if (/[^a-zA-Z0-9]/.test(fieldContext.value())) {
        return 50;
      } else {
        return 0;
      }
    });
  });

  protected passwordScore = computed(() => {
    const score = this.form.password().metadata(PASSWORD_SCORE)!();

    if (score < 25) {
      return 'Senha fraca';
    }
    if (score <= 50) {
      return 'Senha Normal';
    }

    return 'Senha Forte';
  });

  protected passwordScoreClass = computed(() => {
    const score = this.form.password().metadata(PASSWORD_SCORE)!();

    if (score < 25) {
      return 'text-error';
    }
    if (score <= 50) {
      return 'text-warning';
    }

    return 'text-success';
  });
}
