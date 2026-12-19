import { Routes } from '@angular/router';
import { SimplesForm } from './features/1.simple-form/simples-form.component';
import { NativeFields } from './features/2.native-fields/native-fields.component';
import { SubForms } from './features/3.sub-forms/sub-forms.component';
import { TranslateModel } from './features/4.translate-model/translate-model.component';
import { ArrayField } from './features/5.array-field/array-field.component';
import { Validators } from './features/6.validators/validators.component';
import { StateClasses } from './features/7.state-classes/state-classes.component';
import { Metadata } from './features/8.metadata/metadata.component';
import { CrossFieldValidation } from './features/9.cross-field-validation/cross-field-validation.component';
import { Zod } from './features/10.zod/zod.component';
import { CompanyForm } from './features/11.company-form/company-form.component';
import { AsyncValidators } from './features/12.async-validators/async-validators.component';
import { SubmitForm } from './features/13.submit-form/submit-form.component';
import { FieldFocus } from './features/14.field-focus/field-focus.component';
import { CustomControls } from './features/15.custom-controls/custom-controls.component';
import { ReactiveFormsMigration } from './features/16.reactive-forms-migration/reactive-forms-migration.component';
import { CompatForm } from './features/17.compat-form/compat-form.component';
import { CustomFieldset } from './features/18.custom-fieldset/custom-fieldset.component';
import { stepperRouterRoutes } from './features/19.stepper-router/routes';
import { JsonFormBuilderPlayground } from './features/20.json-form-builder-playground/json-form-builder-playground.component';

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
    path: '4-translate-model',
    component: TranslateModel,
  },
  {
    path: '5-array-field',
    component: ArrayField,
  },
  {
    path: '6-validators',
    component: Validators,
  },
  {
    path: '7-state-classes',
    component: StateClasses,
  },
  {
    path: '8-matadata',
    component: Metadata,
  },
  {
    path: 'cross-field-validation',
    component: CrossFieldValidation,
  },
  {
    path: 'zod',
    component: Zod
  },
  {
    path: 'company form',
    component: CompanyForm
  },
   {
    path: 'async-validators',
    component: AsyncValidators
  },
  {
    path: 'submit-form',
    component: SubmitForm
  },
  {
    path: 'field-focus',
    component: FieldFocus
  },
  {
    path: 'custom-controls',
    component: CustomControls
  },
  {
    path: 'reactive-forms-migration',
    component: ReactiveFormsMigration
  },
  {
    path: 'compat-form',
    component: CompatForm
  },
  {
    path: 'custom-fieldset',
    component: CustomFieldset
  },
  {
    path: 'stepper-router',
    children: stepperRouterRoutes
  },
  {
    path: 'json-form-builder',
    component: JsonFormBuilderPlayground
  }
];
