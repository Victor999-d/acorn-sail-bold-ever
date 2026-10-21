import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { EduProvider } from "@/lib/edu-store";
import { Shell } from "@/components/shell";
import appCss from "../styles.css?url";

const APP_NAME = "EduLivros";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      {
        name: "description",
        content: "EduLivros — distribuição de livros para escolas e universidades em Angola.",
      },
      { name: "theme-color", content: "#f4f7fb" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: () => (
    <html lang="pt-AO" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script
          dangerouslySetInnerHTML={{
            __html:
              '(function(){try{var r=localStorage.getItem("edulivros.v2");if(!r)return;var s=JSON.parse(r);if(s&&s.settings&&s.settings.theme==="dark")document.documentElement.classList.add("dark");}catch(e){}})();',
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <PreviewHostBridge />
        <AuthProvider>
          <EduProvider>
            <Shell>
              <Outlet />
            </Shell>
          </EduProvider>
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
