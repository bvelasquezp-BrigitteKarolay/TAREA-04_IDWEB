// main.js

import { usuarios } from "./datos.js";
import { filtrarActivos, filtrarMayores, ordenarPorEdad } from "./filtros.js";

console.log("USUARIOS ORIGINALES:", usuarios);
console.log("USUARIOS ACTIVOS:", filtrarActivos(usuarios));
console.log("MAYORES DE 25:", filtrarMayores(usuarios, 25));
console.log("ORDENADOS POR EDAD:", ordenarPorEdad(usuarios));
