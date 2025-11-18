import { createClient } from '@supabase/supabase-js'

// Types pour les variables d'environnement
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPARBASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPARBSE_ANON_KEY

// Vérification des variables d'environnement
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Variables d\'environnement Supabase manquantes. ' +
    'Assurez-vous que NEXT_PUBLIC_SUPABASE_URL (ou NEXT_PUBLIC_SUPARBASE_URL) et NEXT_PUBLIC_SUPABASE_ANON_KEY (ou NEXT_PUBLIC_SUPARBSE_ANON_KEY) sont définies dans .env.local'
  )
}

// Client Supabase pour le côté client (browser)
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true
  }
})

// Client Supabase pour le côté serveur (avec service role key - NE JAMAIS exposer côté client)
export const createServerClient = () => {
  const serviceRoleKey = process.env.SUPARBASE_SERVICE_ROLE_KEY
  
  if (!serviceRoleKey) {
    throw new Error(
      'SUPARBASE_SERVICE_ROLE_KEY manquante. ' +
      'Cette clé ne doit être utilisée que côté serveur dans les API routes.'
    )
  }
  
  return createClient(supabaseUrl!, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  })
}

// Helper pour obtenir l'utilisateur actuel
export const getCurrentUser = async () => {
  const { data: { user }, error } = await supabase.auth.getUser()
  if (error) throw error
  return user
}

// Helper pour vérifier si l'utilisateur est connecté
export const isAuthenticated = async () => {
  const { data: { session } } = await supabase.auth.getSession()
  return !!session
}

