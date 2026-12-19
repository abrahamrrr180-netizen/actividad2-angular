import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Progreso } from '../../services/progreso';

@Component({
  selector: 'app-conclusiones',
  imports: [RouterLink],
  templateUrl: './conclusiones.html',
  styleUrl: './conclusiones.css',
})
export class Conclusiones {
  constructor() {
    inject(Progreso).marcarVisitada('conclusiones');
  }
}
