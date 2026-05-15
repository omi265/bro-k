import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import pg from 'pg'

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
})
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  // Clear existing data to avoid conflicts during development
  await prisma.transaction.deleteMany({})
  await prisma.valuation.deleteMany({})
  await prisma.account.deleteMany({})
  await prisma.bucket.deleteMany({})

  const checking = await prisma.account.create({
    data: {
      name: 'Main Checking',
      type: 'CHECKING',
      balance: 5240.50,
    },
  })

  const savings = await prisma.account.create({
    data: {
      name: 'Emergency Fund',
      type: 'SAVINGS',
      balance: 12000.00,
    },
  })

  const investments = await prisma.account.create({
    data: {
      name: 'Stock Portfolio',
      type: 'INVESTMENT',
      balance: 28000.00,
    },
  })

  const groceries = await prisma.bucket.create({
    data: {
      name: 'Groceries',
      budget: 600,
    },
  })

  const rent = await prisma.bucket.create({
    data: {
      name: 'Housing',
      budget: 1200,
    },
  })

  const entertainment = await prisma.bucket.create({
    data: {
      name: 'Entertainment',
      budget: 200,
    },
  })

  // Add some sample transactions
  await prisma.transaction.createMany({
    data: [
      {
        description: 'Starbucks Coffee',
        amount: -5.50,
        accountId: checking.id,
        bucketId: entertainment.id,
        date: new Date(),
      },
      {
        description: 'Whole Foods Market',
        amount: -85.20,
        accountId: checking.id,
        bucketId: groceries.id,
        date: new Date(Date.now() - 86400000), // Yesterday
      },
      {
        description: 'Monthly Salary',
        amount: 4500.00,
        accountId: checking.id,
        date: new Date(Date.now() - 172800000), // 2 days ago
      }
    ]
  })

  console.log('Seed completed successfully.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
