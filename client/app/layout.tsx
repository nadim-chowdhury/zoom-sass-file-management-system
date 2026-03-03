"use client";

import { Provider } from "react-redux";
import { store } from "@/store";
import { Toaster } from "sonner";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">
        <Provider store={store}>
          {children}
          <Toaster position="top-center" richColors />
        </Provider>
      </body>
    </html>
  );
}
