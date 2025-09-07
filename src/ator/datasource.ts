import { PrismaClient } from "@prisma/client";
import { type CreateAtorData, type UpdateAtorData } from "./type.js";

const prisma = new PrismaClient();

export class AtorDatasource {

  async findAll() {
    return await prisma.ator.findMany();
  }

  async findById(id: number) {
    return await prisma.ator.findUnique({
      where: { id }
    });
  }

  async create(data: CreateAtorData) {
    return await prisma.ator.create({
      data
    });
  }

  async update(id: number, data: UpdateAtorData) {
    return await prisma.ator.update({
      where: { id },
      data
    });
  }

  async delete(id: number) {
    return await prisma.ator.delete({
      where: { id }
    });
  }
}