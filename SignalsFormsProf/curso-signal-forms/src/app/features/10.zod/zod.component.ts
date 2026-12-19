import { Component, signal } from '@angular/core';
import { form, FormField, validateStandardSchema } from '@angular/forms/signals';
import { z } from 'zod';

const ProductSchema = z.object({
  name: z.string().min(1, 'Campo obrigatório'),
  price: z.number().positive('Preço tem que maior que 0').nullable()
})

type Product = z.infer<typeof ProductSchema>

@Component({
  selector: 'app-zod',
  imports: [FormField],
  templateUrl: './zod.component.html',
  styleUrl: './zod.component.css',
})
export class Zod {

  protected formModel = signal<Product>({
    name: '',
    price: 0
  })

  protected form = form(this.formModel, schemaPath => {
    validateStandardSchema(schemaPath, ProductSchema)
  })

}
