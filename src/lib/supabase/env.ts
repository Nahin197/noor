export function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
  const isConfigured =
    url.startsWith("https://") &&
    !url.includes("your-project-id") &&
    anonKey.length > 20 &&
    !anonKey.includes("your-supabase-anon-key");

  return { url, anonKey, isConfigured };
}
