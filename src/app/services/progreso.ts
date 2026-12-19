import { Service, signal } from '@angular/core';

export interface Seccion {
  id: string;
  titulo: string;
}

export const SECCIONES: Seccion[] = [
  { id: 'justificacion', titulo: 'Justificación' },
  { id: 'instalacion', titulo: 'Instalación' },
  { id: 'primeros-pasos', titulo: 'Primeros pasos' },
  { id: 'utilizacion', titulo: 'Utilización' },
  { id: 'funcionamiento', titulo: 'Funcionamiento' },
  { id: 'conclusiones', titulo: 'Conclusiones' },
];

const STORAGE_KEY = 'tutorial-angular-progreso';

/**
 * Servicio que guarda qué secciones del tutorial he visitado, usando
 * localStorage. Lo inyecto en el navbar y en cada página: es el ejemplo
 * de inyección de dependencias y signals del tutorial.
 */
@Service()
export class Progreso {
  private visitadas = signal<Set<string>>(this.cargar());

  readonly total = SECCIONES.length;

  marcarVisitada(id: string): void {
    if (this.estaVisitada(id)) return;
    const actuales = new Set(this.visitadas());
    actuales.add(id);
    this.visitadas.set(actuales);
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...actuales]));
  }

  estaVisitada(id: string): boolean {
    return this.visitadas().has(id);
  }

  contador(): number {
    return this.visitadas().size;
  }

  reiniciar(): void {
    this.visitadas.set(new Set());
    localStorage.removeItem(STORAGE_KEY);
  }

  private cargar(): Set<string> {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch {
      return new Set();
    }
  }
}
