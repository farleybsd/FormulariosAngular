import { Component, computed, inject, Injector, input, linkedSignal, OnInit } from '@angular/core';
import {
  form,
  pattern,
  required,
  SchemaPath,
  FormRoot,
  FormField,
  FieldTree,
  maxLength,
  minLength,
  email,
  min,
  max,
  FormOptions,
} from '@angular/forms/signals';
import { Fieldset } from '../../18.custom-fieldset/components/fieldset/fieldset.component';

type FormFieldValidator<T = never> = { value: T; message: string };

type FormFieldType = 'text' | 'password' | 'email' | 'number' | 'radio' | 'checkbox' | 'select';

type FormFieldValueByType = {
  text: string;
  password: string;
  email: string;
  number: number;
  radio: string;
  checkbox: boolean;
  select: string;
};

type EssentialFormFieldSchema<T extends FormFieldType> = {
  name: string;
  type: T;
  initialValue: FormFieldValueByType[T];
  label?: string;
  validators?: {
    required?: Omit<FormFieldValidator, 'value'>;
  };
};

type GetFormFieldByType<T extends FormFieldType> = T extends 'text' | 'password'
  ? EssentialFormFieldSchema<T> & {
      placeholder?: string;
      validators?: EssentialFormFieldSchema<T>['validators'] & {
        pattern?: FormFieldValidator<RegExp>;
        minLength?: FormFieldValidator<number>;
        maxLength?: FormFieldValidator<number>;
      };
    }
  : T extends 'email'
    ? EssentialFormFieldSchema<T> & {
        placeholder?: string;
        validators?: EssentialFormFieldSchema<T>['validators'] & {
          email?: Omit<FormFieldValidator, 'value'>;
        };
      }
    : T extends 'number'
      ? EssentialFormFieldSchema<T> & {
          placeholder?: string;
          validators?: EssentialFormFieldSchema<T>['validators'] & {
            min?: FormFieldValidator<number>;
            max?: FormFieldValidator<number>;
          };
        }
      : T extends 'select'
        ? EssentialFormFieldSchema<T> & {
            placeholder?: string;
            options: {
              value: FormFieldValueByType[T];
              label: string;
            }[];
          }
        : T extends 'radio'
          ? EssentialFormFieldSchema<T> & {
              options: {
                value: FormFieldValueByType[T];
                label: string;
              }[];
            }
          : EssentialFormFieldSchema<T> & {
              legend?: string;
            }; // checkbox

type FormFieldSchema = GetFormFieldByType<FormFieldType>;

export interface FormSchema {
  fields: FormFieldSchema[];
  submitBtn?: {
    label?: string;
    submittingLabel?: string;
  };
  options?: FormOptions<Record<string, unknown>>;
}

type UiFormField = {
  [T in FormFieldType]: GetFormFieldByType<T> & {
    fieldTree: FieldTree<FormFieldValueByType[T]>;
  };
}[FormFieldType];

@Component({
  selector: 'app-json-form-builder',
  imports: [FormRoot, Fieldset, FormField],
  templateUrl: './json-form-builder.component.html',
  styleUrl: './json-form-builder.component.css',
})
export class JsonFormBuilder implements OnInit {
  private injector = inject(Injector);

  schema = input.required<FormSchema>();

  protected fields = computed(() => this.schema().fields);

  protected formModel = linkedSignal(() => {
    return this.fields().reduce(
      (acc, item) => {
        acc[item.name] = item.initialValue;
        return acc;
      },
      {} as Record<string, unknown>,
    );
  });

  protected uiFields = computed(() => {
    return this.fields().map((field) => {
      return {
        ...field,
        fieldTree: this.form?.[field.name] as FieldTree<FormFieldValueByType[typeof field.type]>,
      } as UiFormField;
    });
  });

  protected form: FieldTree<Record<string, unknown>> | null = null;

  ngOnInit(): void {
    this.form = this.createForm();
  }

  private createForm() {
    return form(
      this.formModel,
      (schema) => {
        this.fields().forEach((field) => {
          if (field.validators?.required) {
            required(schema[field.name] as SchemaPath<unknown>, {
              message: field.validators.required.message,
            });
          }

          if (field.type === 'text' || field.type === 'password') {
            if (field.validators?.pattern) {
              pattern(schema[field.name] as SchemaPath<string>, field.validators.pattern.value, {
                message: field.validators.pattern.message,
              });
            }

            if (field.validators?.maxLength) {
              maxLength(
                schema[field.name] as SchemaPath<string>,
                field.validators.maxLength.value,
                {
                  message: field.validators.maxLength.message,
                },
              );
            }

            if (field.validators?.minLength) {
              minLength(
                schema[field.name] as SchemaPath<string>,
                field.validators.minLength.value,
                {
                  message: field.validators.minLength.message,
                },
              );
            }
          }

          if (field.type === 'email') {
            if (field.validators?.email) {
              email(schema[field.name] as SchemaPath<string>, {
                message: field.validators.email.message,
              });
            }
          }

          if (field.type === 'number') {
            if (field.validators?.min) {
              min(schema[field.name] as SchemaPath<number>, field.validators.min.value, {
                message: field.validators.min.message,
              });
            }

            if (field.validators?.max) {
              max(schema[field.name] as SchemaPath<number>, field.validators.max.value, {
                message: field.validators.max.message,
              });
            }
          }
        });
      },
      {
        injector: this.injector,
        ...(this.schema().options ?? {}),
      },
    );
  }
}
