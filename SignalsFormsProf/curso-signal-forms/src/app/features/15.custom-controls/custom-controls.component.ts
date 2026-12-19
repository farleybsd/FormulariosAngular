import { Component, signal } from '@angular/core';
import { Otp } from './components/otp/otp.component';
import { debounce, form, FormField, maxLength } from '@angular/forms/signals';
import { JsonPipe } from '@angular/common';

interface FormModel {
  otp: string;
}

@Component({
  selector: 'app-custom-controls',
  imports: [Otp, FormField, JsonPipe],
  templateUrl: './custom-controls.component.html',
  styleUrl: './custom-controls.component.css',
})
export class CustomControls {
  protected formModel = signal<FormModel>({
    otp: '',
  });

  protected form = form(this.formModel, (schema) => {
    maxLength(schema.otp, 8);
  });

  reset() {
    this.form.otp().reset();
  }

  focus() {
    this.form.otp().focusBoundControl();
  }
}
