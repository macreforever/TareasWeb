import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Tarea } from "./tareas";

@Injectable({providedIn:'root'})
export class TareaService{
    private readonly http = inject(HttpClient);
    private readonly base = 'http://tareasapi-env.eba-m3zxhbnx.us-east-2.elasticbeanstalk.com/api/tareas'
    listar():Observable<Tarea[]>{
        return this.http.get<Tarea[]>(this.base);
    }
    crear(titulo:string):Observable<Tarea>{
        return this.http.post<Tarea>(this.base, {titulo});
    }
}