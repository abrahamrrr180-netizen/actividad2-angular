import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Progreso } from '../../services/progreso';

@Component({
  selector: 'app-justificacion',
  imports: [RouterLink],
  templateUrl: './justificacion.html',
  styleUrl: './justificacion.css',
})
export class Justificacion {
  constructor() {
    inject(Progreso).marcarVisitada('justificacion');
  }
}
