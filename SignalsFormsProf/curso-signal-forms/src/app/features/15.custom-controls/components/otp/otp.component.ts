import {
  Component,
  computed,
  ElementRef,
  input,
  InputSignal,
  InputSignalWithTransform,
  model,
  output,
  OutputRef,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FormValueControl } from '@angular/forms/signals';

@Component({
  selector: 'app-otp',
  imports: [FormsModule],
  templateUrl: './otp.component.html',
  styleUrl: './otp.component.css',
})
export class Otp implements FormValueControl<string> {
  value = model('');

  maxLength = input<number | undefined>();

  touch = output();

  resolvedMaxLength = computed(() => this.maxLength() ?? 4);

  numberQuantityArray = computed(() => Array(this.resolvedMaxLength()));

  inputElementRef = viewChild.required<ElementRef<HTMLInputElement>>('input');

  focus(options?: FocusOptions): void {
    this.inputElementRef().nativeElement.focus(options);
  }

  reset(): void {
    this.value.set('');
  }
}
