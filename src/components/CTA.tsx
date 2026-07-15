import { ArrowRight, Sparkles } from 'lucide-react';

export default function CTA() {
  return (
    <section id="about" className="py-24 bg-dark-950 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-primary-500/10 via-purple-500/10 to-primary-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8">
            <Sparkles className="w-4 h-4 text-primary-400" />
            <span className="text-sm text-primary-400 font-medium">开启你的学习之旅</span>
          </div>

          <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            准备好打破
            <span className="block gradient-text">教育边界了吗？</span>
          </h2>

          <p className="text-dark-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            加入超过50万学员的行列，体验AI驱动的下一代教育。现在注册，即可获得7天免费试用！
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button className="group w-full sm:w-auto px-10 py-5 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-primary-500/30 transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
              免费开始学习
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-10 py-5 glass-card text-white rounded-xl font-semibold text-lg hover:bg-dark-800/80 transition-all duration-300">
              了解更多
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 text-dark-400 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              <span>无需信用卡</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              <span>随时取消订阅</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              <span>7天免费试用</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
