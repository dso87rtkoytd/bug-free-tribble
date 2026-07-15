import { FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowRight, Bot, KeyRound, LoaderCircle, LogIn, Send, ShieldCheck, UserPlus, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

type Message = {
  role: 'assistant' | 'user';
  content: string;
};

const welcomeMessage: Message = {
  role: 'assistant',
  content: '你好，我是登录注册小助手。告诉我你卡在哪一步，我会用简单的步骤带你完成。为了保护账号安全，请不要发送密码、验证码或身份证信息。',
};

const quickQuestions = [
  { label: '如何注册账号？', icon: UserPlus, prompt: '我想注册账号，应该怎么操作？' },
  { label: '登录遇到问题', icon: LogIn, prompt: '我无法登录，应该先检查什么？' },
  { label: '忘记密码', icon: KeyRound, prompt: '我忘记密码了，如何找回？' },
  { label: '收不到验证码', icon: ShieldCheck, prompt: '我收不到验证码，应该怎么办？' },
];

const sensitivePattern = /(密码.{0,8}[是为:：]|验证码.{0,8}[是为:：]|\b\d{6}\b)/i;

export default function AuthGuideAssistant() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([welcomeMessage]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [notice, setNotice] = useState('');
  const messageEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  const openFlow = (target: 'register' | 'login') => {
    setIsOpen(false);
    navigate('/flow');
    window.setTimeout(() => document.getElementById(`${target}-section`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
  };

  const sendMessage = async (content: string) => {
    const question = content.trim();
    if (!question || isSending) return;

    if (sensitivePattern.test(question)) {
      setNotice('为保护你的账号，请勿在对话中发送密码或验证码。你可以描述遇到的现象，我来帮你排查。');
      setInput('');
      return;
    }

    setNotice('');
    const updatedMessages = [...messages, { role: 'user' as const, content: question }];
    setMessages(updatedMessages);
    setInput('');
    setIsSending(true);

    try {
      const response = await fetch('/api/auth-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updatedMessages.slice(-8) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || '暂时无法连接服务');
      setMessages((current) => [...current, { role: 'assistant', content: data.reply }]);
    } catch {
      setMessages((current) => [...current, {
        role: 'assistant',
        content: '小助手暂时无法连接。你可以先前往注册或登录页面；若仍无法完成，请联系平台客服并说明报错提示。',
      }]);
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 sm:bottom-7 sm:right-7">
      {isOpen && (
        <section aria-label="注册登录小助手" className="mb-4 flex h-[min(640px,calc(100vh-7rem))] w-[calc(100vw-2.5rem)] max-w-[390px] flex-col overflow-hidden rounded-3xl border border-cyan-200/30 bg-slate-950/95 shadow-2xl shadow-cyan-950/60 backdrop-blur-xl">
          <header className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-cyan-500/20 to-blue-500/15 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-cyan-700 shadow-lg shadow-cyan-400/20">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-white">注册登录小助手</h2>
                <p className="mt-0.5 text-xs text-cyan-100/80">清晰引导，保护你的账号安全</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} aria-label="关闭小助手" className="rounded-xl p-2 text-slate-300 transition hover:bg-white/10 hover:text-white">
              <X className="h-5 w-5" />
            </button>
          </header>

          <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5">
            {messages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <p className={`max-w-[86%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 ${message.role === 'user' ? 'rounded-br-md bg-cyan-500 text-slate-950' : 'rounded-bl-md border border-white/10 bg-slate-800/80 text-slate-100'}`}>
                  {message.content}
                </p>
              </div>
            ))}
            {isSending && <div className="flex items-center gap-2 text-sm text-slate-400"><LoaderCircle className="h-4 w-4 animate-spin" />正在整理建议…</div>}
            <div ref={messageEndRef} />
          </div>

          <div className="border-t border-white/10 bg-slate-900/70 px-4 py-3">
            {messages.length === 1 && (
              <div className="mb-3 flex flex-wrap gap-2">
                {quickQuestions.map(({ label, icon: Icon, prompt }) => (
                  <button key={label} onClick={() => void sendMessage(prompt)} className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/20 bg-cyan-400/5 px-3 py-1.5 text-xs text-cyan-100 transition hover:bg-cyan-400/15">
                    <Icon className="h-3.5 w-3.5" />{label}
                  </button>
                ))}
              </div>
            )}
            {notice && <p className="mb-2 text-xs leading-5 text-amber-200">{notice}</p>}
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input value={input} onChange={(event) => setInput(event.target.value)} maxLength={800} placeholder="描述你遇到的问题…" className="min-w-0 flex-1 rounded-xl border border-white/10 bg-slate-800 px-3 py-2.5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400" />
              <button type="submit" disabled={!input.trim() || isSending} aria-label="发送" className="rounded-xl bg-white p-2.5 text-cyan-700 transition hover:bg-cyan-50 disabled:cursor-not-allowed disabled:opacity-40">
                <Send className="h-5 w-5" />
              </button>
            </form>
            <p className="mt-2 text-[11px] leading-4 text-slate-500">请勿发送密码、验证码或其他敏感信息。</p>
          </div>
        </section>
      )}

      {isOpen && <div className="mb-3 flex justify-end gap-2"><button onClick={() => openFlow('register')} className="rounded-full bg-slate-800 px-3 py-2 text-xs text-white shadow-lg transition hover:bg-slate-700">前往注册 <ArrowRight className="ml-1 inline h-3.5 w-3.5" /></button><button onClick={() => openFlow('login')} className="rounded-full bg-cyan-500 px-3 py-2 text-xs font-medium text-slate-950 shadow-lg shadow-cyan-500/30 transition hover:bg-cyan-400">前往登录 <ArrowRight className="ml-1 inline h-3.5 w-3.5" /></button></div>}
      <button onClick={() => setIsOpen((open) => !open)} aria-label={isOpen ? '收起注册登录小助手' : '打开注册登录小助手'} className="group flex h-14 w-14 items-center justify-center rounded-full border border-white/70 bg-white text-cyan-700 shadow-[0_10px_35px_rgba(8,145,178,0.42)] transition duration-300 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-cyan-300/50">
        {isOpen ? <X className="h-6 w-6" /> : <Bot className="h-7 w-7" />}
        {!isOpen && <span className="absolute -inset-1 -z-10 rounded-full bg-cyan-300/30 assistant-pulse" />}
      </button>
    </div>
  );
}
