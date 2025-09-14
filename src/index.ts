import { Prisma, PrismaClient } from "../generated/prisma/index.js";

const prisma = new PrismaClient();

async function main() {
  try {
    const data = await prisma.user.create({
      data: {
        email: "shanto4@gmail.com",
        name: "Shanto",
        profilePhoto: "https://example.com/photo.jpg",
      },
    });
    console.log("User created:", data);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2002") {
        console.log("A user with this email already exists");
      }
    } else {
      throw error;
    }
  }
}

main();
