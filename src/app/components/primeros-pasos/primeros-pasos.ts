import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Progreso } from '../../services/progreso';
import { TarjetaContador } from '../tarjeta-contador/tarjeta-contador';

@Component({
  selector: 'app-primeros-pasos',
  imports: [RouterLink, TarjetaContador],
  templateUrl: './primeros-pasos.html',
  styleUrl: './primeros-pasos.css',
})
export class PrimerosPasos {
  protected ultimoValor = signal<number | null>(null);

  constructor() {
    inject(Progreso).marcarVisitada('primeros-pasos');
  }

  onCambio(valor: number): void {
    this.ultimoValor.set(valor);
  }
}
