/** Âncora do cartão de um projeto: "pt/projetos/stream-lan" vira "projeto-stream-lan". */
export const ancora = (id: string) => `projeto-${id.split("/").pop()}`;
