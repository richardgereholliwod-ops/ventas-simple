# Ventas Simple

Aplicación privada para registrar productos y ventas de un solo negocio. Interfaz en español y almacenamiento en Supabase.

## Preparación en tu computadora

1. Instala Node.js 24 LTS. Next.js admite desde 20.9, pero Node.js 20 terminó su soporte de seguridad; usa 24 para desarrollar y desplegar.
2. Abre una terminal dentro de esta carpeta y ejecuta `npm install`.
3. El archivo local `.env.local` contiene la URL y llave publishable proporcionadas. Si falta, copia `.env.example` a `.env.local` y completa ambos valores desde **Supabase → Project Settings → API Keys**.
4. Ejecuta `npm run dev` y abre http://localhost:3000.
5. Inicia sesión con una cuenta creada desde **Supabase → Authentication → Users**. No hay registro público.

Para Vercel configura las mismas variables de entorno y ejecuta antes `npm run lint` y `npm run build`.

## Seguridad

El cliente usa solo la URL y llave publishable. Nunca subas contraseñas, llaves secretas ni `service_role`. Las consultas están protegidas por RLS. La venta se registra exclusivamente con `public.register_sale(p_items)`; el total guardado se vuelve a consultar desde la base de datos. La app no cambia el SQL. Las fechas usan `America/Lima` y el dinero se maneja en centavos enteros para los cálculos de interfaz.
