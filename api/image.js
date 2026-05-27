export default async function handler(req, res) {
  const urlObj = new URL(req.url, `https://${req.headers.host}`);
  const prompt = urlObj.searchParams.get('prompt') || 'placeholder';
  const width = urlObj.searchParams.get('width') || '1080';
  const height = urlObj.searchParams.get('height') || '1350';
  
  const targetUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=${width}&height=${height}&model=turbo&nologo=true&seed=${Math.floor(Math.random() * 1000000)}`;

  try {
    const imageRes = await fetch(targetUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
    });

    if (!imageRes.ok) {
      return res.redirect(302, `https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=${width}&h=${height}&auto=format&fit=crop`);
    }

    const buffer = await imageRes.arrayBuffer();
    const contentType = imageRes.headers.get('content-type') || 'image/jpeg';

    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    return res.status(200).send(Buffer.from(buffer));
  } catch (e) {
    return res.redirect(302, `https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=${width}&h=${height}&auto=format&fit=crop`);
  }
}
