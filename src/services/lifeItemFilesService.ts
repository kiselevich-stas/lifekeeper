import { getSupabaseClient } from '@/plugins/supabase'

/**
 * Загружает файл записи в приватный Supabase Storage bucket.
 */
export async function uploadLifeItemFile(params: {
  userId: string
  itemId: string
  file: File
}): Promise<string> {
  const storagePath = `${params.userId}/${params.itemId}/${Date.now()}-${params.file.name}`

  const { data, error } = await getSupabaseClient()
    .storage
    .from('life-files')
    .upload(storagePath, params.file, {
      cacheControl: '3600',
      upsert: false,
    })

  if (error) {
    throw error
  }

  return data.path
}

/**
 * Получает временную ссылку на приватный файл.
 */
export async function createLifeItemFileSignedUrl(storagePath: string): Promise<string> {
  const { data, error } = await getSupabaseClient()
    .storage
    .from('life-files')
    .createSignedUrl(storagePath, 60)

  if (error) {
    throw error
  }

  return data.signedUrl
}
