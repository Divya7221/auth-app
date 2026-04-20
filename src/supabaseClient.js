import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://tjuydgpqqsaeibwqlezs.supabase.co"
const supabaseKey = "sb_publishable_aMEjFwRlwVkLwxfFLqiaEg_G9BYynPA"

export const supabase = createClient(supabaseUrl, supabaseKey)