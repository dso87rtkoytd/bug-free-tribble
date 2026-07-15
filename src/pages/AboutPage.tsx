import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Users, Globe, Award, Target, ArrowRight, Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

const teamMembers = [
  { id: 1, name: '张伟', role: '创始人 & CEO', avatar: 'ZW', description: '前Google工程师，10年AI研发经验' },
  { id: 2, name: '李娜', role: 'CTO', avatar: 'LN', description: '前华为技术专家，深度学习领域专家' },
  { id: 3, name: '王磊', role: '产品总监', avatar: 'WL', description: '15年教育行业产品经验' },
  { id: 4, name: '刘芳', role: '运营总监', avatar: 'LF', description: '知名教育平台运营负责人' },
];

const stats = [
  { icon: Users, value: '50万+', label: '注册用户' },
  { icon: Globe, value: '200+', label: '合作院校' },
  { icon: Award, value: '50+', label: '行业奖项' },
  { icon: Target, value: '99%', label: '用户满意度' },
];

export default function AboutPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('感谢您的留言，我们会尽快回复！');
  };

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />

      <main className="pt-20 pb-24">
        <section className="py-12">
          <div className="container mx-auto px-6">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              <span className="gradient-text">关于</span>我们
            </h1>
            <p className="text-dark-300 text-lg">了解AIEDU的故事和使命</p>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block px-4 py-2 rounded-full glass-card text-primary-400 text-sm font-medium mb-6">
                  我们的使命
                </span>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-6">
                  让每个学生都能获得<br />
                  <span className="gradient-text">最优质的教育</span>
                </h2>
                <p className="text-dark-300 leading-relaxed mb-6">
                  AIEDU致力于通过人工智能技术，解决传统教育中真人老师的种种缺陷。我们相信，每个学生都应该享受到个性化、全天候、无偏见的优质教育。
                </p>
                <p className="text-dark-300 leading-relaxed">
                  我们的AI老师能够24/7全天候教学，根据每个学生的学习进度和特点定制个性化学习路径，拥有无限的知识储备，并且始终保持客观公正的教学态度。
                </p>
                <button className="mt-8 px-8 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-primary-500/30 transform hover:scale-105 transition-all duration-300 flex items-center gap-2">
                  了解更多
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
              <div className="relative">
                <div className="w-full aspect-square rounded-3xl overflow-hidden">
                  <img
                    src="https://picsum.photos/seed/about/800/800"
                    alt="AIEDU团队"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 glass-card rounded-2xl p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                      <Users className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <div className="font-display text-2xl font-bold text-white">50万+</div>
                      <div className="text-dark-400 text-sm">注册用户</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 bg-dark-950">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="glass-card rounded-xl p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-primary-500/20 to-primary-600/20 flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-primary-400" />
                  </div>
                  <div className="font-display text-2xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-dark-400 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-2 rounded-full glass-card text-primary-400 text-sm font-medium mb-4">
                核心团队
              </span>
              <h2 className="font-display text-3xl font-bold text-white mb-4">我们的团队</h2>
              <p className="text-dark-300">来自顶尖科技公司和教育行业的专家团队</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {teamMembers.map((member) => (
                <div key={member.id} className="glass-card rounded-2xl p-6 text-center hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-500 group">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-display text-xl font-bold group-hover:scale-110 transition-transform duration-300">
                    {member.avatar}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white mb-2">{member.name}</h3>
                  <p className="text-primary-400 text-sm mb-3">{member.role}</p>
                  <p className="text-dark-400 text-xs">{member.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-dark-950">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <span className="inline-block px-4 py-2 rounded-full glass-card text-primary-400 text-sm font-medium mb-6">
                  联系方式
                </span>
                <h2 className="font-display text-3xl font-bold text-white mb-6">联系我们</h2>
                <p className="text-dark-300 mb-8">
                  如有任何问题或合作意向，欢迎随时联系我们。我们期待与您交流！
                </p>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-primary-400" />
                    </div>
                    <div>
                      <div className="text-dark-200 font-medium">邮箱</div>
                      <div className="text-dark-400">support@aiedu.com</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-primary-400" />
                    </div>
                    <div>
                      <div className="text-dark-200 font-medium">电话</div>
                      <div className="text-dark-400">400-123-4567</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-primary-400" />
                    </div>
                    <div>
                      <div className="text-dark-200 font-medium">地址</div>
                      <div className="text-dark-400">北京市海淀区中关村科技园</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="glass-card rounded-2xl p-8">
                <h3 className="font-display text-xl font-bold text-white mb-6">发送消息</h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-dark-300 text-sm font-medium mb-2">姓名</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="请输入您的姓名"
                      className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-dark-300 text-sm font-medium mb-2">邮箱</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="请输入您的邮箱"
                      className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-dark-300 text-sm font-medium mb-2">消息内容</label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={4}
                      placeholder="请输入您的消息"
                      className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-primary-500/30 transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    发送消息
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
