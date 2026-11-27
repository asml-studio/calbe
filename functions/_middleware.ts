import { 
  renderServerHtml, 
  generateDynamicSitemap, 
  generateRobotsTxt,
  isBlockedScraperBot,
  isBlockedSensitivePath,
  SUPPORTED_LANGS,
  VALID_TOOLS 
} from '../src/server/seoPrerender';
import { ToolId } from '../src/types';

interface Env {
  GEMINI_API_KEY?: string;
  APP_URL?: string;
  [key: string]: any;
}

interface EventContext {
  request: Request;
  env: Env;
  next: () => Promise<Response>;
}

// Map Cloudflare cf-ipcountry to supported ISO languages (English first, Vietnamese last)
const GEO_COUNTRY_MAP: Record<string, string> = {
  US: 'en', GB: 'en', CA: 'en', AU: 'en', NZ: 'en', IE: 'en', SG: 'en',
  JP: 'ja',
  KR: 'ko',
  CN: 'zh', TW: 'zh', HK: 'zh',
  ES: 'es', MX: 'es', AR: 'es', CO: 'es', CL: 'es', PE: 'es',
  FR: 'fr', BE: 'fr',
  DE: 'de', AT: 'de', CH: 'de',
  BR: 'pt', PT: 'pt',
  RU: 'ru', BY: 'ru', KZ: 'ru',
  ID: 'id',
  TH: 'th',
  IN: 'hi',
  SA: 'ar', AE: 'ar', EG: 'ar', QA: 'ar', KW: 'ar', OM: 'ar',
  IT: 'it',
  NL: 'nl',
  TR: 'tr',
  PL: 'pl',
  MY: 'ms',
  SE: 'sv',
  VN: 'vi'
};

export async function onRequest(context: EventContext): Promise<Response> {
  const { request, env, next } = context;
  const url = new URL(request.url);
  const pathname = url.pathname;

  // Determine base domain from config or current request
  const baseUrl = (env.APP_URL || url.origin).replace(/\/+$/, '');

  // Block sensitive or source dump paths
  if (isBlockedSensitivePath(pathname)) {
    return new Response('403 Forbidden: Access to sensitive or source files is prohibited.', {
      status: 403,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Robots-Tag': 'noindex, nofollow, noarchive, nosnippet, noimageindex, notranslate, noai, noimageai',
      },
    });
  }

  // Block automated data-scraping bots, AI crawlers, SEO scrapers, and site cloners
  const userAgent = request.headers.get('user-agent') || '';
  if (pathname !== '/robots.txt' && pathname !== '/api/health' && isBlockedScraperBot(userAgent)) {
    return new Response('403 Forbidden: Automated data scraping and bot access are prohibited.', {
      status: 403,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Robots-Tag': 'noindex, nofollow, noarchive, nosnippet, noimageindex, notranslate, noai, noimageai',
      },
    });
  }

  // 1. Dynamic Sitemap.xml (180+ international URLs with hreflang)
  if (pathname === '/sitemap.xml') {
    const xml = generateDynamicSitemap(baseUrl);
    return new Response(xml, {
      status: 200,
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=86400, s-maxage=86400',
      },
    });
  }

  // 2. Dynamic Robots.txt
  if (pathname === '/robots.txt') {
    const txt = generateRobotsTxt(baseUrl);
    return new Response(txt, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=86400, s-maxage=86400',
      },
    });
  }

  // 3. Health check API
  if (pathname === '/api/health') {
    return new Response(
      JSON.stringify({
        status: 'ok',
        platform: 'cloudflare-pages',
        timestamp: new Date().toISOString(),
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      }
    );
  }

  // 4. Gemini AI API endpoint for Cloudflare Pages Functions
  if (pathname === '/api/gemini/answer' && request.method === 'POST') {
    try {
      const apiKey = env.GEMINI_API_KEY;
      if (!apiKey) {
        return new Response(
          JSON.stringify({ error: 'GEMINI_API_KEY is not configured on Cloudflare' }),
          { status: 500, headers: { 'Content-Type': 'application/json; charset=utf-8' } }
        );
      }

      const body = (await request.json()) as { 
        prompt?: string; 
        context?: string; 
      };
      const userPrompt = body.prompt;

      if (!userPrompt || typeof userPrompt !== 'string' || !userPrompt.trim()) {
        return new Response(
          JSON.stringify({ error: 'Missing prompt parameter' }),
          { status: 400, headers: { 'Content-Type': 'application/json; charset=utf-8' } }
        );
      }

      const systemInstruction = `You are an expert mathematician and financial calculator assistant for Web Calculator (AC Studio). 
Give concise, clear step-by-step explanations for mathematical, financial, health (BMI), or unit conversion queries. 
Always output clean plain text or simple markdown. Keep answers under 150 words.`;

      const fullPrompt = body.context 
        ? `${systemInstruction}\nContext: ${body.context}\nUser Question: ${userPrompt}`
        : `${systemInstruction}\nUser Question: ${userPrompt}`;

      const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
      const geminiRes = await fetch(geminiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: fullPrompt }] }],
          generationConfig: {
            temperature: 0.2,
            maxOutputTokens: 600,
          },
        }),
      });

      if (!geminiRes.ok) {
        const errorText = await geminiRes.text();
        return new Response(
          JSON.stringify({ error: 'Gemini API Error', details: errorText }),
          { status: 502, headers: { 'Content-Type': 'application/json; charset=utf-8' } }
        );
      }

      const geminiData = (await geminiRes.json()) as any;
      const answer = geminiData.candidates?.[0]?.content?.parts?.[0]?.text || 'No explanation generated.';

      return new Response(
        JSON.stringify({ answer }),
        { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8' } }
      );
    } catch (err: any) {
      return new Response(
        JSON.stringify({ error: 'Internal Server Error', details: err?.message || String(err) }),
        { status: 500, headers: { 'Content-Type': 'application/json; charset=utf-8' } }
      );
    }
  }

  // 5. 301 Permanent Redirects: strip /en prefix & /basic so English lives at root (/ and /:toolId)
  if (pathname === '/en' || pathname === '/en/' || pathname === '/basic' || pathname === '/en/basic') {
    return Response.redirect(new URL('/', request.url).toString(), 301);
  }
  if (pathname.startsWith('/en/')) {
    const stripped = pathname.slice(3); // keeps leading '/'
    const targetPath = stripped === '/basic' ? '/' : (stripped || '/');
    return Response.redirect(new URL(targetPath, request.url).toString(), 301);
  }

  // 6. Server-Side SEO Prerendering for Root English (/, /:toolId) and Localized Routes (/:lang/, /:lang/:toolId)
  const pathParts = pathname.split('/').filter(Boolean);
  let targetLang: string | null = null;
  let targetToolId: ToolId = 'basic';

  if (pathParts.length === 0) {
    // Root '/' defaults directly to English
    targetLang = 'en';
    targetToolId = 'basic';
  } else {
    const seg0 = pathParts[0].toLowerCase();
    const seg1 = pathParts[1]?.toLowerCase();

    if (seg0 !== 'en' && SUPPORTED_LANGS.includes(seg0 as any)) {
      // Non-English localized route (e.g. /ja/, /vi/bmi)
      if (seg1 === 'basic') {
        return Response.redirect(new URL(`/${seg0}/`, request.url).toString(), 301);
      }
      targetLang = seg0;
      targetToolId = (seg1 && VALID_TOOLS.includes(seg1 as any)) ? (seg1 as ToolId) : 'basic';
    } else if (VALID_TOOLS.includes(seg0 as any) && !pathname.includes('.')) {
      // Root-level English tool route (e.g. /bmi, /loan, /ai)
      targetLang = 'en';
      targetToolId = seg0 as ToolId;
    }
  }

  if (targetLang) {
    const response = await next();
    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('text/html')) {
      const templateHtml = await response.text();
      const renderedHtml = renderServerHtml(templateHtml, targetLang as any, targetToolId, baseUrl);

      const newHeaders = new Headers(response.headers);
      newHeaders.set('Content-Type', 'text/html; charset=utf-8');
      newHeaders.set('Cache-Control', 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800');

      return new Response(renderedHtml, {
        status: 200,
        headers: newHeaders,
      });
    }
    return response;
  }

  // Default passthrough to static assets
  return next();
}
