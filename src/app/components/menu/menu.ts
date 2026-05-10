// Agregamos Input a la importación
import { Component, Input } from '@angular/core'; 
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

type SeccionMenu = {
  id: string;
  label: string;
  titulo: string;
  parrafos: string[];
  lista?: string[];
};

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class Menu {
  // Esta variable recibirá la orden desde afuera (empieza oculta)
  @Input() mostrarMenu: boolean = false; 

  secciones: SeccionMenu[] = [
    {
      id: 'juego',
      label: 'Información del juego',
      titulo: 'Battlefield 3 (2011)',
      parrafos: [
        'Battlefield 3 es un shooter en primera persona centrado en batallas a gran escala con combate combinado (infantería, vehículos terrestres y aeronaves).',
        'Destaca por su enfoque en el juego en equipo, clases, gadgets y mapas amplios con rutas y objetivos múltiples.'
      ],
      lista: [
        'Género: FPS',
        'Modo campaña + multijugador',
        'Plataformas (original): PC, PS3, Xbox 360'
      ]
    },
    {
      id: 'desarrollo',
      label: 'Desarrolladora',
      titulo: 'DICE (Digital Illusions CE)',
      parrafos: [
        'DICE es el estudio sueco creador de la franquicia Battlefield, con sede en Estocolmo.',
        'En Battlefield 3 impulsaron el motor Frostbite para ofrecer destrucción, audio y escala de batalla de nueva generación.'
      ]
    },
    {
      id: 'premios',
      label: 'Premios',
      titulo: 'Reconocimientos y nominaciones',
      parrafos: [
        'Battlefield 3 fue especialmente reconocido por su apartado de audio (sonido, mezcla y diseño).',
        'Algunos de sus premios y menciones más destacadas:'
      ],
      lista: [
        'BAFTA Games Awards (2012): Best Online Multiplayer (Ganador)',
        'BAFTA Games Awards (2012): Audio Achievement (Ganador)',
        'BAFTA Games Awards (2012): premio del público (votación pública)',
        'D.I.C.E. / Interactive Achievement Awards (2012): Outstanding Achievement in Sound Design (Ganador)',
        'Develop Awards (2012): Audio Accomplishment (Ganador)',
        'G.A.N.G. Awards (2012): Audio of the Year (Ganador)',
        'G.A.N.G. Awards (2012): Sound Design of the Year (Ganador)',
        'G.A.N.G. Awards (2012): Best Audio Mix (Ganador)'
      ]
    },
    {
      id: 'publisher',
      label: 'Publisher',
      titulo: 'Electronic Arts (EA)',
      parrafos: [
        'Electronic Arts publicó Battlefield 3 a nivel global.',
        'En esta wiki podemos documentar ediciones, DLCs, expansiones y cronología del soporte.'
      ]
    }
  ];

  seccionActiva: string = this.secciones[0].id;

  seleccionarMenu(seccion: string) {
    this.seccionActiva = seccion;
  }
}
