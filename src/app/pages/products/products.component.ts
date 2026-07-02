import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';

import { CategoryService } from '../../core/services/category.service';
import { ProductService } from '../../core/services/product.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';

@Component({
  selector: 'app-products',
  imports: [ProductCardComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {
  private readonly productService = inject(ProductService);
  private readonly categoryService = inject(CategoryService);

  readonly searchTerm = signal('');
  readonly selectedCategoryId = signal<number | null>(null);

  readonly products = toSignal(
    this.productService.getProducts().pipe(
      catchError(() => {
        return of([]);
      })
    ),
    { initialValue: [] }
  );

  readonly categories = toSignal(
    this.categoryService.getCategories().pipe(
      catchError(() => {
        return of([]);
      })
    ),
    { initialValue: [] }
  );

  // Este computed se actualiza cada vez que cambia la búsqueda o la categoría seleccionada.
  readonly filteredProducts = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const categoryId = this.selectedCategoryId();

    return this.products().filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term) ||
        product.categoryName.toLowerCase().includes(term);
      const matchesCategory = categoryId === null || product.categoryId === categoryId;

      return matchesSearch && matchesCategory;
    });
  });

  updateSearchTerm(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
  }

  updateCategory(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.selectedCategoryId.set(select.value ? Number(select.value) : null);
  }

  clearFilters(): void {
    this.searchTerm.set('');
    this.selectedCategoryId.set(null);
  }
}
