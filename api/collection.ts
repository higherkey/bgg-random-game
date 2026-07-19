import { XMLParser } from 'fast-xml-parser';

// In-memory cache for the MVP (Note: survives as long as the lambda is warm)
const cache = new Map<string, { data: any; timestamp: number }>();
const CACHE_TTL = 1000 * 60 * 60 * 24; // 24 hours

export default async function handler(req: any, res: any) {
  const { username } = req.query;

  if (!username) {
    return res.status(400).json({ error: 'Username is required' });
  }

  // 1. Check Cache
  const cached = cache.get(username);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return res.status(200).json(cached.data);
  }

  try {
    // 2. Fetch from BGG
    const bggUrl = `https://boardgamegeek.com/xmlapi2/collection?username=${encodeURIComponent(username)}&own=1&stats=1`;
    const response = await fetch(bggUrl, {
      headers: {
        'User-Agent': 'BGG-Random-Game-Proxy/1.0',
      },
    });

    // 3. Handle Asynchronous Processing (202 Accepted)
    if (response.status === 202) {
      return res.status(202).json({
        status: 'processing',
        message: 'BGG is generating your collection. Please try again in a few seconds.',
      });
    }

    if (!response.ok) {
      if (response.status === 429) {
        return res.status(429).json({ error: 'BGG API rate limit exceeded. Please wait a moment.' });
      }
      return res.status(response.status).json({ error: `BGG API responded with ${response.status}` });
    }

    const xmlData = await response.text();

    // 4. Parse XML
    const parser = new XMLParser({
      ignoreAttributes: false,
      attributeNamePrefix: '@_',
    });
    const jsonObj = parser.parse(xmlData);

    // Handle BGG Errors (e.g., invalid username)
    if (jsonObj.errors && jsonObj.errors.error) {
      return res.status(404).json({ error: jsonObj.errors.error.message || 'Collection not found' });
    }

    const items = jsonObj.items?.item;
    if (!items) {
      return res.status(200).json([]);
    }

    // 5. Normalize Data
    const games = (Array.isArray(items) ? items : [items]).map((item: any) => ({
      id: item['@_objectid'],
      name: item.name['#text'] || item.name,
      thumbnail: item.thumbnail,
      image: item.image,
      minPlayers: parseInt(item.stats['@_minplayers']),
      maxPlayers: parseInt(item.stats['@_maxplayers']),
      playTime: parseInt(item.stats['@_playingtime']),
      weight: parseFloat(item.stats.rating.average['@_value']) || 0, // Note: collection weight is tricky, average rating used as placeholder if weight missing
    }));

    // 6. Cache and Return
    cache.set(username, { data: games, timestamp: Date.now() });
    return res.status(200).json(games);

  } catch (error: any) {
    console.error('Proxy Error:', error);
    return res.status(500).json({ error: 'Internal Server Error', details: error.message });
  }
}
