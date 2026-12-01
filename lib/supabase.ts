"use client";
import {createClient,type SupabaseClient} from "@supabase/supabase-js";
import type {Database} from "./database.types";
let client:SupabaseClient<Database>|null=null;
export function isSupabaseConfigured():boolean{return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL&&process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY)}
export function getSupabase():SupabaseClient<Database>{
 if(!isSupabaseConfigured())throw new Error("Falta configurar la conexión con Supabase.");
 if(!client)client=createClient<Database>(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
 return client;
}
