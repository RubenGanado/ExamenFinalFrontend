import type { Metadata } from "next";
import "./globals.css";
import "./layout.css";
import NavigatorPages from "./components/navigator";

export const metadata: Metadata = {
  title: "Repasote final increíble",
  description: "Que facil que va a estar ese examen",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body><div className="MainContainer">
      <div className="TitleContainer">
        <h1>Examen Final de Rikardo y Mortirio :)</h1>
      </div>
      <NavigatorPages/>
      {children}  
    </div></body>
    </html>
  );
}