import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

process.env.DATABASE_URL = "file:./prisma/dev.db";

const prisma = new PrismaClient();

async function main() {
  const hashed = await bcrypt.hash("ScaleSphere2024!", 12);
  await prisma.user.upsert({
    where: { email: "admin@scalesphere.digital" },
    update: {},
    create: {
      email: "admin@scalesphere.digital",
      password: hashed,
      name: "ScaleSphere Admin",
      role: "admin",
    },
  });

  const packages = [
    { name: "Starter", monthlyPrice: 499, annualPrice: 399, description: "Everything you need to establish a credible online presence.", features: JSON.stringify(["5-page business website", "Basic on-page SEO", "Google Business setup", "Monthly website support", "SSL & security basics"]), popular: false, accent: "blue-grey" },
    { name: "Growth", monthlyPrice: 899, annualPrice: 749, description: "Grow your audience and generate consistent leads online.", features: JSON.stringify(["10-page website", "Full SEO campaign", "Social media management (2 platforms)", "Monthly performance report", "Priority email support", "Content updates"]), popular: false, accent: "teal" },
    { name: "Business Pro", monthlyPrice: 1499, annualPrice: 1249, description: "The complete growth engine for serious businesses.", features: JSON.stringify(["Custom website (unlimited pages)", "Advanced SEO", "Social media (3 platforms)", "Security monitoring", "Priority phone & email support", "Monthly strategy call", "Quarterly audit", "Competitor tracking"]), popular: true, accent: "coral" },
    { name: "Enterprise", monthlyPrice: 0, annualPrice: 0, description: "A fully custom solution built around your organisation's needs.", features: JSON.stringify(["Everything in Business Pro", "Custom integrations", "Dedicated account manager", "SLA-backed support", "Bespoke reporting dashboard", "Staff training sessions"]), popular: false, accent: "white" },
  ];

  for (const pkg of packages) {
    await prisma.package.upsert({
      where: { name: pkg.name },
      update: pkg,
      create: pkg,
    });
  }

  console.log("✅ Database seeded successfully");
  console.log("📧 Admin email: admin@scalesphere.digital");
  console.log("🔑 Admin password: ScaleSphere2024!");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
