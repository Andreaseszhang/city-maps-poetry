import "./globals.css";

export const metadata = {
  title: "City Maps Poetry | 城市地图诗歌",
  description: "在城市的每个角落，留下诗意的印记 - Laissez votre poésie dans chaque coin de la ville",
  keywords: "poetry, city, maps, interactive, art, literature, 诗歌, 城市, 地图",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
