import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { BookOpen, Target, Clock, Award, CheckCircle2, Play, ChevronRight, Calendar, Zap, BarChart3, TrendingUp } from 'lucide-react';
import { useState } from 'react';

const learningModules = [
  {
    id: 1,
    title: 'AI教学方法论',
    duration: '12课时',
    progress: 65,
    level: '进阶',
    image: 'https://picsum.photos/seed/learning1/600/400',
    description: '掌握AI辅助教学的核心方法和技巧',
  },
  {
    id: 2,
    title: '课程设计与开发',
    duration: '8课时',
    progress: 40,
    level: '基础',
    image: 'https://picsum.photos/seed/learning2/600/400',
    description: '设计高质量的在线课程内容',
  },
  {
    id: 3,
    title: '学生心理辅导',
    duration: '10课时',
    progress: 80,
    level: '高级',
    image: 'https://picsum.photos/seed/learning3/600/400',
    description: '学习如何与学生进行有效沟通',
  },
  {
    id: 4,
    title: '数据分析与评估',
    duration: '6课时',
    progress: 25,
    level: '基础',
    image: 'https://picsum.photos/seed/learning4/600/400',
    description: '利用数据优化教学效果',
  },
];

const weeklyExercises = [
  { day: '周一', title: '数学基础测试', score: 50, completed: true },
  { day: '周二', title: '英语阅读理解', score: 60, completed: false },
  { day: '周三', title: '物理实验操作', score: 80, completed: false },
  { day: '周四', title: '编程逻辑练习', score: 100, completed: false },
  { day: '周五', title: '语文写作训练', score: 70, completed: false },
  { day: '周六', title: '综合能力测评', score: 150, completed: false },
  { day: '周日', title: '学习反思总结', score: 30, completed: false },
];

const exerciseCategories = [
  { id: 1, name: '数学', count: 120, totalScore: 6000, icon: Target },
  { id: 2, name: '英语', count: 95, totalScore: 4750, icon: BookOpen },
  { id: 3, name: '物理', count: 68, totalScore: 3400, icon: Zap },
  { id: 4, name: '编程', count: 82, totalScore: 4100, icon: BarChart3 },
];

export default function Function() {
  const [activeTab, setActiveTab] = useState('week');

  const totalWeeklyScore = weeklyExercises.reduce((sum, item) => sum + item.score, 0);
  const completedScore = weeklyExercises.filter(item => item.completed).reduce((sum, item) => sum + item.score, 0);
  const completionRate = Math.round((completedScore / totalWeeklyScore) * 100);

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />

      <main className="pt-20 pb-24">
        <section className="py-12">
          <div className="container mx-auto px-6">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              <span className="gradient-text">功能</span>中心
            </h1>
            <p className="text-dark-300 text-lg">提升自我，高效学习</p>
          </div>
        </section>

        <section className="py-8">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-gradient-to-br from-primary-500/20 to-primary-600/10 rounded-3xl p-8 border border-primary-500/30">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="font-display text-2xl font-bold text-white">老师自律学习</h2>
                      <p className="text-dark-300 text-sm">持续提升专业能力，成为更好的教育者</p>
                    </div>
                  </div>
                  <button className="flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors text-sm font-medium">
                    全部课程
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {learningModules.map((module) => (
                    <div
                      key={module.id}
                      className="group glass-card rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-500"
                    >
                      <div className="relative h-36 overflow-hidden">
                        <img
                          src={module.image}
                          alt={module.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-dark-900/40 to-transparent" />
                        <span className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium ${
                          module.level === '基础' ? 'bg-green-500/90 text-white' :
                          module.level === '进阶' ? 'bg-blue-500/90 text-white' :
                          'bg-purple-500/90 text-white'
                        }`}>
                          {module.level}
                        </span>
                      </div>
                      <div className="p-5">
                        <h3 className="font-display text-lg font-semibold text-white mb-2 group-hover:text-primary-400 transition-colors">
                          {module.title}
                        </h3>
                        <p className="text-dark-400 text-sm mb-4 line-clamp-2">
                          {module.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1 text-dark-400 text-sm">
                              <Clock className="w-4 h-4" />
                              {module.duration}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-primary-400 text-sm font-medium">{module.progress}%</span>
                            <button className="px-4 py-2 bg-primary-500/20 text-primary-400 rounded-lg text-sm font-medium hover:bg-primary-500/30 transition-colors flex items-center gap-1">
                              <Play className="w-3 h-3" />
                              继续学习
                            </button>
                          </div>
                        </div>
                        <div className="mt-4 h-1.5 bg-dark-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full transition-all duration-500"
                            style={{ width: `${module.progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: '已完成课程', value: '12' },
                    { label: '学习时长', value: '86小时' },
                    { label: '获得证书', value: '5' },
                    { label: '学习积分', value: '3,200' },
                  ].map((stat, index) => (
                    <div key={index} className="glass-card rounded-xl p-4 text-center">
                      <div className="font-display text-2xl font-bold gradient-text mb-1">{stat.value}</div>
                      <div className="text-dark-400 text-xs">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 rounded-3xl p-6 border border-blue-500/30">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                      <Target className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="font-display text-xl font-bold text-white">练习中心</h2>
                      <p className="text-dark-400 text-xs">每日习题，积少成多</p>
                    </div>
                  </div>

                  <div className="flex gap-2 mb-6 bg-dark-800/50 rounded-xl p-1">
                    <button
                      onClick={() => setActiveTab('week')}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                        activeTab === 'week' ? 'bg-primary-500 text-white' : 'text-dark-400 hover:text-white'
                      }`}
                    >
                      本周计划
                    </button>
                    <button
                      onClick={() => setActiveTab('category')}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                        activeTab === 'category' ? 'bg-primary-500 text-white' : 'text-dark-400 hover:text-white'
                      }`}
                    >
                      分类练习
                    </button>
                  </div>

                  {activeTab === 'week' ? (
                    <div className="space-y-4">
                      <div className="bg-dark-800/30 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-dark-300 text-sm">本周进度</span>
                          <span className="text-primary-400 text-sm font-medium">{completionRate}%</span>
                        </div>
                        <div className="h-3 bg-dark-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-primary-400 to-primary-600 rounded-full transition-all duration-500"
                            style={{ width: `${completionRate}%` }}
                          />
                        </div>
                        <div className="flex justify-between mt-3 text-xs">
                          <span className="text-dark-500">已完成: {completedScore}分</span>
                          <span className="text-primary-400">本周目标: {totalWeeklyScore}分</span>
                        </div>
                      </div>

                      <div className="space-y-3">
                        {weeklyExercises.map((exercise) => (
                          <div
                            key={exercise.day}
                            className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
                              exercise.completed ? 'bg-green-500/10 border border-green-500/20' : 'hover:bg-dark-800/50'
                            }`}
                          >
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                              exercise.completed ? 'bg-green-500/20 text-green-400' : 'bg-dark-700 text-dark-400'
                            }`}>
                              {exercise.completed ? <CheckCircle2 className="w-4 h-4" /> : <span className="text-xs font-medium">{exercise.day}</span>}
                            </div>
                            <div className="flex-1 min-w-0">
                              <span className={`text-sm font-medium truncate ${exercise.completed ? 'text-green-400' : 'text-white'}`}>
                                {exercise.title}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="flex items-center gap-1 text-primary-400 text-sm">
                                <Award className="w-3 h-3" />
                                {exercise.score}
                              </span>
                              {!exercise.completed && (
                                <button className="w-8 h-8 rounded-lg bg-primary-500/20 text-primary-400 flex items-center justify-center hover:bg-primary-500/30 transition-colors">
                                  <ChevronRight className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {exerciseCategories.map((category) => (
                        <div
                          key={category.id}
                          className="p-4 rounded-xl glass-card hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300 cursor-pointer"
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                              <category.icon className="w-6 h-6 text-white" />
                            </div>
                            <div className="flex-1">
                              <div className="text-white font-semibold">{category.name}</div>
                              <div className="flex items-center gap-4 mt-1 text-dark-400 text-xs">
                                <span>{category.count}道题目</span>
                                <span className="text-primary-400">累计 {category.totalScore} 积分</span>
                              </div>
                            </div>
                            <ChevronRight className="w-5 h-5 text-dark-500" />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="bg-gradient-to-br from-amber-500/20 to-amber-600/10 rounded-3xl p-6 border border-amber-500/30">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">本周积分统计</h3>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="font-display text-4xl font-bold gradient-text mb-2">{completedScore}</div>
                    <div className="text-dark-400 text-sm">已获得积分</div>
                    <div className="mt-4 flex justify-center gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-amber-400">{totalWeeklyScore}</div>
                        <div className="text-dark-500 text-xs">本周目标</div>
                      </div>
                      <div className="w-px bg-dark-700" />
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-400">{totalWeeklyScore - completedScore}</div>
                        <div className="text-dark-500 text-xs">剩余可获得</div>
                      </div>
                    </div>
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
