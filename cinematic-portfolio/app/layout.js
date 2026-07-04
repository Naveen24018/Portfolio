import "./globals.css";

export const metadata = {
  title: "Naveen Kumar | Portfolio",
  description:
    "Portfolio of Prince — full stack developer and creative engineer, blending cinematic video, Three.js, and motion design across work, skills, and contact.",
  // Add your icons here:
  icons: {
    icon: "/favicon.svg", // Ensure icon.svg is placed in your 'public' folder
    shortcut: "/favicon.svg",
    apple: "/apple-icon.png", // Optional: for iOS home screen shortcuts
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* The icon tag is removed from here because Next.js will auto-inject it from the metadata above */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Bebas+Neue&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}