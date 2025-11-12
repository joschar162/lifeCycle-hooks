import {
  afterNextRender,
  afterRender,
  Component,
  effect,
  signal,
} from '@angular/core';
import { TitleComponent } from '../../components/title/title.component';

const log = (...messages: string[]) =>
  console.log(
    ` ${messages[0]} %c${messages.slice(1).join(', ')}`,
    'color: #FFD700; font-weight: bold;'
  );

@Component({
  selector: 'app-home-page',
  imports: [TitleComponent],
  templateUrl: './home-page.component.html',
})
export class HomePageComponent {
  traditionalProperty = 'Initial Value';
  signalProperty = signal('Initial Signal Value');
  constructor() {
    log('constructor');

    // setTimeout(() => {
    //   this.signalProperty.set('Initial Signal Value - changed in constructor');
    // }, 200);
  }

  changeTradicional() {
    this.traditionalProperty =
      'Changed Value ' + Math.floor(Math.random() * 100);
  }

  changeSignal() {
    this.signalProperty.set(
      'Changed Signal Value ' + Math.floor(Math.random() * 100)
    );
  }

  basicEffects = effect((onCleanup) => {
    log(
      'basicEffects',
      'Se ejecuta cada vez que se crea el componente y cuando alguna de sus dependencias reacciona.'
    );
    onCleanup(() => {
      log(
        'basicEffects - cleanup',
        'Se ejecuta antes de que el efecto se vuelva a ejecutar o cuando el componente se destruya.'
      );
    });
  });
  ngOnInit(): void {
    log(
      'ngOnInit',
      'Se ejecuta una vez después de que Angular haya inicializado todas las entradas del componente.'
    );
  }

  ngOnChanges(): void {
    log(
      'ngOnChanges',
      'Se ejecuta cuando una o más entradas vinculadas a datos cambian.'
    );
  }

  ngDoCheck(): void {
    log('ngDoCheck', 'Se ejecuta con cada verificación de cambios.');
  }

  ngAfterContentInit(): void {
    log(
      'ngAfterContentInit',
      'Se ejecuta una vez después de que Angular haya proyectado el contenido externo en la vista del componente.'
    );
  }

  ngAfterContentChecked(): void {
    log(
      'ngAfterContentChecked',
      'Se ejecuta después de que Angular haya verificado el contenido proyectado en la vista del componente.'
    );
  }

  ngAfterViewInit(): void {
    log(
      'ngAfterViewInit',
      'Se ejecuta una vez después de que Angular haya inicializado las vistas del componente y las vistas secundarias.'
    );
  }

  ngAfterViewChecked(): void {
    log(
      'ngAfterViewChecked',
      'Se ejecuta después de que Angular haya verificado las vistas del componente y las vistas secundarias.'
    );
  }

  ngOnDestroy(): void {
    log(
      'ngOnDestroy',
      'Se ejecuta justo antes de que Angular destruya el componente.'
    );
  }

  afterNextRenderEffect = afterNextRender(() => {
    log(
      'afterNextRender',
      'Se ejecuta después de que la vista del componente se haya renderizado completamente.'
    );
  });

  aafterRender = afterRender(() => {
    log(
      'afterRender',
      'Se ejecuta después de cada renderizado de la vista del componente.'
    );
  });
}
