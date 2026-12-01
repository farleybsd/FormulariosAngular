import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { applyEach, email, form, FormField, required } from '@angular/forms/signals';

interface FormModel {
  emails: string[];
}

@Component({
  selector: 'app-array-field',
  imports: [FormField, JsonPipe],
  templateUrl: './array-field.component.html',
  styleUrl: './array-field.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ArrayField {
  protected formModel = signal<FormModel>({
    emails: [''],
  });

  protected hasLessThanTwoEmails = computed(() => {
    return this.form.emails().value().length < 2;
  });

  protected form = form(this.formModel,schema => {
    applyEach(schema.emails,(schemaItem) => {
      required(schemaItem, { message: 'Email is required' });
      email(schemaItem, { message: 'Email is invalid' });
    })
  });

  protected add() {
    this.form.emails().value.update((value) => [...value, '']);
  }
  protected remove(index: number) {
    this.form.emails().value.update((value) => {
      return value.filter((email, i) => i !== index);
    });
  }
}
