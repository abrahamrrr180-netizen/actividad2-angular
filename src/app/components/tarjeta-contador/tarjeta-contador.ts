import { Component, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-tarjeta-contador',
  imports: [],
  templateUrl: './tarjeta-contador.html',
  styleUrl: './tarjeta-contador.css',
})
export class TarjetaContador {
  // @Input moderno: input() en vez del decorador @Input() clásico.
  etiqueta = input('Contador');
  paso = input(1);

  // @Output moderno: output() en vez de @Output() + EventEmitter.
  cambio = output<number>();

  protected valor = signal(0);

  sumar(): void {
    this.valor.update((v) => v + this.paso());
    this.cambio.emit(this.valor());
  }

  restar(): void {
    this.valor.update((v) => v - this.paso());
    this.cambio.emit(this.valor());
  }
}
