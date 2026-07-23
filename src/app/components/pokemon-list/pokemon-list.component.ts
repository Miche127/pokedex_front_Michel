import { Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PokemonService } from '../../services/pokemon.service';
import { Pokemon } from '../../models/pokemon';

import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';

import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import { PokemonFormComponent } from '../pokemon-form/pokemon-form.component';

import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-pokemon-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSnackBarModule,
    MatDialogModule,
    MatProgressBarModule,
    MatChipsModule
  ],
  templateUrl: './pokemon-list.component.html',
  styleUrl: './pokemon-list.component.css'
})
export class PokemonListComponent implements OnInit, AfterViewInit {

  dataSource = new MatTableDataSource<Pokemon>();

  displayedColumns = [
    'imagen',
    'nombre',
    'tipo',
    'nivel',
    'hp',
    'entrenador',
    'acciones'
  ];

  displayedColumnsFiltros = [
    'filtro-imagen',
    'filtro-nombre',
    'filtro-tipo',
    'filtro-nivel',
    'filtro-hp',
    'filtro-entrenador',
    'filtro-acciones'
  ];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private pokemonService: PokemonService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
    this.dataSource.filterPredicate = (pokemon: Pokemon, filtro: string) => {
      const filtros = JSON.parse(filtro);
      return (
        pokemon.nombre.toLowerCase().includes(filtros.nombre) &&
        pokemon.tipo.toLowerCase().includes(filtros.tipo) &&
        pokemon.hp.toString().includes(filtros.hp) &&
        pokemon.nivel.toString().includes(filtros.nivel) &&
        (pokemon.entrenador?.nombre ?? '')
          .toLowerCase()
          .includes(filtros.entrenador)
      );

    };
    this.cargarPokemon();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  cargarPokemon() {
    this.pokemonService.listar().subscribe({
      next: data => {
        this.dataSource.data = data;
        this.dataSource.filter = JSON.stringify(this.filtros);
      },
      error: err => console.log(err)
    });
  }

  mostrarMensaje(mensaje: string, tipo: 'exito' | 'eliminar' = 'exito') {
    this.snackBar.open(mensaje, '✕', {
      duration: 3500,
      horizontalPosition: 'end',
      verticalPosition: 'bottom',
      panelClass: tipo === 'eliminar' ? ['snack-eliminar'] : ['snack-exito']
    });
  }

  abrirFormulario() {
    const dialogRef = this.dialog.open(PokemonFormComponent, {
      width: '700px',
      disableClose: true
    });
    dialogRef.afterClosed().subscribe(resp => {
      if (resp) {
        this.cargarPokemon();
        this.mostrarMensaje('Pokémon guardado exitosamente', 'exito');
      }
    });
  }

  eliminar(pokemon: Pokemon) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '420px',
      data: pokemon
    });
    dialogRef.afterClosed().subscribe(resp => {
      if (resp) {
        this.pokemonService.eliminar(pokemon.id!).subscribe(() => {
          this.cargarPokemon();
          this.mostrarMensaje(`Se eliminó el Pokémon: ${pokemon.nombre}`, 'eliminar');
        });
      }
    });
  }

  editar(pokemon: Pokemon) {
    const dialogRef = this.dialog.open(PokemonFormComponent, {
      width: '700px',
      disableClose: true,
      data: pokemon
    });

    dialogRef.afterClosed().subscribe(resp => {
      if (resp) {
        this.cargarPokemon();
        this.mostrarMensaje(`Se actualizó el Pokémon: ${pokemon.nombre}`, 'exito');
      }
    });
  }



  obtenerClaseTipo(tipo: string): string {

    switch (tipo.toLowerCase()) {

      case 'fuego':
        return 'tipo-fuego';

      case 'agua':
        return 'tipo-agua';

      case 'planta':
        return 'tipo-planta';

      case 'eléctrico':
      case 'electrico':
        return 'tipo-electrico';

      case 'hielo':
        return 'tipo-hielo';

      case 'roca':
        return 'tipo-roca';

      case 'tierra':
        return 'tipo-tierra';

      case 'veneno':
        return 'tipo-veneno';

      case 'psíquico':
      case 'psiquico':
        return 'tipo-psiquico';

      case 'fantasma':
        return 'tipo-fantasma';

      case 'dragón':
      case 'dragon':
        return 'tipo-dragon';

      case 'normal':
        return 'tipo-normal';

      case 'volador':
        return 'tipo-volador';

      case 'bicho':
        return 'tipo-bicho';

      case 'lucha':
        return 'tipo-lucha';

      default:
        return 'tipo-default';
    }

  }

  filtros: any = {
    nombre: '',
    tipo: '',
    entrenador: '',
    nivel: '',
    hp: ''
  };

  filtrarNombre(event: any) {
    this.filtros.nombre = event.target.value.trim().toLowerCase();
    this.aplicarFiltro();
  }

  filtrarTipo(event: any) {
    this.filtros.tipo = event.target.value.trim().toLowerCase();
    this.aplicarFiltro();
  }

  filtrarEntrenador(event: any) {
    this.filtros.entrenador = event.target.value.trim().toLowerCase();
    this.aplicarFiltro();
  }

  filtrarNivel(event: any) {
    this.filtros.nivel = event.target.value.trim();
    this.aplicarFiltro();
  }

  filtrarHp(event: any) {
    this.filtros.hp = event.target.value.trim();
    this.aplicarFiltro();
  }

  aplicarFiltro() {
    this.dataSource.filter = JSON.stringify(this.filtros);
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }
} 