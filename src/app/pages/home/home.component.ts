import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';

import { ProductService } from '../../core/services/product.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';

@Component({
  selector: 'app-home',
  imports: [ProductCardComponent, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  private readonly productService = inject(ProductService);

  readonly products = toSignal(
    this.productService.getProducts().pipe(
      catchError(() => {
        return of([]);
      })
    ),
    { initialValue: [] }
  );

  readonly featuredProducts = computed(() => this.products().slice(0, 3));
}
