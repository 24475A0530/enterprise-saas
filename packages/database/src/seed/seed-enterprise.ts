import { rawPrisma } from '../client';

export async function seedEnterpriseDatabase() {
  console.log('Seeding Enterprise SaaS Data Architecture...');
  
  // Seed Plans
  const starter = await rawPrisma.plan.upsert({
    where: { slug: 'starter' },
    update: {},
    create: {
      name: 'Starter Tier',
      slug: 'starter',
      description: 'Agile teams and fast-growing startups',
      monthlyPrice: 49.00,
      annualPrice: 490.00,
      currency: 'USD'
    }
  });

  const enterprise = await rawPrisma.plan.upsert({
    where: { slug: 'enterprise' },
    update: {},
    create: {
      name: 'Enterprise Ultra',
      slug: 'enterprise',
      description: 'Dedicated infrastructure, SAML SSO, Custom SLAs',
      monthlyPrice: 999.00,
      annualPrice: 9990.00,
      currency: 'USD'
    }
  });

  console.log('Database Seed complete.');
}

if (require.main === module) {
  seedEnterpriseDatabase()
    .catch(console.error)
    .finally(() => rawPrisma.$disconnect());
}
