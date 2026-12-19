import { Component, inject } from '@angular/core';
import { Fieldset } from '../../../18.custom-fieldset/components/fieldset/fieldset.component';
import { FormField } from '@angular/forms/signals';
import { FormService } from '../../services/form.service';

@Component({
  selector: 'app-address-data',
  imports: [Fieldset, FormField],
  templateUrl: './address-data.component.html',
  styleUrl: './address-data.component.css',
})
export class AddressData {
  protected form = inject(FormService).form.addressData;
}
