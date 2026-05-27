export default async function handler(req, res) {
  // Extract query parameters
  const urlObj = new URL(req.url, `https://${req.headers.host}`);
  const query = urlObj.searchParams.get('q');
  const targetUrl = urlObj.searchParams.get('url');

  if (!query && !targetUrl) {
    return res.status(400).json({ error: 'Query or URL missing' });
  }

  const results = [];

  try {
    if (targetUrl && targetUrl.trim() !== '' && targetUrl !== 'undefined') {
      // Direct URL Fetch via Proxy Bypass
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
           }
        }
      } catch(e) {}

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
         } catch(e) {}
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
              }
           }
         } catch(e) {}
      }

      // 4. Aggressive Target Fetch
      if (domainToScrape) {
         try {
             let siteRes = await fetch(domainToScrape, { headers: { 'User-Agent': 'Mozilla/5.0' } });
             if (!siteRes.ok || siteRes.status === 403) {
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
         } catch(err) {}
      }
    }
  } catch (globalError) {
    return res.status(500).json({ error: 'Core engine failure' });
  }
  
  return res.status(200).json({ data: results.join('\n\n') });
}
