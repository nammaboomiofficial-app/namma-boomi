const SITE_URL = 'https://nammaboomi360.com';

function generateSiteMap() {
  const staticPages = [
    '',
    '/about',
    '/privacy-policy',
    '/terms',
    '/contact',
    '/partner-portal',
    '/dpr',
    '/document',
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     ${staticPages
       .map((route) => {
         return `
       <url>
           <loc>${`${SITE_URL}${route}`}</loc>
           <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
           <changefreq>${route === '' ? 'daily' : 'weekly'}</changefreq>
           <priority>${route === '' ? '1.0' : '0.8'}</priority>
       </url>
     `;
       })
       .join('')}
   </urlset>
 `;
}

export async function getServerSideProps({ res }) {
  const sitemap = generateSiteMap();
  res.setHeader('Content-Type', 'text/xml');
  res.write(sitemap);
  res.end();
  return { props: {} };
}

export default function SiteMap() {}