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

    await prisma.food.createMany({
        data: [
            [
  {
    name: 'Cachorro Quente Gourmet',
    description: 'Salsicha artesanal, maionese de ervas e batata palha extra fina',
    price: 19.9,
    category: 'Lanche',
    available: true,
  },
  {
    name: 'Coca-Cola Lata',
    description: 'Refrigerante 350ml - Original ou Zero',
    price: 6.5,
    category: 'Bebida',
    available: true,
  },
  {
    name: 'Burger Veggie',
    description: 'Hambúrguer de grão-de-bico, alface, tomate e maionese vegana',
    price: 28.0,
    category: 'Vegetariano',
    available: true,
  },
  {
    name: 'Nuggets de Frango',
    description: '10 unidades de peito de frango empanado super crocante',
    price: 21.0,
    category: 'Acompanhamento',
    available: true,
  },
  {
    name: 'Milkshake de Morango',
    description: 'Batido com sorvete premium e pedaços de fruta (400ml)',
    price: 24.0,
    category: 'Bebida',
    available: true,
  },
  {
    name: 'Pizza Pepperoni Individual',
    description: 'Muçarela, pepperoni fatiado e orégano (4 fatias)',
    price: 32.0,
    category: 'Pizza',
    available: true,
  },
  {
    name: 'Salada Caesar',
    description: 'Alface americana, croutons, parmesão e molho caesar clássico',
    price: 25.5,
    category: 'Saudável',
    available: true,
  },
  {
    name: 'Petit Gâteau',
    description: 'Bolinho quente de chocolate com uma bola de sorvete de baunilha',
    price: 22.0,
    category: 'Sobremesa',
    available: false,
  },
  {
    name: 'Batata Frita Suprema',
    description: 'Batatas crocantes com cobertura de bacon e molho de queijo',
    price: 18.5,
    category: 'Acompanhamento',
    available: true,
  },
  {
    name: 'Combo Smash Duplo',
    description: 'Dois blends de 100g, cebola caramelizada e pão brioche',
    price: 34.9,
    category: 'Lanche',
    available: true,
  },
  {
    name: 'Pizza Margherita',
    description: 'Molho de tomate italiano, muçarela, manjericão fresco e azeite',
    price: 45.0,
    category: 'Pizza',
    available: true,
  },
  {
    name: 'Suco de Laranja Natural',
    description: 'Suco extraído da fruta na hora, 500ml',
    price: 12.0,
    category: 'Bebida',
    available: true,
  },
  {
    name: 'Brownie de Chocolate',
    description: 'Brownie artesanal com nozes e calda quente de chocolate',
    price: 15.0,
    category: 'Sobremesa',
    available: false,
  },
  {
    name: 'Açaí na Tigela 500ml',
    description: 'Acompanha granola, banana fatiada e leite condensado',
    price: 26.0,
    category: 'Sobremesa',
    available: true,
  }
]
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