import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Progreso } from '../../services/progreso';

@Component({
  selector: 'app-instalacion',
  imports: [RouterLink],
  templateUrl: './instalacion.html',
  styleUrl: './instalacion.css',
})
export class Instalacion {
  constructor() {
    inject(Progreso).marcarVisitada('instalacion');
  }
}
