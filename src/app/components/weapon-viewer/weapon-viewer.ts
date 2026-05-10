import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BF3_WEAPONS, type Bf3Weapon } from '../../models/weapons';

@Component({
  selector: 'app-weapon-viewer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './weapon-viewer.html',
  styleUrl: './weapon-viewer.css',
})
export class WeaponViewer {
  armas: Bf3Weapon[] = BF3_WEAPONS;
  filtroClase: Bf3Weapon['clase'] | 'Todas' = 'Todas';
  filtroCategoria: Bf3Weapon['categoria'] | 'Todas' = 'Todas';
  armaActiva: Bf3Weapon | null = this.armas[0] ?? null;

  get clases() {
    const valores = Array.from(new Set(this.armas.map((a) => a.clase)));
    return ['Todas', ...valores] as const;
  }

  get categorias() {
    const valores = Array.from(new Set(this.armas.map((a) => a.categoria)));
    return ['Todas', ...valores] as const;
  }

  get armasFiltradas() {
    return this.armas.filter((a) => {
      if (this.filtroClase !== 'Todas' && a.clase !== this.filtroClase) return false;
      if (this.filtroCategoria !== 'Todas' && a.categoria !== this.filtroCategoria) return false;
      return true;
    });
  }

  seleccionar(arma: Bf3Weapon) {
    this.armaActiva = arma;
  }
}
