import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Limpar tabelas
  await prisma.filme.deleteMany({})
  await prisma.genero.deleteMany({})
  await prisma.ator.deleteMany({})

  // Criar gêneros
  const [comedia, suspense, fantasia, terror] = await Promise.all([
    prisma.genero.create({ data: { nome: "Comédia" } }),
    prisma.genero.create({ data: { nome: "Suspense" } }),
    prisma.genero.create({ data: { nome: "Fantasia" } }),
    prisma.genero.create({ data: { nome: "Terror" } }),
  ])

  // Criar atores
  const [robin, emma, leo] = await Promise.all([
    prisma.ator.create({ data: { nome: "Robin Williams", dataDeNascimento: 1951, nacionalidade: "Americana" } }),
    prisma.ator.create({ data: { nome: "Emma Watson", dataDeNascimento: 1990, nacionalidade: "Britânica" } }),
    prisma.ator.create({ data: { nome: "Leonardo DiCaprio", dataDeNascimento: 1974, nacionalidade: "Americana" } }),
  ])

  // Criar filmes
  const filme1 = await prisma.filme.create({
    data: {
      titulo: "Harry Potter e a Pedra Filosofal",
      anoDeLancamento: 2001,
      generos: { connect: [{ id: fantasia.id }] },
      atores: { connect: [{ id: emma.id }] },
    }
  })

  const filme2 = await prisma.filme.create({
    data: {
      titulo: "A Origem",
      anoDeLancamento: 2010,
      generos: { connect: [{ id: suspense.id }] },
      atores: { connect: [{ id: leo.id }] },
    }
  })

  const filme3 = await prisma.filme.create({
    data: {
      titulo: "Jumanji",
      anoDeLancamento: 1995,
      generos: { connect: [{ id: comedia.id }, { id: fantasia.id }] },
      atores: { connect: [{ id: robin.id }] },
    }
  })

  console.log("Seed finalizado!")
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
