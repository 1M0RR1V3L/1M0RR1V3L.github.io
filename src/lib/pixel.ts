/** Junta pixels vizinhos da mesma linha em um path de SVG. */
export function bitmap(rows: string[], x0 = 0, y0 = 0): string {
  return rows
    .flatMap((row, y) =>
      [...row.matchAll(/#+/g)].map((run) => `M${x0 + run.index} ${y0 + y}h${run[0].length}v1h-${run[0].length}z`),
    )
    .join("");
}

/** Silhueta em degraus: a altura de cada coluna, medida a partir da base. */
export function silhouette(width: number, base: number, height: (x: number) => number): string {
  let path = `M0 ${base}`;
  let last: number | undefined;
  for (let x = 0; x < width; x++) {
    const y = base - Math.max(0, Math.round(height(x)));
    if (y !== last) path += `H${x}V${y}`;
    last = y;
  }
  return `${path}H${width}V${base}z`;
}

/** Sorteio com semente fixa, para a arte sair igual em todo build. */
export function random(seed: number): () => number {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
}
