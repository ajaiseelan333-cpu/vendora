import "./globals.css";
import AppLayout from "@/components/layout/AppLayout";

export const metadata = {
  title: "SmartProcure - AI Procurement ERP",
  description: "AI-powered Procurement ERP system",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppLayout>{children}</AppLayout>
      </body>
    </html>
  );
}
