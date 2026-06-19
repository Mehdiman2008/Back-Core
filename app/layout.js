// ---------------------------------------------------------------------------
// app/layout.js
// Root layout (server component). Sets metadata and injects a tiny script that
// applies the saved theme BEFORE first paint, so there's no light/dark flash.
// ---------------------------------------------------------------------------
import "./globals.css";

export const metadata = {
  title: "BackCore — Daily Core & Lower-Back Routine",
  description:
    "A guided 6–8 minute daily core-stability routine with hands-free cues and 30-day progress tracking.",
  manifest: undefined,
};

export const viewport = {
  themeColor: "#0D1117",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

// Runs before React hydrates: read theme (saved or system) and set it on <html>.
const themeScript = `
(function () {
  try {
    var saved = localStorage.getItem('backcore.theme.v1');
    var theme = saved || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
