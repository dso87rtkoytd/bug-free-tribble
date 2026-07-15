import { Clock, Brain, BookOpen, Shield } from 'lucide-react';

const features = [
  {
    icon: Clock,
    title: '24/7全天候教学',
    description: '不受时间限制，随时开始学习。AI老师永远在线，随时解答你的疑问，比真人老师更可靠。',
    color: 'from-primary-500 to-primary-600',
  },
  {
    icon: Brain,
    title: '个性化学习路径',
    description: '根据你的学习进度和能力，AI智能定制专属学习方案，避免一刀切的教学模式。',
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: BookOpen,
    title: '无限知识储备',
    description: '整合全球优质教育资源，涵盖各个领域，比任何一位真人老师的知识储备都要丰富。',
    color: 'from-orange-500 to-orange-600',
  },
  {
    icon: Shield,
    title: '零偏见教学',
    description: 'AI老师不带任何主观偏见，平等对待每一位学习者，确保公平的教育机会。',
    color: 'from-green-500 to-green-600',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-dark-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-900/95 to-dark-900" />
      
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass-card text-primary-400 text-sm font-medium mb-4">
            核心功能
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
            解决真人老师的<span className="gradient-text">所有缺陷</span>
          </h2>
          <p className="text-dark-300 text-lg max-w-2xl mx-auto">
            利用先进的AI技术，我们打造了一个完美的教学系统，彻底解决传统教育的痛点
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative glass-card rounded-2xl p-6 hover:bg-dark-800/80 transition-all duration-500 hover:shadow-xl hover:shadow-primary-500/10 hover:-translate-y-2"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg shadow-black/20 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                
                <h3 className="font-display text-xl font-semibold text-white mb-3">
                  {feature.title}
                </h3>
                
                <p className="text-dark-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.color} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-2xl`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
