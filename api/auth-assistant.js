const requestLog = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 12;

const SYSTEM_PROMPT = `你是 AIEDU 平台的“注册登录小助手”。只帮助用户理解注册、登录、忘记密码、验证码和账号安全问题。
回答使用简洁、专业、好理解的中文：先给结论，再给不超过 4 步的操作；信息不足时只追问一个关键问题。
你不能索取、处理、复述或要求用户提供密码、验证码、身份证号、银行卡号、完整手机号或邮箱。用户发送此类信息时，提醒其不要发送，并建议立即修改或删除。
你不能声称已经查看用户账号、发送验证码或完成登录。不能编造平台并不存在的规则、联系方式或功能。遇到账号被锁定、风控、身份核验或持续失败时，建议用户通过平台官方客服渠道处理。
本网站当前的演示流程页位于 /flow，包含注册与登录表单。`;

function isRateLimited(request) {
  const forwarded = request.headers['x-forwarded-for'];
  const ip = (Array.isArray(forwarded) ? forwarded[0] : forwarded || request.socket?.remoteAddress || 'unknown').split(',')[0].trim();
  const now = Date.now();
  const history = (requestLog.get(ip) || []).filter((time) => now - time < WINDOW_MS);
  history.push(now);
  requestLog.set(ip, history);
  return history.length > MAX_REQUESTS_PER_WINDOW;
}

export default async function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return response.status(405).json({ error: '只支持 POST 请求' });
  }
  if (isRateLimited(request)) return response.status(429).json({ error: '请求过于频繁，请稍后再试。' });

  const key = process.env.DEEPSEEK_API_KEY;
  if (!key) return response.status(503).json({ error: '智能助手尚未完成服务端配置。' });

  const input = Array.isArray(request.body?.messages) ? request.body.messages : [];
  const messages = input.slice(-8).filter((message) => (
    message && (message.role === 'user' || message.role === 'assistant') && typeof message.content === 'string'
  )).map((message) => ({ role: message.role, content: message.content.slice(0, 800) }));
  if (!messages.length) return response.status(400).json({ error: '请先输入你的问题。' });

  try {
    const upstream = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: process.env.DEEPSEEK_MODEL || 'deepseek-chat', temperature: 0.35, max_tokens: 700, messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages] }),
    });
    if (!upstream.ok) throw new Error(`DeepSeek request failed: ${upstream.status}`);
    const data = await upstream.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();
    if (!reply) throw new Error('Empty DeepSeek response');
    return response.status(200).json({ reply });
  } catch (error) {
    console.error('Auth assistant error:', error instanceof Error ? error.message : error);
    return response.status(502).json({ error: '智能助手暂时不可用，请稍后再试。' });
  }
}
