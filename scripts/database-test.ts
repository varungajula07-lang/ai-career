import "dotenv/config";
import { randomUUID } from "node:crypto";
import { prisma } from "../src/lib/prisma";

const expectedTables = [
  "user_preferences",
  "resume_versions",
  "resume_analyses",
  "career_categories",
  "career_paths",
  "career_requirements",
  "assessment_questions",
  "assessments",
  "assessment_answers",
  "career_recommendations",
  "roadmaps",
  "roadmap_stages",
  "roadmap_tasks",
  "user_progress",
  "resources",
  "saved_resources",
  "job_skills",
  "projects",
  "user_projects",
  "interview_questions",
  "interview_sessions",
  "interview_answers",
  "mentor_conversations",
  "mentor_messages",
  "notifications",
  "ai_usage_logs",
  "feedback",
  "admin_audit_logs",
];

async function main() {
  try {
    const tables = await prisma.$queryRaw<Array<{ table_name: string }>>`
      SELECT table_name::text AS table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
        AND table_name = ANY(${expectedTables}::text[])
    `;
    const foundTables = new Set(tables.map(({ table_name }) => table_name));
    const missingTables = expectedTables.filter((table) => !foundTables.has(table));

    if (missingTables.length > 0) {
      throw new Error(`Missing database tables: ${missingTables.join(", ")}`);
    }

    const [foreignKeyResult] = await prisma.$queryRaw<
      Array<{ count: number }>
    >`
      SELECT COUNT(*)::int AS count
      FROM information_schema.table_constraints
      WHERE table_schema = 'public'
        AND constraint_type = 'FOREIGN KEY'
        AND table_name = ANY(${expectedTables}::text[])
    `;

    if (foreignKeyResult.count !== 36) {
      throw new Error(
        `Expected 36 new foreign keys, found ${foreignKeyResult.count}.`,
      );
    }

    await prisma.careerCategory.findFirst({ select: { id: true } });

    const slug = `db-test-${randomUUID()}`;
    const category = await prisma.careerCategory.create({
      data: {
        name: "Temporary database connection test",
        slug,
      },
      select: { id: true, slug: true },
    });

    try {
      const savedCategory = await prisma.careerCategory.findUnique({
        where: { id: category.id },
        select: { slug: true },
      });

      if (savedCategory?.slug !== slug) {
        throw new Error("The temporary database record could not be read back.");
      }
    } finally {
      await prisma.careerCategory.deleteMany({
        where: { id: category.id },
      });
    }

    const remainingCategory = await prisma.careerCategory.findUnique({
      where: { id: category.id },
      select: { id: true },
    });

    if (remainingCategory) {
      throw new Error("The temporary database record was not cleaned up.");
    }

    console.log(
      `Database connection, ${foundTables.size} tables, ${foreignKeyResult.count} relationships, Prisma read/write, and cleanup checks passed.`,
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error(
    "Database test failed:",
    error instanceof Error ? error.message : error,
  );
  process.exitCode = 1;
});
