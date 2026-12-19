import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Progreso } from '../../services/progreso';

@Component({
  selector: 'app-utilizacion',
  imports: [RouterLink],
  templateUrl: './utilizacion.html',
  styleUrl: './utilizacion.css',
})
export class Utilizacion {
  constructor() {
    inject(Progreso).marcarVisitada('utilizacion');
  }
}
