import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("Demo1234", 12);

  const demoUser = await prisma.user.upsert({
    where: { email: "demo@erlystream.fr" },
    update: {},
    create: {
      name: "Utilisateur Démo",
      email: "demo@erlystream.fr",
      password: hashedPassword,
      role: "USER",
    },
  });

  console.log("Compte de démo créé :", demoUser.email, "/ mot de passe : Demo1234");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
