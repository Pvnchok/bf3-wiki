import { Component } from '@angular/core';
import { VideoIntro } from '../../components/video-intro/video-intro';
import { Menu } from '../../components/menu/menu';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [VideoIntro, Menu],
  template: `
    <main>
      <app-video-intro (videoPausado)="elMenuDebeVerse = true"></app-video-intro>
      <app-menu [mostrarMenu]="elMenuDebeVerse"></app-menu>
    </main>
  `,
  styleUrl: './home-page.css'
})
export class HomePage {
  elMenuDebeVerse = false;
}