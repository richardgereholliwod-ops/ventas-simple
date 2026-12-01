"use client";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { getSupabase,isSupabaseConfigured } from "@/lib/supabase";
export default function LoginPage(){
 const router=useRouter(); const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [busy,setBusy]=useState(false); const [error,setError]=useState("");
 async function submit(event:FormEvent<HTMLFormElement>){event.preventDefault();if(busy)return;setBusy(true);setError("");
  try{const {error}=await getSupabase().auth.signInWithPassword({email:email.trim(),password});if(error)throw error;router.replace("/")}
  catch(e){setError(e instanceof Error&&e.message.includes("configurar")?"Configura la conexión con Supabase.":"No pudimos iniciar sesión. Revisa tu correo y contraseña.")}
  finally{setBusy(false)}
 }
 return <main className="login-page"><section className="login-card" aria-labelledby="login-title"><div className="brand-mark">V</div><p className="eyebrow">CONTROL DE TU NEGOCIO</p><h1 id="login-title">Ventas Simple</h1><p className="muted">Inicia sesión para administrar tus productos y ventas.</p>
 {!isSupabaseConfigured()&&<p className="notice" role="status">Configura la URL y la llave publishable de Supabase en el archivo local .env.local.</p>}
 <form onSubmit={submit} className="stack"><label htmlFor="email">Correo electrónico</label><input id="email" type="email" autoComplete="username" required maxLength={254} value={email} onChange={e=>setEmail(e.target.value)} placeholder="tu@negocio.com"/><label htmlFor="password">Contraseña</label><input id="password" type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)}/>{error&&<p role="alert" className="error-message">{error}</p>}<button className="button primary wide" disabled={busy||!isSupabaseConfigured()}>{busy?"Ingresando…":"Iniciar sesión"}</button></form><p className="small muted center">Las cuentas se crean desde Supabase. No hay registro público.</p></section></main>
}
