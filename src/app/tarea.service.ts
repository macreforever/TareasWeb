import { HttpClient } from '@angular/common/http';
import { inject, Injectable, isDevMode } from '@angular/core';
import { Observable } from 'rxjs';
import { Tarea } from './tareas';

/**
 * Local: llama directo a Beanstalk (HTTP).
 * Amplify: llama a /api (mismo origen HTTPS) y Amplify hace proxy
 * a la Lambda Function URL (HTTPS). Así no hay CORS ni mixed content.
 */
@Injectable({ providedIn: 'root' })
export class TareaService {
  private readonly http = inject(HttpClient);

  private readonly base = isDevMode()
    ? 'http://tareasapi-env.eba-m3zxhbnx.us-east-2.elasticbeanstalk.com/api/tareas'
    : '/api/tareas';

  listar(): Observable<Tarea[]> {
    return this.http.get<Tarea[]>(this.base);
  }

  crear(titulo: string): Observable<Tarea> {
    return this.http.post<Tarea>(this.base, { titulo });
  }
}
