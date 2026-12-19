import { Component, computed, contentChild, input } from '@angular/core';
import { FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-fieldset',
  imports: [],
  templateUrl: './fieldset.component.html',
  styleUrl: './fieldset.component.css',
})
export class Fieldset {
  public label = input<string>();

  private formField = contentChild(FormField);

  private state = computed(() => this.formField()?.state());

  protected errors = computed(() => this.state()?.errors());

  protected touched = computed(() => this.state()?.touched());
}
