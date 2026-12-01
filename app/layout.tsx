import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Ventas Simple", description: "Registro privado de ventas y productos" };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="es"><body>{children}</body></html>; }
