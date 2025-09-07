export interface CreateGeneroData {
  nome: string;
}

export interface AtualizaGeneroInput {
  nome?: string;
}

export interface CreateGeneroArgs {
  nome: string;
}

export interface GetGeneroArgs {
  id: string;
}

export interface AtualizarGeneroArgs {
  id: string;
  nome?: string;
}

export interface DeleteGeneroArgs {
  id: string;
}