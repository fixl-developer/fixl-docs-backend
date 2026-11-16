export const dynamic = 'force-dynamic'
export async function GET() {
  const keys = ['GITHUB_CLIENT_ID','GITHUB_CLIENT_SECRET','FRONTEND_URL','ANTHROPIC_MODEL','GITHUB_TOKEN_ENCRYPTION_KEY']
  const info: Record<string,number> = {}
  for (const k of keys) {
    const v = process.env[k] || ''
    info[k] = v.charCodeAt(0)
  }
  return Response.json({ ok: true, first_chars: info })
}
