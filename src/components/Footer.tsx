import { Sparkles, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const footerLinks = {
    产品: ['功能介绍', '定价方案', '学习课程', '学员作品'],
    公司: ['关于我们', '团队介绍', '招聘信息', '合作伙伴'],
    支持: ['帮助中心', '常见问题', '联系客服', '意见反馈'],
    法律: ['用户协议', '隐私政策', '服务条款', '版权声明'],
  };

  return (
    <footer className="bg-dark-900 border-t border-dark-800">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12">
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-display text-xl font-bold gradient-text">AIEDU</span>
            </a>
            
            <p className="text-dark-400 mb-6 max-w-sm">
              通过AI技术解决真人老师的所有缺陷，为全年龄段用户提供优质、个性化的教育服务。
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-dark-400">
                <Mail className="w-4 h-4 text-primary-400" />
                <span>contact@aiedu.com</span>
              </div>
              <div className="flex items-center gap-3 text-dark-400">
                <Phone className="w-4 h-4 text-primary-400" />
                <span>400-123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-dark-400">
                <MapPin className="w-4 h-4 text-primary-400" />
                <span>北京市海淀区中关村科技园</span>
              </div>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-white mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-dark-400 hover:text-primary-400 transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-dark-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-dark-500 text-sm">
            2024 AIEDU. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-dark-400 hover:text-primary-400 transition-colors text-sm">
              用户协议
            </a>
            <a href="#" className="text-dark-400 hover:text-primary-400 transition-colors text-sm">
              隐私政策
            </a>
            <a href="#" className="text-dark-400 hover:text-primary-400 transition-colors text-sm">
              Cookie设置
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
