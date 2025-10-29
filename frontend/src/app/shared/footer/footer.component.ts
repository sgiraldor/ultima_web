import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css'],
})
export class FooterComponent {
  year = new Date().getFullYear();
  subscribed = false;

  subscribe(event: Event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const emailInput = form.elements.namedItem('email') as HTMLInputElement | null;
    const email = emailInput?.value?.trim() || '';

    if (!email) return;

    // Aquí podrías llamar a tu backend/Supabase.
    console.log('[Newsletter] email recibido:', email);

    this.subscribed = true;
    if (emailInput) emailInput.value = '';
    setTimeout(() => (this.subscribed = false), 4000); // ocultar mensaje después
  }
}
