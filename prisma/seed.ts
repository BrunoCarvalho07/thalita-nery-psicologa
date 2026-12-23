import { PrismaClient, Role } from "@prisma/client";
import { randomBytes, scryptSync } from "node:crypto";

const prisma = new PrismaClient();

function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

async function main() {
  const email = process.env.ADMIN_EMAIL || "psicologathalitanery@gmail.com";
  const password = process.env.ADMIN_PASSWORD || "Thalita@2026";
  const crp = process.env.NEXT_PUBLIC_THERAPIST_CRP || "CRP 06/000000";

  await prisma.user.upsert({
    where: { email },
    update: { crp },
    create: {
      name: "Thalita Nery",
      email,
      passwordHash: hashPassword(password),
      role: Role.ADMIN,
      crp,
    },
  });

  // Grade semanal padrão (Seg–Sex, manhã e tarde, America/Sao_Paulo)
  const rules = [
    { dayOfWeek: 1, startTime: "09:00", endTime: "12:00" },
    { dayOfWeek: 1, startTime: "14:00", endTime: "19:00" },
    { dayOfWeek: 2, startTime: "09:00", endTime: "12:00" },
    { dayOfWeek: 2, startTime: "14:00", endTime: "19:00" },
    { dayOfWeek: 3, startTime: "09:00", endTime: "12:00" },
    { dayOfWeek: 3, startTime: "14:00", endTime: "19:00" },
    { dayOfWeek: 4, startTime: "09:00", endTime: "12:00" },
    { dayOfWeek: 4, startTime: "14:00", endTime: "19:00" },
    { dayOfWeek: 5, startTime: "09:00", endTime: "12:00" },
    { dayOfWeek: 5, startTime: "14:00", endTime: "17:00" },
  ];

  for (const r of rules) {
    await prisma.availabilityRule.upsert({
      where: {
        dayOfWeek_startTime_endTime: {
          dayOfWeek: r.dayOfWeek,
          startTime: r.startTime,
          endTime: r.endTime,
        },
      },
      update: { active: true },
      create: {
        ...r,
        slotMinutes: 50,
        bufferMinutes: 10,
        active: true,
      },
    });
  }

  console.log("Seed concluído com sucesso para Thalita Nery.");
}

main()
  .catch((error) => {
    console.error("Erro ao executar seed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
