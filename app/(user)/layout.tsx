import type { Metadata } from "next";
import {ClerkProvider} from "@clerk/nextjs"
import Header from "@/components/ui/Header";


export const metadata: Metadata = {
  title: "Pagina de Inicio",
  description: "Pagina que va amostrar el contenido de la aplicacion",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
    <div className="min-h-scren flex flex-col">
      <Header />
      <main>{children}</main>

    </div>
      
    </ClerkProvider>
  );
}
