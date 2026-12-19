import { Component } from '@angular/core';
import { FormSchema, JsonFormBuilder } from './json-form-builder/json-form-builder.component';

@Component({
  selector: 'app-json-form-builder-playground',
  imports: [JsonFormBuilder],
  templateUrl: './json-form-builder-playground.component.html',
  styleUrl: './json-form-builder-playground.component.css',
})
export class JsonFormBuilderPlayground {
  protected schema: FormSchema = {
    submitBtn: {
      label: 'Salvar',
      submittingLabel: 'Salvando...',
    },
    fields: [
      {
        name: 'name',
        type: 'text',
        label: 'Nome',
        placeholder: 'Digite seu nome',
        initialValue: '',
        validators: {
          required: {
            message: 'Campo obrigatório',
          },
        },
      },
      {
        name: 'password',
        type: 'password',
        label: 'Senha',
        placeholder: 'Digite uma senha forte',
        initialValue: '',
        validators: {
          required: {
            message: 'Campo obrigatório',
          },
          pattern: {
            value: /[0-9]{8}/,
            message: 'A senha deve ter 8 caracteres numéricos',
          },
        },
      },
      {
        name: 'email',
        type: 'email',
        label: 'E-mail',
        placeholder: 'Digite seu email',
        initialValue: '',
        validators: {
          required: {
            message: 'Campo obrigatório',
          },
          email: {
            message: 'E-mail inválido',
          },
        },
      },
      {
        name: 'age',
        type: 'number',
        label: 'Idade',
        initialValue: 0,
        validators: {
          required: {
            message: 'Campo obrigatório',
          },
          min: {
            value: 18,
            message: 'Idade precisa ser maior que 18',
          },
          max: {
            value: 60,
            message: 'Idade precisa ser menor que 60',
          },
        },
      },
      {
        name: 'termos',
        type: 'checkbox',
        label: 'Termos',
        legend: 'Aceite os termos',
        initialValue: false,
        validators: {
          required: {
            message: 'Campo obrigatório',
          },
        },
      },
      {
        name: 'gender',
        type: 'radio',
        label: 'Gênero',
        initialValue: '',
        options: [
          {
            value: 'male',
            label: 'Masculino',
          },
          {
            value: 'female',
            label: 'Feminino',
          },
          {
            value: 'other',
            label: 'Outro',
          },
        ],
        validators: {
          required: {
            message: 'Campo obrigatório',
          },
        },
      },
      {
        name: 'profission',
        type: 'select',
        label: 'Profissão',
        initialValue: '',
        placeholder: 'Selecione uma profissão',
        options: [
          {
            value: 'programmer',
            label: 'Programador',
          },
          {
            value: 'designer',
            label: 'Designer',
          },
          {
            value: 'other',
            label: 'Outro',
          },
        ],
        validators: {
          required: {
            message: 'Campo obrigatório',
          },
        },
      },
    ],
    options: {
      submission: {
        action: async (form) => {
          console.log(form().value());
        },
      },
    },
  };
}
