// filtros.js

export function filtrarActivos(lista) {
  return lista.filter(u => u.activo === true);
}

export function filtrarMayores(lista, limiteEdad) {
  return lista.filter(u => u.edad > limiteEdad);
}

export function ordenarPorEdad(lista) {
  return [...lista].sort((a, b) => a.edad - b.edad);
}
