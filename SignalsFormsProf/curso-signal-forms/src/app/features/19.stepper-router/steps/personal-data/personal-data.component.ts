import { Component, inject } from '@angular/core';
import { Fieldset } from '../../../18.custom-fieldset/components/fieldset/fieldset.component';
import { FormField } from "@angular/forms/signals";
import { FormService } from '../../services/form.service';

@Component({
  selector: 'app-personal-data',
  imports: [Fieldset, FormField],
  templateUrl: './personal-data.component.html',
  styleUrl: './personal-data.component.css',
})
export class PersonalData {
  protected form = inject(FormService).form.personalData;
}
