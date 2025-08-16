import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://meusite.com"),
  title: { default: "ToDo list", template: "%s | ToDo list" },
  description: "To Do list, website made by Lenise Santana",
  openGraph: {
    title: "ToDo list 🤓",
    description: "To Do list, website made by Lenise Santana",
    url: "#",
    siteName: "ToDo list 🤓",
    images: [{ url: "#" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
