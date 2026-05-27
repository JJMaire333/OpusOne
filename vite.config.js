import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import https from 'https';
import google from 'googlethis';

function osintProxy() {
  return {
    name: 'osint-proxy',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url && req.url.startsWith('/api/osint?')) {
          try {
            const host = req.headers.host || 'localhost';
            const urlObj = new URL(req.url, `http://${host}`);
            const query = urlObj.searchParams.get('q');
            const targetUrl = urlObj.searchParams.get('url');
            
            if (!query && !targetUrl) {
              res.statusCode = 400;
              return res.end(JSON.stringify({ error: 'Query or URL missing' }));
            }
            
            const results = [];
            
            try {
              if (targetUrl && targetUrl.trim() !== '' && targetUrl !== 'undefined') {
                // Direct URL Fetch via Proxy Bypass
                console.log("[OSINT PROXY] Direct Target Fetch:", targetUrl);
                let formattedUrl = targetUrl.trim();
                if (!formattedUrl.startsWith('http')) formattedUrl = 'https://' + formattedUrl;

                let siteRes = await fetch(formattedUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } });
                if (!siteRes.ok || siteRes.status === 403) {
                   siteRes = await fetch(`https://api.allorigins.win/get?url=${encodeURIComponent(formattedUrl)}`);
                   if (siteRes.ok) {
                      const json = await siteRes.json();
                      siteRes = { ok: true, text: async () => json.contents };
                   }
                }
                if (siteRes.ok) {
                    const html = await siteRes.text();
                    
                    // Preserve social links before destroying HTML
                    const socials = [];
                    const socialRegex = /href="([^"]*(?:instagram\.com|tiktok\.com|facebook\.com|twitter\.com|x\.com|linkedin\.com)[^"]*)"/gi;
                    let match;
                    while ((match = socialRegex.exec(html)) !== null) {
                        if (!socials.includes(match[1])) socials.push(match[1]);
                    }
                    if (socials.length > 0) results.push("HARVESTED SOCIAL LINKS:\n" + socials.join('\n'));

                    const clean = html.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '').replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
                    results.push("DEEP SCRAPE TARGET HTML:\n" + clean.substring(0, 25000));
                }
              } else if (query) {
                console.log(`[OSINT PROXY] Engaging Proprietary First-Principles Engine for: ${query}`);
                let domainToScrape = null;

                // 1. Structural Query via OpenStreetMap (OSM)
                try {
                  const osmRes = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&addressdetails=1&extratags=1`, {
                     headers: { 'User-Agent': 'contact@opusone.io' }
                  });
                  if (osmRes.ok) {
                     const osmData = await osmRes.json();
                     if (osmData && osmData.length > 0) {
                        const target = osmData[0];
                        const tags = target.extratags || {};
                        let structData = `VERIFIED OSM STRUCTURAL TELEMETRY:\nName: ${target.name}\nAddress: ${target.display_name}`;
                        if (tags.phone) structData += `\nPhone: ${tags.phone}`;
                        if (tags.website) { structData += `\nWebsite: ${tags.website}`; domainToScrape = tags.website; }
                        if (tags['contact:facebook']) structData += `\nFacebook: ${tags['contact:facebook']}`;
                        if (tags['contact:instagram']) structData += `\nInstagram: ${tags['contact:instagram']}`;
                        results.push(structData);
                        console.log("[OSINT PROXY] OSM Data Extracted");
                     }
                  }
                } catch(e) { console.error("OSM failed:", e.message); }

                // 2. Fallback: DDG Lite HTML Parser for Exact Local Match
                let searchHtml = '';
                if (!domainToScrape) {
                   try {
                      const ddgRes = await fetch(`https://lite.duckduckgo.com/lite/`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:109.0) Gecko/20100101 Firefox/115.0' },
                        body: `q=${encodeURIComponent(query)}`
                      });
                      if (ddgRes.ok) {
                         searchHtml = await ddgRes.text();
                         const cleanSearchText = searchHtml.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '').replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
                         results.push("HYDRA SEARCH TELEMETRY:\n" + cleanSearchText.substring(0, 4000));
                         const urlMatches = [...searchHtml.matchAll(/href="((?:https?:\/\/|\/\/duckduckgo\.com)[^"]+)"/g)];
                         const socialLinks = [];
                         for (const match of urlMatches) {
                            let decodedUrl = match[1];
                            if (decodedUrl.startsWith('//')) decodedUrl = 'https:' + decodedUrl;
                            if (decodedUrl.includes('duckduckgo.com/l/?uddg=')) decodedUrl = decodeURIComponent(decodedUrl.split('uddg=')[1].split('&')[0]);
                            
                            if (decodedUrl.includes('instagram.com') || decodedUrl.includes('tiktok.com') || decodedUrl.includes('facebook.com') || decodedUrl.includes('linkedin.com')) {
                               if (!socialLinks.includes(decodedUrl)) socialLinks.push(decodedUrl);
                            }

                            if (!decodedUrl.includes('microsoft.com') && !decodedUrl.includes('duckduckgo.com') && !decodedUrl.includes('facebook.com') && !decodedUrl.includes('yelp.com') && !decodedUrl.includes('instagram.com') && !decodedUrl.includes('tiktok.com') && !domainToScrape) {
                               domainToScrape = decodedUrl;
                            }
                         }
                         if (socialLinks.length > 0) results.push("HARVESTED SOCIAL LINKS FROM DDG:\n" + socialLinks.join('\n'));
                      }
                   } catch(e) { console.error("DDG Lite failed:", e.message); }
                }

                // 3. Fallback: Clearbit Autocomplete (Global Guess)
                if (!domainToScrape) {
                   try {
                     const cleanQuery = query.replace(/fargo|nd|north dakota/gi, '').trim();
                     const cbRes = await fetch(`https://autocomplete.clearbit.com/v1/companies/suggest?query=${encodeURIComponent(cleanQuery)}`);
                     if (cbRes.ok) {
                        const cbData = await cbRes.json();
                        if (cbData && cbData.length > 0) {
                           domainToScrape = "https://" + cbData[0].domain;
                           results.push(`VERIFIED CLEARBIT STRUCTURAL TELEMETRY:\nName: ${cbData[0].name}\nWebsite: ${domainToScrape}`);
                           console.log("[OSINT PROXY] Clearbit Domain Extracted:", domainToScrape);
                        }
                     }
                   } catch(e) { console.error("Clearbit failed:", e.message); }
                }

                // 4. Aggressive Target Fetch
                if (domainToScrape) {
                   console.log("[OSINT PROXY] Deep Scraping Target URL:", domainToScrape);
                   try {
                       let siteRes = await fetch(domainToScrape, { headers: { 'User-Agent': 'Mozilla/5.0' } });
                       if (!siteRes.ok || siteRes.status === 403) {
                           console.log("[OSINT PROXY] Direct fetch blocked. Engaging AllOrigins Proxy bypass...");
                           siteRes = await fetch(`https://api.allorigins.win/get?url=${encodeURIComponent(domainToScrape)}`);
                           if (siteRes.ok) {
                              const json = await siteRes.json();
                              siteRes = { ok: true, text: async () => json.contents };
                           }
                       }
                       if (siteRes.ok) {
                           const siteHtml = await siteRes.text();
                           
                           // Preserve social links before destroying HTML
                           const siteSocials = [];
                           const siteSocialRegex = /href="([^"]*(?:instagram\.com|tiktok\.com|facebook\.com|twitter\.com|x\.com|linkedin\.com)[^"]*)"/gi;
                           let siteMatch;
                           while ((siteMatch = siteSocialRegex.exec(siteHtml)) !== null) {
                               if (!siteSocials.includes(siteMatch[1])) siteSocials.push(siteMatch[1]);
                           }
                           if (siteSocials.length > 0) results.push("HARVESTED SOCIAL LINKS:\n" + siteSocials.join('\n'));

                           const cleanSiteText = siteHtml.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '').replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
                           if (cleanSiteText) {
                               results.push("DEEP SCRAPE TARGET HTML:\n" + cleanSiteText.substring(0, 20000));
                           }
                       }
                   } catch(err) {
                       console.error("[OSINT PROXY] Deep Scrape failed for:", domainToScrape, err.message);
                   }
                }
              }
            } catch (globalError) {
              console.error("[OSINT PROXY] Core engine failure:", globalError.message);
            }
            
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ data: results.join('\n\n') }));
          } catch (apiError) {
            console.error("[OSINT PROXY] API Route crashed:", apiError.message);
            res.statusCode = 500;
            res.end(JSON.stringify({ error: 'Internal OSINT Proxy Error' }));
          }
        } else if (req.url && req.url.startsWith('/api/image?')) {
          try {
            const host = req.headers.host || 'localhost';
            const urlObj = new URL(req.url, `http://${host}`);
            const prompt = urlObj.searchParams.get('prompt') || 'placeholder';
            const width = urlObj.searchParams.get('width') || '1080';
            const height = urlObj.searchParams.get('height') || '1350';
            
            const delayMs = parseInt(urlObj.searchParams.get('delay') || '0', 10);
            
            const targetUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=${width}&height=${height}&model=turbo&nologo=true&seed=${Math.floor(Math.random() * 1000000)}`;
            
            setTimeout(() => {
              https.get(targetUrl, {
                headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
              }, (imageRes) => {
                if (imageRes.statusCode !== 200 && imageRes.statusCode !== 302) {
                  // If Pollinations blocks the prompt (safety filter or error), fallback to a reliable abstract AI placeholder
                  res.writeHead(302, { Location: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=' + width + '&h=' + height + '&auto=format&fit=crop' });
                  res.end();
                  return;
                }
                res.setHeader('Content-Type', imageRes.headers['content-type'] || 'image/jpeg');
                res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
                imageRes.pipe(res);
              }).on('error', (e) => {
                console.error("[IMAGE PROXY ERROR]:", e);
                res.writeHead(302, { Location: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=' + width + '&h=' + height + '&auto=format&fit=crop' });
                res.end();
              });
            }, delayMs);
          } catch (e) {
            console.error("[IMAGE PROXY ERROR]:", e);
            res.writeHead(302, { Location: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1080&h=1350&auto=format&fit=crop' });
            res.end();
          }
        } else {
          next();
        }
      });
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    osintProxy(),
  ],
  server: {
    allowedHosts: true,
    proxy: {
      '/api/openai': {
        target: 'https://api.openai.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/openai/, '')
      },
      '/api/anthropic': {
        target: 'https://api.anthropic.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/anthropic/, '')
      }
    }
  }
})
