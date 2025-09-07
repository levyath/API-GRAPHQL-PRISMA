import { PrismaClient } from "@prisma/client";
import { type NovoFilmeInput, type AtualizaFilmeInput } from "./type.js";

const prisma = new PrismaClient();

export class FilmeDatasource {
  async findAll() {
    return await prisma.filme.findMany({
      include: {
        atores: true,
        generos: true
      }
    });
  }

  async findOne(id: number) {
    return await prisma.filme.findUnique({
      where: { id },
      include: {
        atores: true,
        generos: true
      }
    });
  }

  async create(dados: NovoFilmeInput) {
    return await prisma.filme.create({
      data: dados
    });
  }

  async update(id: number, dados: AtualizaFilmeInput) {
    return await prisma.filme.update({
      where: { id },
      data: dados
    });
  }

  async delete(id: number) {
    return await prisma.filme.delete({
      where: { id }
    });
  }

  async addAtores(filmeId: number, atorIds: number[]) {
    return await prisma.filme.update({
      where: { id: filmeId },
      data: {
        atores: {
          connect: atorIds.map((id) => ({ id }))
        }
      },
      include: {
        atores: true,
        generos: true
      }
    });
  }

  async removeAtor(filmeId: number, atorId: number) {
    return await prisma.filme.update({
      where: { id: filmeId },
      data: {
        atores: {
          disconnect: { id: atorId }
        }
      },
      include: {
        atores: true,
        generos: true
      }
    });
  }

  async addGeneros(filmeId: number, generoIds: number[]) {
    return await prisma.filme.update({
      where: { id: filmeId },
      data: {
        generos: {
          connect: generoIds.map((id) => ({ id }))
        }
      },
      include: {
        atores: true,
        generos: true
      }
    });
  }
}
