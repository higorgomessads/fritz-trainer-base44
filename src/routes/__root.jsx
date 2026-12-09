import { ClientOnly, HeadContent, Scripts, createRootRoute } from "@tanstack/react-router";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import { NotFound } from "@/components/NotFound";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/lib/AuthContext";
import { Base44Scripts } from "base44:document";
import Layout from "@/components/Layout";
import appCss from "@/index.css?url";

export const Route = createRootRoute({
  // Per-page <title>/meta come from each route's head(); this is the shared base.
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "FRITZ TRAINER Centro de Treinamento" },
      { name: "description", content: "FRITZ TRAINER Centro de Treinamento. Conheça nossas modalidades, horários e estrutura." },
      { property: "og:title", content: "FRITZ TRAINER Centro de Treinamento" },
      { property: "og:description", content: "Conheça a FRITZ TRAINER Centro de Treinamento." },
      { property: "og:image", content: "https://media.base44.com/images/public/6b07702ab76580314682fca7/3ea841fedc464b99d63be4f9d4d967bb_fritz-trainer_vercel_app_logo-fritz-trainer_9f7fd218.png" },
      { property: "og:type", content: "website" },
    ],
    // No icon link: the platform adds the app's logo when serving.
    links: [
      { rel: "stylesheet", href: appCss },
      {"rel": "preconnect", "href": "https://fonts.googleapis.com"},
      {"rel": "preconnect", "href": "https://fonts.gstatic.com", "crossOrigin": "anonymous"},
      {"rel": "stylesheet", "href": "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@300;400;500;600;700&display=swap"},
      {"rel": "stylesheet", "href": "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"},
      {"rel": "stylesheet", "href": "https://fonts.googleapis.com/"},
      {"rel": "stylesheet", "href": "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700;800;900&family=Inter:wght@400;500;600;700;800&display=swap"},
      {"rel": "stylesheet", "href": "https://fonts.googleapis.com/css?family=Roboto:300,400,500,700|Google+Sans:400,500,700|Google+Sans+Text:400,500,700&lang=en"},
      {"rel": "stylesheet", "href": "https://fonts.googleapis.com/css?family=Google+Sans+Text:400&text=%E2%86%90%E2%86%92%E2%86%91%E2%86%93&lang=en"},
     {
  rel: "icon",
  type: "image/png",
  href: "https://media.base44.com/images/public/6b07702ab76580314682fca7/3ea841fedc464b99d63be4f9d4d967bb_fritz-trainer_vercel_app_logo-fritz-trainer_9f7fd218.png"
},
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
  component: RootComponent,
});

function RootComponent() {
  return (
    <AuthProvider>
      <ClientOnly>
        <Layout />
      </ClientOnly>
      <Toaster />
    </AuthProvider>
  );
}

// The document. There is no index.html: the server renders <html> from here.
function RootDocument({ children }) {
  return (
    <html lang={"pt-BR"}>
      <head>
        <HeadContent />
      </head>
      {/* data-react-root: the builder's preview bridge looks for #root and falls back to this. */}
      <body data-react-root="true">
        {children}
        <Base44Scripts />
        <Scripts />
      </body>
    </html>
  );
}
