import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { UserPlus, Target, Trophy, LogIn, GraduationCap, BookOpen, Mail, Lock, Eye, EyeOff, ChevronRight, CheckCircle2, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const steps = [
  {
    icon: UserPlus,
    step: '01',
    title: '注册账号',
    description: '只需几分钟，创建你的专属学习账号。支持多种注册方式，简单快捷。',
  },
  {
    icon: Target,
    step: '02',
    title: '定制学习计划',
    description: 'AI智能分析你的学习目标和水平，为你量身定制最适合的学习路径。',
  },
  {
    icon: Trophy,
    step: '03',
    title: '开始学习之旅',
    description: '跟随AI老师的引导，随时随地学习，见证自己的成长和进步。',
  },
];

const teacherOptions = [
  { id: 1, name: '王老师', subject: '数学', avatar: 'W', rating: 4.9, experience: '10年', students: '3200+' },
  { id: 2, name: '李老师', subject: '英语', avatar: 'L', rating: 4.8, experience: '8年', students: '2800+' },
  { id: 3, name: '张老师', subject: '编程', avatar: 'Z', rating: 4.9, experience: '6年', students: '2100+' },
  { id: 4, name: '刘老师', subject: '物理', avatar: 'L', rating: 4.7, experience: '12年', students: '1800+' },
];

const learningPaths = [
  { id: 1, title: '数学基础', progress: 75, duration: '20课时', lessons: 15, image: 'https://picsum.photos/seed/math/600/400' },
  { id: 2, title: '英语进阶', progress: 40, duration: '25课时', lessons: 20, image: 'https://picsum.photos/seed/english/600/400' },
  { id: 3, title: '编程入门', progress: 25, duration: '30课时', lessons: 24, image: 'https://picsum.photos/seed/coding/600/400' },
  { id: 4, title: '物理实验', progress: 60, duration: '18课时', lessons: 12, image: 'https://picsum.photos/seed/physics/600/400' },
];

export default function FlowPage() {
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />

      <main className="pt-20 pb-24">
        <section className="py-12">
          <div className="container mx-auto px-6">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              <span className="gradient-text">使用流程</span>
            </h1>
            <p className="text-dark-300 text-lg">三步开启你的学习之旅</p>
          </div>
        </section>

        <section className="py-8">
          <div className="container mx-auto px-6">
            <div className="relative mb-20">
              <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary-500/20 via-primary-500/50 to-primary-500/20 -translate-y-1/2" />
              
              <div className="grid md:grid-cols-3 gap-8">
                {steps.map((step, index) => (
                  <div key={index} className="relative group">
                    <div className="hidden lg:flex absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 items-center justify-center z-10 shadow-lg shadow-primary-500/30">
                      <div className="w-2 h-2 rounded-full bg-white" />
                    </div>
                    
                    <div className="glass-card rounded-2xl p-8 text-center hover:bg-dark-800/80 transition-all duration-500 hover:shadow-xl hover:shadow-primary-500/10 group-hover:-translate-y-2">
                      <div className="relative mb-6">
                        <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-primary-500/20 to-primary-600/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <step.icon className="w-10 h-10 text-primary-400" />
                        </div>
                        <span className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center font-display text-sm font-bold text-white shadow-lg">
                          {step.step}
                        </span>
                      </div>
                      
                      <h3 className="font-display text-xl font-semibold text-white mb-3">
                        {step.title}
                      </h3>
                      
                      <p className="text-dark-400 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <div className="space-y-8">
                <div id="register-section" className="bg-gradient-to-br from-primary-500/20 to-primary-600/10 rounded-3xl p-8 border border-primary-500/30">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                      <UserPlus className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="font-display text-2xl font-bold text-white">注册</h2>
                      <p className="text-dark-300 text-sm">创建新账户，开始学习之旅</p>
                    </div>
                  </div>

                  <form className="space-y-5">
                    <div>
                      <label className="block text-dark-300 text-sm font-medium mb-2">用户名</label>
                      <div className="relative">
                        <UserPlus className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500" />
                        <input
                          type="text"
                          placeholder="请输入用户名"
                          className="w-full pl-12 pr-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-dark-300 text-sm font-medium mb-2">邮箱地址</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500" />
                        <input
                          type="email"
                          placeholder="请输入邮箱"
                          className="w-full pl-12 pr-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-dark-300 text-sm font-medium mb-2">密码</label>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500" />
                        <input
                          type={showRegisterPassword ? 'text' : 'password'}
                          placeholder="请输入密码"
                          className="w-full pl-12 pr-12 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowRegisterPassword(!showRegisterPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-500 hover:text-primary-400 transition-colors"
                        >
                          {showRegisterPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" id="agree" className="w-4 h-4 rounded bg-dark-800 border-dark-600 text-primary-500 focus:ring-primary-500" />
                      <label htmlFor="agree" className="text-dark-400 text-sm">我已阅读并同意服务条款和隐私政策</label>
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-medium hover:from-green-600 hover:to-green-700 transition-all flex items-center justify-center gap-2"
                    >
                      立即注册
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </form>

                  <div className="mt-6 flex items-center justify-center gap-4">
                    <span className="text-dark-500 text-sm">已有账户？</span>
                    <a href="#login-section" className="text-primary-400 hover:text-primary-300 text-sm font-medium">立即登录</a>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 rounded-3xl p-8 border border-blue-500/30">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                      <GraduationCap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="font-display text-2xl font-bold text-white">选择造师</h2>
                      <p className="text-dark-300 text-sm">选择专属AI老师，定制学习方案</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {teacherOptions.map((teacher) => (
                      <div
                        key={teacher.id}
                        onClick={() => setSelectedTeacher(teacher.id)}
                        className={`p-4 rounded-xl cursor-pointer transition-all duration-300 ${
                          selectedTeacher === teacher.id
                            ? 'bg-primary-500/20 border-2 border-primary-500'
                            : 'glass-card hover:shadow-lg hover:shadow-blue-500/10 border border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-display text-lg font-bold ${
                            selectedTeacher === teacher.id
                              ? 'bg-gradient-to-br from-primary-400 to-primary-600'
                              : 'bg-gradient-to-br from-blue-400 to-blue-600'
                          }`}>
                            {teacher.avatar}
                          </div>
                          <div className="flex-1">
                            <div className="text-white font-semibold">{teacher.name}</div>
                            <div className="text-dark-400 text-xs">{teacher.subject}</div>
                          </div>
                          {selectedTeacher === teacher.id && (
                            <CheckCircle2 className="w-5 h-5 text-primary-400" />
                          )}
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-dark-500">{teacher.experience}经验</span>
                          <span className="text-dark-500">{teacher.students}学员</span>
                          <span className="flex items-center gap-1 text-yellow-400">
                            <GraduationCap className="w-3 h-3" />
                            {teacher.rating}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {selectedTeacher && (
                    <button className="w-full mt-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-medium hover:from-blue-600 hover:to-blue-700 transition-all flex items-center justify-center gap-2">
                      确认选择
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-8">
                <div id="login-section" className="bg-gradient-to-br from-amber-500/20 to-amber-600/10 rounded-3xl p-8 border border-amber-500/30">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                      <LogIn className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="font-display text-2xl font-bold text-white">登录</h2>
                      <p className="text-dark-300 text-sm">欢迎回来，继续学习</p>
                    </div>
                  </div>

                  <form className="space-y-5">
                    <div>
                      <label className="block text-dark-300 text-sm font-medium mb-2">邮箱地址</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500" />
                        <input
                          type="email"
                          placeholder="请输入邮箱"
                          className="w-full pl-12 pr-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-dark-300 text-sm font-medium mb-2">密码</label>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500" />
                        <input
                          type={showLoginPassword ? 'text' : 'password'}
                          placeholder="请输入密码"
                          className="w-full pl-12 pr-12 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowLoginPassword(!showLoginPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-500 hover:text-amber-400 transition-colors"
                        >
                          {showLoginPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <input type="checkbox" id="remember" className="w-4 h-4 rounded bg-dark-800 border-dark-600 text-amber-500 focus:ring-amber-500" />
                        <label htmlFor="remember" className="text-dark-400 text-sm">记住我</label>
                      </div>
                      <a href="#" className="text-dark-400 hover:text-amber-400 text-sm">忘记密码？</a>
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl font-medium hover:from-amber-600 hover:to-amber-700 transition-all flex items-center justify-center gap-2"
                    >
                      立即登录
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </form>

                  <div className="mt-6 pt-6 border-t border-dark-700">
                    <div className="text-center text-dark-400 text-sm mb-4">或者使用以下方式登录</div>
                    <div className="flex justify-center gap-4">
                      <button className="w-12 h-12 rounded-xl bg-dark-800/50 flex items-center justify-center text-dark-400 hover:text-blue-400 hover:bg-dark-800 transition-all">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        </svg>
                      </button>
                      <button className="w-12 h-12 rounded-xl bg-dark-800/50 flex items-center justify-center text-dark-400 hover:text-green-400 hover:bg-dark-800 transition-all">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.341-3.369-1.341-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.92.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                        </svg>
                      </button>
                      <button className="w-12 h-12 rounded-xl bg-dark-800/50 flex items-center justify-center text-dark-400 hover:text-red-400 hover:bg-dark-800 transition-all">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M20.283 10.356h-8.327v3.451h4.792c-.446 2.193-2.313 3.453-4.792 3.453a5.27 5.27 0 01-5.279-5.28 5.27 5.27 0 015.279-5.279c1.259 0 2.397.447 3.29 1.178l2.6-2.599c-1.584-1.381-3.615-2.233-5.89-2.233a8.908 8.908 0 00-8.934 8.934 8.907 8.907 0 008.934 8.934c4.467 0 8.529-3.249 8.529-8.934 0-.528-.081-1.097-.202-1.625z"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 rounded-3xl p-8 border border-emerald-500/30">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
                        <BookOpen className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h2 className="font-display text-2xl font-bold text-white">学习</h2>
                        <p className="text-dark-300 text-sm">继续您的学习之旅</p>
                      </div>
                    </div>
                    <button className="text-emerald-400 hover:text-emerald-300 text-sm font-medium flex items-center gap-1">
                      全部课程
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-4">
                    {learningPaths.map((path) => (
                      <div
                        key={path.id}
                        className="group glass-card rounded-xl overflow-hidden hover:shadow-xl hover:shadow-emerald-500/10 transition-all duration-500"
                      >
                        <div className="flex">
                          <div className="relative w-32 h-24 flex-shrink-0">
                            <img
                              src={path.image}
                              alt={path.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-dark-900/60" />
                          </div>
                          <div className="p-4 flex flex-col justify-between flex-1">
                            <div>
                              <h3 className="font-display text-lg font-semibold text-white group-hover:text-emerald-400 transition-colors">
                                {path.title}
                              </h3>
                              <div className="flex items-center gap-4 mt-2 text-dark-400 text-sm">
                                <span className="flex items-center gap-1">
                                  <BookOpen className="w-4 h-4" />
                                  {path.lessons}节课
                                </span>
                                <span>{path.duration}</span>
                              </div>
                            </div>
                            <div className="flex items-center justify-between mt-3">
                              <div className="flex-1 mr-4">
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-dark-400 text-xs">学习进度</span>
                                  <span className="text-emerald-400 text-xs font-medium">{path.progress}%</span>
                                </div>
                                <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full transition-all duration-500"
                                    style={{ width: `${path.progress}%` }}
                                  />
                                </div>
                              </div>
                              <button className="px-4 py-2 bg-emerald-500/20 text-emerald-400 rounded-lg text-sm font-medium hover:bg-emerald-500/30 transition-colors flex items-center gap-1">
                                继续学习
                                <ArrowRight className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
