import { Routes } from '@angular/router';
import { SimplesForm } from './feature/1.simple-form/simples-form.component';
import { NativeFields } from './feature/2.native-fields/native-fields.component';
import { SubForms } from './feature/3.sub-forms/sub-forms.component';
import { TranslateModel } from './feature/4.translate-model/translate-model.component';
import { ArrayField } from './feature/5.array-field/array-field.component';
import { Validators } from './feature/6.Validators/validators.component';
import { StateClasses } from './feature/7.state-classes/state-classes.component';
import { Metadata } from './feature/8.metadata/metadata.component';

export const routes: Routes = [
  {
    path: '1-simple-form',
    component: SimplesForm,
  },
  {
    path: '2-native-fields',
    component: NativeFields,
  },
  {
    path: '3-sub-forms',
    component: SubForms,
  },
  {
     path: '4-Translate-Model',
    component: TranslateModel,
  },
  {
     path: '5-Array-Field',
    component: ArrayField,
  },
   {
     path: '6-Validators',
    component: Validators,
  },
  {
     path: '7-State-Classe',
    component: StateClasses,
  },
  {
    path: 'Metadata',
    component: Metadata,
  }
];
