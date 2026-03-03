import { PrismaClient, PackageTier, FileType } from "../src/generated/prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

async function main() {
  // Seed admin
  await db.user.upsert({
    where: { email: "admin@saas.com" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@saas.com",
      password: await bcrypt.hash("Admin@123", 12),
      role: "ADMIN",
      isEmailVerified: true,
    },
  });

  // Seed packages
  const packages = [
    {
      name: PackageTier.FREE,
      maxFolders: 5,
      maxNestingLevel: 2,
      allowedFileTypes: [FileType.IMAGE, FileType.PDF],
      maxFileSizeMB: 5,
      totalFileLimit: 20,
      filesPerFolder: 5,
    },
    {
      name: PackageTier.SILVER,
      maxFolders: 20,
      maxNestingLevel: 3,
      allowedFileTypes: [FileType.IMAGE, FileType.PDF, FileType.AUDIO],
      maxFileSizeMB: 25,
      totalFileLimit: 100,
      filesPerFolder: 20,
    },
    {
      name: PackageTier.GOLD,
      maxFolders: 50,
      maxNestingLevel: 5,
      allowedFileTypes: [
        FileType.IMAGE,
        FileType.PDF,
        FileType.AUDIO,
        FileType.VIDEO,
      ],
      maxFileSizeMB: 100,
      totalFileLimit: 500,
      filesPerFolder: 50,
    },
    {
      name: PackageTier.DIAMOND,
      maxFolders: 200,
      maxNestingLevel: 10,
      allowedFileTypes: [
        FileType.IMAGE,
        FileType.PDF,
        FileType.AUDIO,
        FileType.VIDEO,
      ],
      maxFileSizeMB: 500,
      totalFileLimit: 5000,
      filesPerFolder: 200,
    },
  ];

  for (const pkg of packages) {
    await db.subscriptionPackage.upsert({
      where: { name: pkg.name },
      update: pkg,
      create: pkg,
    });
  }

  console.log("✅ Seed complete");
}

main()
  .catch(console.error)
  .finally(() => db.$disconnect());
