const { Client } = require("pg");

async function confirmUsers() {
  const client = new Client({
    host: "aws-1-ap-northeast-1.pooler.supabase.com",
    port: 5432,
    database: "postgres",
    user: "postgres.elwdpxspdytekwyfcizv",
    password: "$4dm1N@2026",
    ssl: { rejectUnauthorized: false },
  });

  await client.connect();
  console.log("Connected to Supabase Postgres.\n");

  // Auto-confirm all unconfirmed users
  const confirmResult = await client.query(`
    UPDATE auth.users
    SET email_confirmed_at = now(),
        confirmed_at = now(),
        updated_at = now()
    WHERE email_confirmed_at IS NULL
    RETURNING id, email
  `);

  if (confirmResult.rowCount > 0) {
    console.log("Confirmed users:");
    confirmResult.rows.forEach((row) => console.log(`  ${row.email} (${row.id})`));
  } else {
    console.log("No unconfirmed users found (already confirmed).");
  }

  // Ensure profiles exist for all auth users (trigger may have fired already)
  const profileSync = await client.query(`
    INSERT INTO public.profiles (id, email, full_name, role)
    SELECT
      u.id,
      u.email,
      COALESCE(u.raw_user_meta_data->>'full_name', ''),
      'resident'::public.user_role
    FROM auth.users u
    LEFT JOIN public.profiles p ON p.id = u.id
    WHERE p.id IS NULL
    RETURNING email, role
  `);

  if (profileSync.rowCount > 0) {
    console.log("\nCreated missing profiles:");
    profileSync.rows.forEach((row) => console.log(`  ${row.email} -> ${row.role}`));
  }

  // Promote responder
  const promoResult = await client.query(`
    UPDATE public.profiles
    SET role = 'responder'
    WHERE email = 'responder@bahaguard.demo'
    RETURNING email, role
  `);

  if (promoResult.rowCount > 0) {
    console.log("\nPromoted to responder:");
    promoResult.rows.forEach((row) => console.log(`  ${row.email} -> ${row.role}`));
  }

  // Show all users and roles
  const allUsers = await client.query(`
    SELECT p.email, p.full_name, p.role
    FROM public.profiles p
    ORDER BY p.email
  `);
  console.log("\n=== ALL USER ACCOUNTS ===");
  allUsers.rows.forEach((row) => console.log(`  ${row.email} | ${row.full_name || "—"} | ${row.role}`));

  console.log("\n=== SIGN-IN CREDENTIALS ===");
  console.log("Resident:   resident@bahaguard.demo  / demo123456");
  console.log("Responder:  responder@bahaguard.demo / demo123456");
  console.log("===========================\n");

  await client.end();
}

confirmUsers().catch(console.error);
