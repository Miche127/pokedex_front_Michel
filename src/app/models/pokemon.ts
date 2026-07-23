import { Entrenador } from "./entrenador";

export interface Pokemon{

id?:number;

nombre:string;

tipo:string;

nivel:number;

fechaCaptura:Date;

entrenador:Entrenador;

imagen?:string;

hp:number;

}