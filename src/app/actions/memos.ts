'use server'

import { v4 as uuidv4 } from 'uuid'
import { Memo, MemoFormData } from '@/types/memo'
import { getSupabaseClient } from '@/utils/supabase'

interface DbMemoRow {
  id: string
  title: string
  content: string
  category: string
  tags: string[]
  created_at: string
  updated_at: string
}

function mapRowToMemo(row: DbMemoRow): Memo {
  return {
    id: row.id,
    title: row.title,
    content: row.content,
    category: row.category,
    tags: row.tags,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

export async function getMemos(): Promise<Memo[]> {
  const supabase = getSupabaseClient()

  const { data, error } = await supabase
    .from('memos')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    throw new Error(`메모 목록 조회 실패: ${error.message}`)
  }

  return (data as DbMemoRow[]).map(mapRowToMemo)
}

export async function createMemo(formData: MemoFormData): Promise<Memo> {
  const supabase = getSupabaseClient()
  const now = new Date().toISOString()

  const { data, error } = await supabase
    .from('memos')
    .insert({
      id: uuidv4(),
      title: formData.title,
      content: formData.content,
      category: formData.category,
      tags: formData.tags,
      created_at: now,
      updated_at: now,
    })
    .select()
    .single()

  if (error) {
    throw new Error(`메모 생성 실패: ${error.message}`)
  }

  return mapRowToMemo(data as DbMemoRow)
}

export async function updateMemo(
  id: string,
  formData: MemoFormData
): Promise<Memo> {
  const supabase = getSupabaseClient()

  const { data, error } = await supabase
    .from('memos')
    .update({
      title: formData.title,
      content: formData.content,
      category: formData.category,
      tags: formData.tags,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single()

  if (error) {
    throw new Error(`메모 수정 실패: ${error.message}`)
  }

  return mapRowToMemo(data as DbMemoRow)
}

export async function deleteMemo(id: string): Promise<void> {
  const supabase = getSupabaseClient()

  const { error } = await supabase.from('memos').delete().eq('id', id)

  if (error) {
    throw new Error(`메모 삭제 실패: ${error.message}`)
  }
}
