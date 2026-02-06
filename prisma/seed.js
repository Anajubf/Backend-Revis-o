import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

    await prisma.exemplo.createMany({
        data: [
            { nome: 'Notebook Dell', descricao: 'Core i7', ano: 2023, preco: 3500.0 },
            { nome: 'Monitor LG', descricao: '27 polegadas', ano: 2024, preco: 1800.0 },
            { nome: 'Webcam Logitech', descricao: 'Full HD', ano: 2022, preco: 280.0 },
        ],
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });