import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BF3_CHARACTERS, type Bf3Character } from '../../models/characters';

@Component({
  selector: 'app-character-gallery',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './character-gallery.html',
  styleUrl: './character-gallery.css'
})
export class CharacterGallery {
  personajes: Bf3Character[] = BF3_CHARACTERS;
  filtroModo: Bf3Character['modo'] | 'Todos' = 'Todos';
  filtroBando: string = 'Todos';

  get modos() {
    return ['Todos', 'Campaña', 'Multijugador'] as const;
  }

  get bandosUnicos() {
    const bandos = Array.from(new Set(this.personajesFiltradosPorModo.map((p) => p.bando)));
    return ['Todos', ...bandos];
  }

  get personajesFiltradosPorModo() {
    if (this.filtroModo === 'Todos') return this.personajes;
    return this.personajes.filter((p) => p.modo === this.filtroModo);
  }

  get personajesFiltrados() {
    let resultado = this.personajesFiltradosPorModo;
    if (this.filtroBando !== 'Todos') {
      resultado = resultado.filter((p) => p.bando === this.filtroBando);
    }
    return resultado;
  }

  onModoChange() {
    this.filtroBando = 'Todos';
  }
}