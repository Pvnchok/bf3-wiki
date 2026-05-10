import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BF3_MAPS, type Bf3Map } from '../../models/maps';

@Component({
  selector: 'app-map-gallery',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './map-gallery.html',
  styleUrl: './map-gallery.css',
})
export class MapGallery {
  mapas: Bf3Map[] = BF3_MAPS;
  filtroDlc: Bf3Map['dlc'] | 'Todos' = 'Todos';

  get mapasFiltrados() {
    if (this.filtroDlc === 'Todos') return this.mapas;
    return this.mapas.filter((m) => m.dlc === this.filtroDlc);
  }

  get dlcs() {
    const valores = Array.from(new Set(this.mapas.map((m) => m.dlc)));
    return ['Todos', ...valores] as const;
  }
}
