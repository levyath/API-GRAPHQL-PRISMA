import { PrismaClient } from "@prisma/client";
import { type CreateGeneroData, type AtualizaGeneroInput } from "./type.js";

const prisma = new PrismaClient();

export class GeneroDatasource {

  async findAll() {
    return await prisma.genero.findMany();
  }

  async findById(id: number) {
    return await prisma.genero.findUnique({
      where: { id }
    });
  }

  async create(data: CreateGeneroData) {
    return await prisma.genero.create({
      data
    });
  }

    async update(id: number, dados: AtualizaGeneroInput) {
      return await prisma.genero.update({
        where: { id },
        data: dados
      });
    }
  
    async delete(id: number) {
      return await prisma.genero.delete({
        where: { id }
      });
    }
}