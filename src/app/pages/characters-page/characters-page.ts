import { Component } from '@angular/core';
import { CharacterGallery } from '../../components/character-gallery/character-gallery';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-characters-page',
  standalone: true,
  imports: [CharacterGallery, RouterLink],
  template: `
    <div class="page-container">
      <nav class="page-nav">
        <a routerLink="/" class="back-btn">← Volver al menú</a>
      </nav>
      <h1 class="page-title">Personajes de Battlefield 3</h1>
      <app-character-gallery></app-character-gallery>
    </div>
  `,
  styleUrl: './characters-page.css'
})
export class CharactersPage {}