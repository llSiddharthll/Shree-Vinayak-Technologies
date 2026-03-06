import pkg from "pg";
const { Client } = pkg;

const connectionString =
  "postgresql://postgres:3BOEGiz9uI7vAn7O@db.vsntvflbrkmnmxrlokra.supabase.co:5432/postgres";

const client = new Client({
  connectionString,
});

async function main() {
  try {
    await client.connect();
    console.log("Connected to Supabase PostgreSQL.");

    // Create contacts table if it does not exist
    await client.query(`
      CREATE TABLE IF NOT EXISTS contacts (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        service_type TEXT NOT NULL,
        message TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
      );
    `);
    console.log("Contacts table ensured.");

    // Make sure we enable Row Level Security and grant anon access so that the Next.js client can insert directly using the anon key (if desired)
    // Actually, we can just do Server Actions in Next.js which is much more secure, so we don't need RLS anon INSERT. We will just use standard NextJS API/Server Action.
  } catch (error) {
    console.error("Database setup failed:", error);
  } finally {
    await client.end();
  }
}

main();
