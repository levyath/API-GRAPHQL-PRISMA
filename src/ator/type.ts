export interface CreateAtorData {
  nome: string;
  dataDeNascimento: number;
  nacionalidade: string;
}

export interface UpdateAtorData {
  nome?: string;
  dataDeNascimento?: number;
  nacionalidade?: string;
}

export interface CreateAtorArgs {
  nome: string;
  dataDeNascimento: number;
  nacionalidade: string;
}

export interface UpdateAtorArgs {
  id: string;
  nome?: string;
  dataDeNascimento?: number;
  nacionalidade?: string;
}

export interface GetAtorArgs {
  id: string;
}

export interface DeleteAtorArgs {
  id: string;
}