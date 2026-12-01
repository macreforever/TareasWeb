import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TareaService } from './tarea.service';
import { Tarea } from './tareas';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('TareasWeb');
  private readonly tareasApi = inject(TareaService);
  readonly tareas = signal<Tarea[]>([]);
  readonly error = signal('');

  readonly form = new FormGroup({
    titulo: new FormControl('',{nonNullable: true, validators:[Validators.required]})
  });
  
  ngOnInit(){
    this.cargar();
  }

  cargar(){
    this.tareasApi.listar().subscribe({
      next: (lista) => {
        this.error.set('');
        this.tareas.set(lista);
      },
      error: (err: HttpErrorResponse) => {
        const detalle = err.status
          ? `HTTP ${err.status}`
          : (err.message || 'red bloqueada / mixed content');
        this.error.set(`No se pudo cargar la lista (${detalle})`);
      },
    });
  }

  crear(){
    this.error.set('');
    if(this.form.invalid){
      this.form.markAllAsTouched();
      this.error.set('El titulo es obligatorio');
      return;
    }
    this.tareasApi.crear(this.form.controls.titulo.value).subscribe({
      next:()=>{
        this.form.reset();
        this.cargar();
      },
      error: (err:HttpErrorResponse)=>{
        const cuerpo = err.error as {mensaje?:string;
           mesaje?:string}||null;
           this.error.set(cuerpo?.mensaje?? cuerpo?.mesaje??'No se pudo cargar la tarea.')
      }
  });
  }
  
}
