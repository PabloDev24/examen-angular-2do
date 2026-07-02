import { Component, computed, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

import { Product } from '../../../core/models/product.model';

@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent {
  readonly product = input.required<Product>();

  readonly fallbackImage =
    'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=900&q=80';

  readonly shortDescription = computed(() => {
    const description = this.product().description.trim();
    return description.length > 112 ? `${description.slice(0, 112)}...` : description;
  });

  handleImageError(event: Event): void {
    const image = event.target as HTMLImageElement;
    image.src = this.fallbackImage;
  }
}
