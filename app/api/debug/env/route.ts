export const dynamic = 'force-dynamic'
const BOM = '﻿'
const vars = [
  'GITHUB_CLIENT_ID',
'GITHUB_CLIENT_SECRET',
'GITHUB_TOKEN_ENCRYPTION_KEY',
'FRONTEND_URL',
'ANTHROPIC_MODEL',
'NEXT_PUBLIC_SUPABASE_URL',
'SUPABASE_SERVICE_ROLE_KEY',
]
export async function GET() {
  const result: Record<string, { len: number; hasBom: boolean; first4: string }> = {}
  for (const v of vars) {
    const val = process.env[v] || ''
    result[v] = { len: val.length, hasBom: val.startsWith(BOM), first4: [...val].slice(0, 4).map(c => c.charCodeAt(0)).join(',') }
  }
  return Response.json(result)
}
