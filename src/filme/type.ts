export interface NovoFilmeInput {
  titulo: string;
  anoDeLancamento: number;
}

export interface AtualizaFilmeInput {
  titulo?: string;
  anoDeLancamento?: number;
}

export interface CriarFilmeArgs {
  titulo: string;
  anoDeLancamento: number;
}

export interface AtualizarFilmeArgs {
  id: string;
  titulo?: string;
  anoDeLancamento?: number;
}

export interface GetFilmeArgs {
  id: string;
}

export interface DeleteFilmeArgs {
  id: string;
}