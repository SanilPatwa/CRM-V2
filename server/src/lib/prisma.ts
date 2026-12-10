import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "../generated/prisma/client.js";


const databaseUrl = process.env.DATABASE_URL;
if(!databaseUrl){
    throw new Error("DATABASE_URL is not set in .env");
}
const adapter = new PrismaNeon({ connectionString: databaseUrl });

export const prisma = new PrismaClient({adapter});