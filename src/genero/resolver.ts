import { GeneroService } from "./service.js";
import { type CreateGeneroArgs, type GetGeneroArgs, type AtualizarGeneroArgs, type DeleteGeneroArgs } from "./type.js"


const generoService = new GeneroService();

export const generoResolvers = {
  Query: {
    generos: async () => {
      try {
        return await generoService.getAllGeneros();
      } catch (error) {
        throw new Error(`Erro ao buscar gêneros: ${error}`);
      }
    },

    genero: async (_: any, { id }: GetGeneroArgs) => {
      try {
        return await generoService.getGeneroById(parseInt(id));
      } catch (error) {
        throw new Error(`Erro ao buscar gênero: ${error}`);
      }
    }
  },

  Mutation: {
    criarGenero: async (_: any, { nome }: CreateGeneroArgs) => {
      try {
        return await generoService.createGenero({
          nome
        });
      } catch (error) {
        throw new Error(`Erro ao criar gênero: ${error}`);
      }
    },

    atualizarGenero: async (_: any, { id, ...dados }: AtualizarGeneroArgs) => {
          try {
            const payload = {
              ...(dados.nome !== undefined && { nome: dados.nome }),
            };
            return await generoService.atualizar(Number(id), payload);
          } catch (err) {
            throw new Error(`Erro ao atualizar gênero: ${err}`);
          }
        },
    
    removerGenero: async (_: any, { id }: DeleteGeneroArgs) => {
        try {
        await generoService.remover(Number(id));
        return true;
        } catch (err) {
        throw new Error(`Erro ao remover gênero: ${err}`);
        }
    },
  }
}