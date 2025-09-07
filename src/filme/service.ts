import { FilmeDatasource } from "./datasource.js";
import { type NovoFilmeInput, type AtualizaFilmeInput } from "./type.js";

export class FilmeService {
  private repo: FilmeDatasource;

  constructor() {
    this.repo = new FilmeDatasource();
  }

  async listar() {
    try {
      return await this.repo.findAll();
    } catch (err) {
      throw new Error(`Falha ao listar filmes: ${err}`);
    }
  }

  async buscarPorId(id: number) {
    try {
      const filme = await this.repo.findOne(id);
      if (!filme) {
        throw new Error(`Nenhum filme encontrado com ID ${id}`);
      }
      return filme;
    } catch (err) {
      throw new Error(`Falha ao buscar filme: ${err}`);
    }
  }

  async cadastrar(dados: NovoFilmeInput) {
    try {
      if (!dados.titulo || dados.titulo.trim() === "") {
        throw new Error("O título do filme é obrigatório");
      }

      if (!dados.anoDeLancamento || dados.anoDeLancamento <= 0) {
        throw new Error("Ano de lançamento inválido");
      }

      return await this.repo.create(dados);
    } catch (err) {
      throw new Error(`Falha ao cadastrar filme: ${err}`);
    }
  }

  async atualizar(id: number, dados: AtualizaFilmeInput) {
    try {
      await this.buscarPorId(id);

      if (dados.titulo !== undefined && dados.titulo.trim() === "") {
        throw new Error("Título não pode ser vazio");
      }

      if (dados.anoDeLancamento !== undefined && dados.anoDeLancamento <= 0) {
        throw new Error("Ano de lançamento inválido");
      }

      return await this.repo.update(id, dados);
    } catch (err) {
      throw new Error(`Falha ao atualizar filme: ${err}`);
    }
  }

  async remover(id: number) {
    try {
      await this.buscarPorId(id);
      return await this.repo.delete(id);
    } catch (err) {
      throw new Error(`Falha ao remover filme: ${err}`);
    }
  }

  async vincularAtores(filmeId: number, atorIds: number[]) {
    try {
      await this.buscarPorId(filmeId);
      return await this.repo.addAtores(filmeId, atorIds);
    } catch (err) {
      throw new Error(`Falha ao vincular atores: ${err}`);
    }
  }

  async desvincularAtor(filmeId: number, atorId: number) {
    try {
      await this.buscarPorId(filmeId);

      if (!atorId || atorId <= 0) {
        throw new Error("ID do ator inválido");
      }

      return await this.repo.removeAtor(filmeId, atorId);
    } catch (err) {
      throw new Error(`Falha ao desvincular ator: ${err}`);
    }
  }

  async vincularGeneros(filmeId: number, generoIds: number[]) {
    try {
      await this.buscarPorId(filmeId);

      if (!generoIds || generoIds.length === 0) {
        throw new Error("É necessário informar pelo menos um gênero");
      }

      for (const generoId of generoIds) {
        if (!generoId || generoId <= 0) {
          throw new Error("IDs de gênero inválidos");
        }
      }

      return await this.repo.addGeneros(filmeId, generoIds);
    } catch (err) {
      throw new Error(`Falha ao vincular gêneros: ${err}`);
    }
  }
}
