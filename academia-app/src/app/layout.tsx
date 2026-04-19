import type { Metadata } from "next";
import "./globals.css";
import { UserRoleProvider } from "@/contexts/UserRoleContext";
import { AppLayout } from "@/components/layout/AppLayout";

export const metadata: Metadata = {
  title: "Academia Pro",
  description: "Sistema de gestão de academia",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full">
      <body className="min-h-full antialiased">
        <UserRoleProvider>
          <AppLayout>{children}</AppLayout>
        </UserRoleProvider>
      </body>
    </html>
  );
}
