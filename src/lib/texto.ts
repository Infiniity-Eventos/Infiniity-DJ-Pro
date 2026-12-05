// Texto para BUSCAR: sin tildes, sin mayusculas, sin signos raros.
//
// Por que existe: la gente escribe "musica ligera" y la cancion esta guardada
// como "De Musica Ligera" o "De Música Ligera" segun quien la bajo. Si el
// buscador compara tal cual, no la encuentra, cree que no esta y la vuelve a
// descargar -> duplicados en la biblioteca (pasado real, 2026-12-05: "De
// Musica Ligera" entro dos veces por esto).
//
// NFD separa la letra de su tilde (á -> a + ́ ) y el rango ̀-ͯ son
// esas marcas sueltas, que se quitan; con eso la ñ queda "n".
//
// Los signos se quitan ENTEROS, no se igualan: nadie escribe el apostrofo de
// "Pa' Que La Pases Bien" ni el "?" de "Porqué Me Tratas Así?", y con el signo
// dentro tampoco se encontraban. Los espacios se colapsan para que sobre o
// falte uno no importe.
export function paraBuscar(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[''‘’`´""“”¿?¡!.,;:()[\]{}_*|/\\–—-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Busca `aguja` dentro de `pajar` ignorando tildes, mayusculas y signos.
export function contieneTexto(pajar: string | null | undefined, aguja: string): boolean {
  if (!pajar) return false;
  return paraBuscar(pajar).includes(aguja);
}
