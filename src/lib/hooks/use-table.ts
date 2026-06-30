"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function useTable<T extends { id: string }>(table: string, orderBy = "created_at") {
  const [rows, setRows] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  const refresh = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from(table)
      .select("*")
      .order(orderBy, { ascending: false });
    if (error) setError(error.message);
    else setRows((data ?? []) as T[]);
    setLoading(false);
  }, [table, orderBy, supabase]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const insert = async (values: Partial<T>) => {
    const { data, error } = await supabase.from(table).insert(values).select().single();
    if (error) throw error;
    setRows((r) => [data as T, ...r]);
    return data as T;
  };

  const update = async (id: string, values: Partial<T>) => {
    const { data, error } = await supabase
      .from(table)
      .update(values)
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    setRows((r) => r.map((row) => (row.id === id ? (data as T) : row)));
    return data as T;
  };

  const remove = async (id: string) => {
    const { error } = await supabase.from(table).delete().eq("id", id);
    if (error) throw error;
    setRows((r) => r.filter((row) => row.id !== id));
  };

  return { rows, loading, error, refresh, insert, update, remove };
}
