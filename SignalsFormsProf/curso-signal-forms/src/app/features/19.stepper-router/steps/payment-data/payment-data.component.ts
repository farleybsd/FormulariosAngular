import { Component, inject } from '@angular/core';
import { Fieldset } from "../../../18.custom-fieldset/components/fieldset/fieldset.component";
import { FormField } from "@angular/forms/signals";
import { FormService } from '../../services/form.service';

@Component({
  selector: 'app-payment-data',
  imports: [Fieldset, FormField],
  templateUrl: './payment-data.component.html',
  styleUrl: './payment-data.component.css',
})
export class PaymentData {
  protected form = inject(FormService).form.paymentData;
}
