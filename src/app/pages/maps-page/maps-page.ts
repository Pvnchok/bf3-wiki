import { Component } from '@angular/core';
import { MapGallery } from '../../components/map-gallery/map-gallery';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-maps-page',
  standalone: true,
  imports: [MapGallery, RouterLink],
  template: `
    <div class="page-container">
      <nav class="page-nav">
        <a routerLink="/" class="back-btn">← Volver al menú</a>
      </nav>
      <h1 class="page-title">Mapas de Battlefield 3</h1>
      <app-map-gallery></app-map-gallery>
    </div>
  `,
  styleUrl: './maps-page.css'
})
export class MapsPage {}