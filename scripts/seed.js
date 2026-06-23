const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const categories = [
  'Electronics',
  'Fashion',
  'Books',
  'Sports',
  'Home'
];

async function main() {
  console.log('Seeding...');

  const batchSize = 5000;

  for (let start = 0; start < 200000; start += batchSize) {

    const products = [];

    for (let i = start; i < start + batchSize; i++) {

      products.push({
        name: `Product ${i + 1}`,
        category: categories[Math.floor(Math.random() * categories.length)],
        price: Math.floor(Math.random() * 10000) + 100
      });

    }

    await prisma.product.createMany({
      data: products
    });

    console.log(`Inserted ${start + batchSize}`);
  }

  console.log('Done');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());