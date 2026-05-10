import { Component } from '@angular/core';
import { WeaponViewer } from '../../components/weapon-viewer/weapon-viewer';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-weapons-page',
  standalone: true,
  imports: [WeaponViewer, RouterLink],
  template: `
    <div class="page-container">
      <nav class="page-nav">
        <a routerLink="/" class="back-btn">← Volver al menú</a>
      </nav>
      <h1 class="page-title">Armas de Battlefield 3</h1>
      <app-weapon-viewer></app-weapon-viewer>
    </div>
  `,
  styleUrl: './weapons-page.css'
})
export class WeaponsPage {}