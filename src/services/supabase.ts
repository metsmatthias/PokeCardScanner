import { createClient } from "@supabase/supabase-js";
import { SaveCard } from "../types/card";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const fetchCollectionFromSupabase = async (): Promise<SaveCard[]> => {
  const { data, error } = await supabase
    .from("collection")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Fout bij ophalen collectie:", error.message);
    return [];
  }
  return data as SaveCard[];
};

export const addCardToSupabase = async (
  card: Omit<SaveCard, "id" | "created_at">,
): Promise<SaveCard | null> => {
  const { data, error } = await supabase
    .from("collection")
    .insert([card])
    .select()
    .single();

  if (error) {
    console.error("Fout bij toevoegen kaart:", error.message);
    return null;
  }
  return data as SaveCard;
};

export const removeCardFromSupabase = async (id: string): Promise<boolean> => {
  const { error } = await supabase.from("collection").delete().eq("id", id);

  if (error) {
    console.error("Fout bij verwijderen kaart:", error.message);
    return false;
  }
  return true;
};

export const clearCollectionFromSupabase = async (): Promise<boolean> => {
  const { error } = await supabase
    .from("collection")
    .delete()
    .neq("id", "00000000-0000-0000-0000-000000000000"); //uuid

  if (error) {
    console.error("Error clearing collection:", error);
    return false;
  }
  return true;
};
