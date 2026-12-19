import { Routes } from '@angular/router';
import { Inicio } from './components/inicio/inicio';
import { Justificacion } from './components/justificacion/justificacion';
import { Instalacion } from './components/instalacion/instalacion';
import { PrimerosPasos } from './components/primeros-pasos/primeros-pasos';
import { Utilizacion } from './components/utilizacion/utilizacion';
import { Funcionamiento } from './components/funcionamiento/funcionamiento';
import { Conclusiones } from './components/conclusiones/conclusiones';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Tutorial de Angular · Inicio' },
  { path: 'justificacion', component: Justificacion, title: 'Tutorial de Angular · Justificación' },
  { path: 'instalacion', component: Instalacion, title: 'Tutorial de Angular · Instalación' },
  { path: 'primeros-pasos', component: PrimerosPasos, title: 'Tutorial de Angular · Primeros pasos' },
  { path: 'utilizacion', component: Utilizacion, title: 'Tutorial de Angular · Utilización' },
  { path: 'funcionamiento', component: Funcionamiento, title: 'Tutorial de Angular · Funcionamiento' },
  { path: 'conclusiones', component: Conclusiones, title: 'Tutorial de Angular · Conclusiones' },
  { path: '**', redirectTo: '' },
];
