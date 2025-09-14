import { Prisma, PrismaClient } from "../generated/prisma/index.js";

const prisma = new PrismaClient();

async function main() {
  try {
    // Create a Data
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

  // Find All Data
  const allUsers = await prisma.user.findMany({
    where: {
      id: {
        gt: 3,
      },
    },
  });
  // console.log("All users:", allUsers);
}

//Find a User by Unique Field
const singleUser = await prisma.user.findUniqueOrThrow({
  where: {
    id: 10,
  },
});

console.log("Single User: ", singleUser);

main();
