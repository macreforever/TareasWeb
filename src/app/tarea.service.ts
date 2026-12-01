import { HttpClient } from '@angular/common/http';
import { inject, Injectable, isDevMode } from '@angular/core';
import { Observable } from 'rxjs';
import { Tarea } from './tareas';

const LAMBDA_API_BASE =
  'https://4sho7m6mxfwh53nwzbndzd2zae0dhjbn.lambda-url.us-east-2.on.aws';

@Injectable({ providedIn: 'root' })
export class TareaService {
  private readonly http = inject(HttpClient);

  private readonly base = isDevMode()
    ? 'http://tareasapi-env.eba-m3zxhbnx.us-east-2.elasticbeanstalk.com/api/tareas'
    : `${LAMBDA_API_BASE}/api/tareas`;

  listar(): Observable<Tarea[]> {
    return this.http.get<Tarea[]>(this.base);
  }

  crear(titulo: string): Observable<Tarea> {
    return this.http.post<Tarea>(this.base, { titulo });
  }
}
