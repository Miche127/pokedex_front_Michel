import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';
import { Pokemon } from '../models/pokemon';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class PokemonService {

  private url = 'http://localhost:8080/api/pokemon';

  constructor(private http: HttpClient) { }


  listar(): Observable<Pokemon[]> {
    return this.http.get<Pokemon[]>(this.url);
  }



  actualizarNivel(id: number, nivel: number) {

    return this.http.put(
      `${this.url}/${id}/nivel`,
      { nivel }
    );
  }


  eliminar(id: number) {

    return this.http.delete(
      `${this.url}/${id}`
    );

  }


  guardar(pokemon: any) {
    return this.http.post<Pokemon>(
      this.url,
      pokemon
    );
  }


  editar(id: number, pokemon: any) {
    return this.http.put<Pokemon>(
      `${this.url}/${id}`,
      pokemon
    );
  }
}
