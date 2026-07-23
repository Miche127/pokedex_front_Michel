import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  AsyncValidatorFn,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';

import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef
} from '@angular/material/dialog';

import { PokemonService } from '../../services/pokemon.service';
import { Pokemon } from '../../models/pokemon';
import { MatSliderModule } from '@angular/material/slider';

import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import { catchError, map, Observable, of } from 'rxjs';

import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-pokemon-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatCardModule,
    MatDialogModule,
    MatSliderModule,
    MatDatepickerModule,
    MatSnackBarModule,
    ReactiveFormsModule,
    MatSnackBarModule,
    MatDatepickerModule,
  ],
  providers: [
    provideNativeDateAdapter()
  ],
  templateUrl: './pokemon-form.component.html',
  styleUrl: './pokemon-form.component.css'
})
export class PokemonFormComponent {

  tiposPokemon: string[] = [
    'Acero',
    'Agua',
    'Bicho',
    'Dragón',
    'Eléctrico',
    'Fantasma',
    'Fuego',
    'Hada',
    'Hielo',
    'Lucha',
    'Normal',
    'Planta',
    'Psíquico',
    'Roca',
    'Siniestro',
    'Tierra',
    'Veneno',
    'Volador'
  ];


  imagenPreview = '';

  form: FormGroup;

  fechaMaxima: Date = new Date(); 

  constructor(
    private fb: FormBuilder,
    private pokemonService: PokemonService,
    private dialogRef: MatDialogRef<PokemonFormComponent>,
    private snackBar: MatSnackBar,

    @Inject(MAT_DIALOG_DATA)
    public pokemon: Pokemon | null
  ) {

    this.form = this.fb.group({
      nombre: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(30),
          Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ\\s]+$') 
        ],
        [this.validarNombreUnico()] 
      ],
      tipo: ['', [Validators.required]],
      nivel: [
        1,
        [
          Validators.required,
          Validators.min(1),      
          Validators.max(100)     
        ]
      ],
      fechaCaptura: [''],
      hp: [
        100,
        [
          Validators.required,
          Validators.min(1),      
          Validators.max(100)     
        ]
      ],
      entrenadorId: ['', [Validators.required]],
      imagen: ['', [Validators.required]] 
    });

    // edicion

    if (this.pokemon) {
      this.form.patchValue({
        nombre: this.pokemon.nombre,
        tipo: this.pokemon.tipo,
        nivel: this.pokemon.nivel,
        fechaCaptura: this.pokemon.fechaCaptura,
        hp: this.pokemon.hp,
        entrenadorId: this.pokemon.entrenador.id,
        imagen: this.pokemon.imagen
      });
      this.imagenPreview = this.pokemon.imagen ?? '';
    }
  }


  //validaciones
  validarNombreUnico(): AsyncValidatorFn {
    return (control: AbstractControl): Observable<ValidationErrors | null> => {
      if (!control.value || control.value.trim() === '') {
        return of(null);
      }

      if (this.pokemon && this.pokemon.nombre.toLowerCase() === control.value.trim().toLowerCase()) {
        return of(null);
      }

      return this.pokemonService.listar().pipe(
        map((pokemones: Pokemon[]) => {
          const existe = pokemones.some(
            p => p.nombre.toLowerCase() === control.value.trim().toLowerCase()
          );
          return existe ? { nombreExiste: true } : null;
        }),
        catchError(() => of(null))
      );
    };
  }

  obtenerErrorNombre(): string {
    const campo = this.form.get('nombre');
    if (campo?.hasError('required')) return 'El nombre es obligatorio.';
    if (campo?.hasError('minlength')) return 'Debe tener al menos 3 caracteres.';
    if (campo?.hasError('maxlength')) return 'No puede superar los 30 caracteres.';
    if (campo?.hasError('pattern')) return 'Solo se permiten letras.';
    if (campo?.hasError('nombreExiste')) return '¡Este Pokémon ya existe!';
    return '';
  }

  obtenerErrorNivel(): string {
    const campo = this.form.get('nivel');
    if (campo?.hasError('required')) return 'El nivel es obligatorio.';
    if (campo?.hasError('min')) return 'El nivel mínimo permitido es 1.';
    if (campo?.hasError('max')) return 'El nivel máximo permitido es 100.';
    return '';
  }

  ngOnInit(): void {
    const fechaControl = this.form.get('fechaCaptura');

    fechaControl?.valueChanges.subscribe(() => {
      this.validarFechaManualmente();
    });
  }

  validarFechaManualmente(): void {
    const valor = this.form.get('fechaCaptura')?.value;

    if (!valor) return;

    const fechaSeleccionada = new Date(valor);
    const hoy = new Date();

    hoy.setHours(0, 0, 0, 0);

    if (fechaSeleccionada > hoy) {
      this.mostrarMensajeFechaFutura();

      this.form.get('fechaCaptura')?.setValue('');
    }
  }

  mostrarMensajeFechaFutura(): void {
    this.snackBar.dismiss(); 
    this.snackBar.open('No puedes seleccionar una fecha posterior a hoy', 'Cerrar', {
      duration: 4000,
      horizontalPosition: 'center',
      verticalPosition: 'bottom',
      panelClass: ['snack-error']
    });
  }

  guardar() {
    console.log("Pokemon recibido:", this.pokemon);
    console.log("Formulario:", this.form.value);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    // EDITAR
    if (this.pokemon) {
      this.pokemonService
        .editar(this.pokemon.id!, this.form.value)
        .subscribe({
          next: () => {
            this.dialogRef.close(true);
          },
          error: err => console.log(err)
        });
    }

    // NUEVO
    else {
      this.pokemonService
        .guardar(this.form.value)
        .subscribe({
          next: () => {
            this.dialogRef.close(true);
          },
          error: err => console.log(err)
        });
    }
  }

  cancelar() {
    this.dialogRef.close();
  }
  seleccionarImagen(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) {
      return;
    }
    const archivo = input.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      this.imagenPreview = reader.result as string;
      this.form.patchValue({
        imagen: this.imagenPreview
      });
    };
    reader.readAsDataURL(archivo);
  }

  quitarImagen(fileInput: HTMLInputElement): void {
    this.imagenPreview = '';
    this.form.patchValue({
      imagen: ''
    });
    fileInput.value = '';
  }

  limpiarFormulario(fileInput: HTMLInputElement): void {
    this.form.reset({
      nivel: 1,
      entrenadorId: 1
    });
    this.quitarImagen(fileInput);
  }

}