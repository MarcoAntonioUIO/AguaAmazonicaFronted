
import { prisma } from "../src/lib/prisma";

async function main() {
  const result = await prisma.$queryRaw<
    Array<{
      database: string;
      usuario: string;
      version: string;
    }>
  >`
    SELECT
      current_database() AS database,
      current_user AS usuario,
      version() AS version
  `;

  console.log("===== CONEXIÓN PRISMA EXITOSA =====");
  console.log(result[0]);

  const tables = await prisma.$queryRaw<
    Array<{ table_name: string }>
  >`
    SELECT table_name
    FROM information_schema.tables
    WHERE table_schema = 'public'
      AND table_type = 'BASE TABLE'
    ORDER BY table_name
  `;

  console.log("===== TABLAS ENCONTRADAS =====");
  console.log("Total:", tables.length);
  console.log(tables.map((table) => table.table_name));
}

main()
  .catch((error) => {
    console.error("ERROR DE CONEXIÓN:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
