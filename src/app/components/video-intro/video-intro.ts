import { Component, ElementRef, ViewChild, AfterViewInit, Output, EventEmitter, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-video-intro',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './video-intro.html',
  styleUrl: './video-intro.css'
})
export class VideoIntro implements AfterViewInit {
  @ViewChild('startScreen') startScreen!: ElementRef<HTMLDivElement>;
  @ViewChild('videoElement') videoElement!: ElementRef<HTMLVideoElement>;
  @ViewChild('overlayDark') overlayDark!: ElementRef<HTMLDivElement>;

  @Output() videoPausado = new EventEmitter<void>();

  menuMostrado = false;
  segundoDePausa = 27.0;

  // Botón "Saltar intro"
  skipDisponible = true;
  skipVisible = false;
  private skipTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewInit() {
    // Solo manipulamos el video en el navegador, no en SSR
    if (!isPlatformBrowser(this.platformId)) return;

    const video = this.videoElement.nativeElement;

    // Manejamos timeupdate para pausar en el segundo indicado
    video.addEventListener('timeupdate', () => {
      if (video.currentTime >= this.segundoDePausa && !this.menuMostrado) {
        video.pause();
        this.menuMostrado = true;
        this.overlayDark.nativeElement.style.opacity = '1';
        this.skipDisponible = false;
        this.skipVisible = false;
        this.videoPausado.emit();
      }
    });

    // Aseguramos que el video esté pausado al inicio y en tiempo 0
    video.pause();
    video.currentTime = 0;
  }

  iniciarVideo() {
    if (!isPlatformBrowser(this.platformId)) return;

    const video = this.videoElement.nativeElement;

    // Ocultamos la pantalla de inicio
    this.startScreen.nativeElement.style.opacity = '0';
    setTimeout(() => { this.startScreen.nativeElement.style.display = 'none'; }, 500);

    // Reproducimos el video manejando la Promise para evitar errores silenciosos
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          // Video reproduciéndose correctamente
        })
        .catch((err) => {
          console.warn('El autoplay del video fue bloqueado, reintentando...', err);
          // Reintento forzado tras una pequeña pausa
          setTimeout(() => {
            video.play().catch((e) => console.error('No se pudo reproducir el video:', e));
          }, 100);
        });
    }

    this.mostrarSkipTemporal();
  }

  mostrarSkipTemporal() {
    if (!this.skipDisponible) return;
    this.skipVisible = true;
    if (this.skipTimer) clearTimeout(this.skipTimer);
    this.skipTimer = setTimeout(() => {
      this.skipVisible = false;
    }, 3000);
  }

  saltarIntro() {
    if (!isPlatformBrowser(this.platformId)) return;
    if (!this.skipDisponible || this.menuMostrado) return;
    const video = this.videoElement.nativeElement;
    // Saltamos directo al momento "de pausa" y mostramos el menú
    video.currentTime = this.segundoDePausa;
    video.pause();
    this.menuMostrado = true;
    this.overlayDark.nativeElement.style.opacity = '1';
    this.skipDisponible = false;
    this.skipVisible = false;
    this.videoPausado.emit();
  }
}