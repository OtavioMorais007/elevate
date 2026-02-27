import { PrismaClient, Difficulty } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Iniciando Seed...");

  // 1. Criar Categorias Iniciais
  const catLogica = await prisma.category.upsert({
    where: { name: "Lógica Básica" },
    update: {},
    create: { name: "Lógica Básica" },
  });

  const catArrays = await prisma.category.upsert({
    where: { name: "Estrutura de Dados: Arrays" },
    update: {},
    create: { name: "Estrutura de Dados: Arrays" },
  });

  // 2. Criar Desafios (Challenges)
  await prisma.challenge.createMany({
    data: [
      {
        title: "Soma de Dois Números",
        description:
          "Crie uma função `solve(a, b)` que retorne a soma de dois números.",
        difficulty: Difficulty.BEGINNER,
        categoryId: catLogica.id,
        testCases: [
          { input: [2, 3], expected: 5 },
          { input: [10, -5], expected: 5 },
          { input: [0, 0], expected: 0 },
        ],
      },
      {
        title: "Inverter Array",
        description:
          "Crie uma função `solve(arr)` que receba um array e o retorne invertido.",
        difficulty: Difficulty.BEGINNER,
        categoryId: catArrays.id,
        testCases: [
          { input: [[1, 2, 3]], expected: [3, 2, 1] },
          { input: [["a", "b"]], expected: ["b", "a"] },
        ],
      },
    ],
  });

  console.log("✅ Seed finalizado com sucesso!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
