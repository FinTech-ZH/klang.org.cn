import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import FumadocsShell from "@/components/providers/FumadocsShell";
import { buildMetadata, buildOrganizationJsonLd, buildWebsiteJsonLd } from "@/lib/seo";
import { site } from "@/theme";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  ...buildMetadata(),
  icons: {
    icon: site.assets.favicon,
    apple: site.assets.icon,
  },
};

/** 首屏前读取 localStorage，避免主题闪烁 */
const themeBootScript = `
(function(){
  try {
    var k='klang-ui-theme';
    var t=localStorage.getItem(k);
    if(t!=='studio'&&t!=='paper'&&t!=='crimson'&&t!=='lab') t='studio';
    document.documentElement.setAttribute('data-theme', t);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'studio');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const websiteJsonLd = buildWebsiteJsonLd();
  const orgJsonLd = buildOrganizationJsonLd();

  return (
    <html lang="zh-CN" className={`${outfit.variable} h-full`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6/css/all.min.css"
        />
      </head>
      <body className="flex min-h-full flex-col bg-surface font-sans text-foreground antialiased">
        <FumadocsShell>{children}</FumadocsShell>
      </body>
    </html>
  );
}
