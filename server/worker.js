/**
 * Cloudflare Worker for Idrok.uz Video Streaming Proxy
 * Bu skript Cloudflare Workers'da ishga tushiriladi.
 */

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    
    // Auth tekshirish (Masalan, request URL yoki header orqali JWT token tekshirish mumkin)
    const token = request.headers.get('Authorization');
    // if (!isValidToken(token)) return new Response('Unauthorized', { status: 401 });

    const match = url.pathname.match(/^\/video\/(.+)$/);
    if (!match) return new Response('Not found', { status: 404 });
    const lessonId = match[1];

    // 1. Supabase'dan file_id ni olish (Mocked)
    // const { data } = await supabase.from('lessons').select('tg_file_id').eq('id', lessonId).single();
    const fileId = "tg_file_id_mock_12345";
    
    let filePath = await env.FILE_CACHE.get(fileId);
    
    if (!filePath) {
      // 2. Telegram Bot API dan file_path olish
      const tgFileRes = await fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/getFile?file_id=${fileId}`);
      const tgFileData = await tgFileRes.json();
      filePath = tgFileData.result.file_path;
      
      // 1 soat keshlash (KV)
      await env.FILE_CACHE.put(fileId, filePath, { expirationTtl: 3600 });
    }

    // 3. Telegram orqali stream oqimini ochish (Range request qo'llab-quvvatlash uchun proxy)
    const streamUrl = `https://api.telegram.org/file/bot${env.TG_BOT_TOKEN}/${filePath}`;
    
    const tgRequest = new Request(streamUrl, {
      method: request.method,
      headers: request.headers
    });
    
    const response = await fetch(tgRequest);
    
    // 4. Response Headers
    const newHeaders = new Headers(response.headers);
    newHeaders.set('Content-Type', 'video/mp4');
    newHeaders.set('Accept-Ranges', 'bytes');
    newHeaders.set('Cache-Control', 'private, max-age=3600');
    
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: newHeaders
    });
  }
};
