import { FilmeService } from "./service.js";
import { type GetFilmeArgs, type CriarFilmeArgs, type AtualizarFilmeArgs, type DeleteFilmeArgs } from "./type.js";

const filmeService = new FilmeService();

export const filmeResolvers = {
  Query: {
    filmes: async () => {
      try {
        return await filmeService.listar();
      } catch (err) {
        throw new Error(`Erro ao buscar filmes: ${err}`);
      }
    },

    filme: async (_: any, { id }: GetFilmeArgs) => {
      try {
        return await filmeService.buscarPorId(Number(id));
      } catch (err) {
        throw new Error(`Erro ao buscar filme: ${err}`);
      }
    }
  },

  Mutation: {
    criarFilme: async (_: any, { titulo, anoDeLancamento }: CriarFilmeArgs) => {
      try {
        return await filmeService.cadastrar({ titulo, anoDeLancamento });
      } catch (err) {
        throw new Error(`Erro ao criar filme: ${err}`);
      }
    },

    atualizarFilme: async (_: any, { id, ...dados }: AtualizarFilmeArgs) => {
      try {
        const payload = {
          ...(dados.titulo !== undefined && { titulo: dados.titulo }),
          ...(dados.anoDeLancamento !== undefined && { anoDeLancamento: dados.anoDeLancamento })
        };
        return await filmeService.atualizar(Number(id), payload);
      } catch (err) {
        throw new Error(`Erro ao atualizar filme: ${err}`);
      }
    },

    removerFilme: async (_: any, { id }: DeleteFilmeArgs) => {
      try {
        await filmeService.remover(Number(id));
        return true;
      } catch (err) {
        throw new Error(`Erro ao remover filme: ${err}`);
      }
    },

    adicionarAtoresEmFilme: async (_: any, { filmeId, atorIds }: { filmeId: string; atorIds: string[] }) => {
      try {
        return await filmeService.vincularAtores(
          Number(filmeId),
          atorIds.map(Number)
        );
      } catch (err) {
        throw new Error(`Erro ao adicionar atores ao filme: ${err}`);
      }
    },

    removerAtorEmFilme: async (_: any, { filmeId, atorId }: { filmeId: string; atorId: string }) => {
      try {
        return await filmeService.desvincularAtor(Number(filmeId), Number(atorId));
      } catch (err) {
        throw new Error(`Erro ao remover ator do filme: ${err}`);
      }
    },

    adicionarGenerosEmFilme: async (_: any, { filmeId, generoIds }: { filmeId: string; generoIds: string[] }) => {
      try {
        return await filmeService.vincularGeneros(
          Number(filmeId),
          generoIds.map(Number)
        );
      } catch (err) {
        throw new Error(`Erro ao adicionar gêneros ao filme: ${err}`);
      }
    }
  }
};
