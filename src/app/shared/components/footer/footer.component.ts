import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  private readonly today = signal(new Date());

  readonly year = computed(() => this.today().getFullYear());
}
