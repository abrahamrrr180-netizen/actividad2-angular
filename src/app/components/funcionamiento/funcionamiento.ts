import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Progreso } from '../../services/progreso';

@Component({
  selector: 'app-funcionamiento',
  imports: [RouterLink],
  templateUrl: './funcionamiento.html',
  styleUrl: './funcionamiento.css',
})
export class Funcionamiento {
  constructor() {
    inject(Progreso).marcarVisitada('funcionamiento');
  }
}
