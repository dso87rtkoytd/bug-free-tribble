import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { TrendingUp, Award, Users, MessageCircle, Trophy, Star, ArrowRight, ChevronRight, Calendar, Gift, Clock, Users2, Heart, BookOpen, Phone } from 'lucide-react';
import { useState } from 'react';

const campaignData = [
  {
    id: 1,
    title: '暑期学习挑战赛',
    participants: '12,580',
    progress: 75,
    tag: '热门',
    image: 'https://picsum.photos/seed/campaign1/800/400',
    startDate: '2024-07-01',
    endDate: '2024-08-31',
    rewards: ['一等奖 ¥5000', '二等奖 ¥3000', '三等奖 ¥1000', '参与奖 积分'],
    type: '学习',
  },
  {
    id: 2,
    title: 'AI绘画创作大赛',
    participants: '8,320',
    progress: 45,
    tag: '推荐',
    image: 'https://picsum.photos/seed/campaign2/800/400',
    startDate: '2024-07-10',
    endDate: '2024-09-10',
    rewards: ['一等奖 iPad Pro', '二等奖 数位板', '三等奖 绘画软件'],
    type: '创作',
  },
  {
    id: 3,
    title: '编程马拉松',
    participants: '5,670',
    progress: 60,
    tag: '新活动',
    image: 'https://picsum.photos/seed/campaign3/800/400',
    startDate: '2024-07-15',
    endDate: '2024-08-15',
    rewards: ['一等奖 MacBook', '二等奖 机械键盘', '三等奖 编程书籍'],
    type: '技术',
  },
];

const honorList = [
  { rank: 1, name: '张明', avatar: 'ZM', score: 12580, badge: '金牌学员', class: '高一', school: '第一中学', streak: 30 },
  { rank: 2, name: '李华', avatar: 'LH', score: 11230, badge: '银牌学员', class: '高二', school: '实验中学', streak: 25 },
  { rank: 3, name: '王强', avatar: 'WQ', score: 9870, badge: '铜牌学员', class: '高三', school: '重点中学', streak: 20 },
  { rank: 4, name: '陈雪', avatar: 'CX', score: 8560, badge: '优秀学员', class: '初一', school: '育才中学', streak: 18 },
  { rank: 5, name: '刘伟', avatar: 'LW', score: 7890, badge: '潜力学员', class: '初二', school: '阳光中学', streak: 15 },
  { rank: 6, name: '赵芳', avatar: 'ZF', score: 7230, badge: '进步之星', class: '初三', school: '明德中学', streak: 12 },
  { rank: 7, name: '孙磊', avatar: 'SL', score: 6890, badge: '勤奋学员', class: '高一', school: '外国语学校', streak: 10 },
  { rank: 8, name: '周静', avatar: 'ZJ', score: 6540, badge: '学习达人', class: '高二', school: '科技中学', streak: 8 },
  { rank: 9, name: '吴涛', avatar: 'WT', score: 6120, badge: '潜力之星', class: '高三', school: '师范附中', streak: 7 },
  { rank: 10, name: '郑琳', avatar: 'ZL', score: 5870, badge: '明日之星', class: '初一', school: '实验小学', streak: 5 },
];

const teacherData = [
  { id: 1, name: '王老师', subject: '数学', experience: '10年', rating: 4.9, students: '3200+', courses: ['高中数学冲刺', '高考数学专题'], tags: ['金牌教师', '学生好评率98%'], price: '¥199/课时' },
  { id: 2, name: '李老师', subject: '英语', experience: '8年', rating: 4.8, students: '2800+', courses: ['雅思口语突破', '托福写作技巧'], tags: ['海外留学背景', '教学成果显著'], price: '¥249/课时' },
  { id: 3, name: '张老师', subject: '编程', experience: '6年', rating: 4.9, students: '2100+', courses: ['Python入门', '算法进阶'], tags: ['大厂工程师', '实战经验丰富'], price: '¥299/课时' },
];

const campaignStats = [
  { label: '进行中活动', value: '12', icon: Clock },
  { label: '累计参与', value: '26,570', icon: Users2 },
  { label: '发放奖励', value: '¥50万', icon: Gift },
];

export default function Platform() {
  const [activeRankTab, setActiveRankTab] = useState('week');
  const [selectedCampaign, setSelectedCampaign] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />

      <main className="pt-20 pb-24">
        <section className="py-12">
          <div className="container mx-auto px-6">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              <span className="gradient-text">AI</span>教育平台
            </h1>
            <p className="text-dark-300 text-lg">打造最优质的学习交流社区</p>
          </div>
        </section>

        <section className="py-8">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-gradient-to-br from-primary-500/20 to-primary-600/10 rounded-3xl p-8 border border-primary-500/30">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                        <TrendingUp className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h2 className="font-display text-2xl font-bold text-white">造师岛</h2>
                        <p className="text-dark-300 text-sm">参与热门学习活动，赢取丰厚奖励</p>
                      </div>
                    </div>
                    <button className="flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors text-sm font-medium">
                      查看全部
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-8">
                    {campaignStats.map((stat, index) => (
                      <div key={index} className="glass-card rounded-xl p-4 text-center">
                        <stat.icon className="w-6 h-6 text-primary-400 mx-auto mb-2" />
                        <div className="font-display text-xl font-bold text-white">{stat.value}</div>
                        <div className="text-dark-400 text-xs">{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-6">
                    {campaignData.map((campaign) => (
                      <div
                        key={campaign.id}
                        className="group glass-card rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-500"
                      >
                        <div className="flex flex-col md:flex-row">
                          <div className="relative md:w-48 h-40 md:h-auto flex-shrink-0">
                            <img
                              src={campaign.image}
                              alt={campaign.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-dark-900/50 md:hidden" />
                            <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium ${
                              campaign.tag === '热门' ? 'bg-red-500/90 text-white' :
                              campaign.tag === '推荐' ? 'bg-primary-500/90 text-white' :
                              'bg-green-500/90 text-white'
                            }`}>
                              {campaign.tag}
                            </span>
                            <span className="absolute top-4 right-4 px-2 py-1 rounded-full bg-dark-900/80 text-white text-xs">
                              {campaign.type}
                            </span>
                          </div>
                          <div className="p-6 flex flex-col justify-between flex-1">
                            <div>
                              <h3 className="font-display text-lg font-semibold text-white mb-2 group-hover:text-primary-400 transition-colors">
                                {campaign.title}
                              </h3>
                              <div className="flex items-center gap-4 mb-3">
                                <span className="flex items-center gap-1 text-dark-400 text-sm">
                                  <Users2 className="w-4 h-4" />
                                  {campaign.participants} 名学员已参与
                                </span>
                                <span className="flex items-center gap-1 text-dark-400 text-sm">
                                  <Calendar className="w-4 h-4" />
                                  {campaign.startDate} - {campaign.endDate}
                                </span>
                              </div>
                              <div className="flex flex-wrap gap-2 mb-4">
                                {campaign.rewards.slice(0, 3).map((reward, index) => (
                                  <span key={index} className="px-2 py-1 rounded-full bg-primary-500/10 text-primary-400 text-xs">
                                    {reward}
                                  </span>
                                ))}
                                {campaign.rewards.length > 3 && (
                                  <span className="px-2 py-1 rounded-full bg-dark-700 text-dark-400 text-xs">
                                    +{campaign.rewards.length - 3}项奖励
                                  </span>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex-1 mr-4">
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-dark-400 text-xs">活动进度</span>
                                  <span className="text-primary-400 text-xs font-medium">{campaign.progress}%</span>
                                </div>
                                <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-gradient-to-r from-primary-400 to-primary-600 rounded-full transition-all duration-500"
                                    style={{ width: `${campaign.progress}%` }}
                                  />
                                </div>
                              </div>
                              <button className="px-4 py-2 bg-primary-500/20 text-primary-400 rounded-lg text-sm font-medium hover:bg-primary-500/30 transition-colors">
                                参与
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-green-500/20 to-green-600/10 rounded-3xl p-6 border border-green-500/30">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                      <Heart className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="font-display text-xl font-bold text-white">活动互动区</h2>
                      <p className="text-dark-400 text-xs">分享学习心得，与其他学员交流</p>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="glass-card rounded-xl p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center text-white text-xs font-bold">
                          L
                        </div>
                        <div>
                          <span className="text-white text-sm font-medium">李同学</span>
                          <span className="text-dark-500 text-xs ml-2">2小时前</span>
                        </div>
                      </div>
                      <p className="text-dark-300 text-sm mb-3">参加暑期挑战赛一周了，收获满满！感谢AI老师的指导。</p>
                      <div className="flex items-center gap-4">
                        <button className="flex items-center gap-1 text-dark-400 hover:text-pink-400 text-xs">
                          <Heart className="w-4 h-4" />
                          点赞
                        </button>
                        <button className="flex items-center gap-1 text-dark-400 hover:text-primary-400 text-xs">
                          <MessageCircle className="w-4 h-4" />
                          评论
                        </button>
                      </div>
                    </div>
                    <div className="glass-card rounded-xl p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-bold">
                          Z
                        </div>
                        <div>
                          <span className="text-white text-sm font-medium">张同学</span>
                          <span className="text-dark-500 text-xs ml-2">5小时前</span>
                        </div>
                      </div>
                      <p className="text-dark-300 text-sm mb-3">AI绘画大赛的作品提交了，期待评审结果！</p>
                      <div className="flex items-center gap-4">
                        <button className="flex items-center gap-1 text-dark-400 hover:text-pink-400 text-xs">
                          <Heart className="w-4 h-4" />
                          点赞
                        </button>
                        <button className="flex items-center gap-1 text-dark-400 hover:text-primary-400 text-xs">
                          <MessageCircle className="w-4 h-4" />
                          评论
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/10 rounded-3xl p-6 border border-purple-500/30">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">联系我们</h3>
                      <p className="text-dark-400 text-xs">获取更多帮助</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-purple-400" />
                      <span className="text-dark-300 text-sm">400-123-4567</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MessageCircle className="w-4 h-4 text-purple-400" />
                      <span className="text-dark-300 text-sm">support@aiedu.com</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 rounded-3xl p-6 border border-blue-500/30">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
                        <Award className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h2 className="font-display text-xl font-bold text-white">光荣榜</h2>
                        <p className="text-dark-400 text-xs">学习之星排名</p>
                      </div>
                    </div>
                    <div className="flex gap-1 bg-dark-800/50 rounded-lg p-1">
                      <button
                        onClick={() => setActiveRankTab('week')}
                        className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                          activeRankTab === 'week' ? 'bg-primary-500 text-white' : 'text-dark-400 hover:text-white'
                        }`}
                      >
                        本周
                      </button>
                      <button
                        onClick={() => setActiveRankTab('month')}
                        className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                          activeRankTab === 'month' ? 'bg-primary-500 text-white' : 'text-dark-400 hover:text-white'
                        }`}
                      >
                        本月
                      </button>
                      <button
                        onClick={() => setActiveRankTab('year')}
                        className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                          activeRankTab === 'year' ? 'bg-primary-500 text-white' : 'text-dark-400 hover:text-white'
                        }`}
                      >
                        年度
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {honorList.map((item, index) => (
                      <div
                        key={item.rank}
                        className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
                          index < 3 ? 'bg-gradient-to-r from-yellow-500/10 to-transparent border border-yellow-500/20' :
                          'hover:bg-dark-800/50'
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-display font-bold text-sm ${
                          item.rank === 1 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 text-white' :
                          item.rank === 2 ? 'bg-gradient-to-br from-gray-300 to-gray-400 text-gray-700' :
                          item.rank === 3 ? 'bg-gradient-to-br from-orange-400 to-orange-600 text-white' :
                          'bg-dark-700 text-dark-300'
                        }`}>
                          {item.rank}
                        </div>
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold">
                          {item.avatar}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-white font-medium text-sm truncate">{item.name}</span>
                            <span className="px-2 py-0.5 rounded-full bg-primary-500/20 text-primary-400 text-xs flex-shrink-0">
                              {item.badge}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mt-1 text-dark-500 text-xs">
                            <span>{item.class}</span>
                            <span>·</span>
                            <span className="truncate">{item.school}</span>
                          </div>
                          <div className="flex items-center gap-1 mt-1">
                            <Clock className="w-3 h-3 text-green-400" />
                            <span className="text-green-400 text-xs">{item.streak}天连续学习</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-primary-400 font-display font-bold text-sm">{item.score.toLocaleString()}</div>
                          <div className="text-dark-500 text-xs">积分</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button className="w-full mt-6 py-2.5 border border-blue-500/30 text-blue-400 rounded-lg text-sm font-medium hover:bg-blue-500/10 transition-colors flex items-center justify-center gap-2">
                    查看完整榜单
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="bg-gradient-to-br from-sky-500/20 to-sky-600/10 rounded-3xl p-6 border border-sky-500/30">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-cyan-500 flex items-center justify-center">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="font-display text-xl font-bold text-white">老师互通平台</h2>
                      <p className="text-dark-400 text-xs">优质教师资源共享</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {teacherData.map((teacher) => (
                      <div
                        key={teacher.id}
                        className="p-4 rounded-xl glass-card hover:shadow-lg hover:shadow-sky-500/10 transition-all duration-300 cursor-pointer"
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-sky-400 to-cyan-600 flex items-center justify-center text-white font-display text-lg font-bold flex-shrink-0">
                            {teacher.name[0]}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <span className="text-white font-semibold">{teacher.name}</span>
                              <span className="flex items-center gap-1 text-yellow-400 text-sm">
                                <Star className="w-4 h-4 fill-yellow-400" />
                                {teacher.rating}
                              </span>
                            </div>
                            <div className="flex items-center gap-4 mt-2">
                              <span className="px-2 py-1 rounded-full bg-sky-500/20 text-sky-400 text-xs">
                                {teacher.subject}
                              </span>
                              <span className="text-dark-400 text-xs">{teacher.experience}教学经验</span>
                              <span className="text-dark-500 text-xs">{teacher.students}学员</span>
                            </div>
                            <div className="flex flex-wrap gap-2 mt-2">
                              {teacher.tags.map((tag, index) => (
                                <span key={index} className="px-2 py-0.5 rounded-full bg-dark-700 text-dark-300 text-xs">
                                  {tag}
                                </span>
                              ))}
                            </div>
                            <div className="flex items-center gap-2 mt-3">
                              <BookOpen className="w-4 h-4 text-dark-500" />
                              <span className="text-dark-400 text-xs truncate">
                                {teacher.courses.join(', ')}
                              </span>
                            </div>
                            <div className="flex items-center justify-between mt-3 pt-3 border-t border-dark-700">
                              <span className="text-primary-400 font-semibold">{teacher.price}</span>
                              <div className="flex gap-2">
                                <button className="px-3 py-1.5 bg-sky-500/20 text-sky-400 rounded-lg text-xs font-medium hover:bg-sky-500/30 transition-colors flex items-center gap-1">
                                  <MessageCircle className="w-3 h-3" />
                                  咨询
                                </button>
                                <button className="px-3 py-1.5 bg-primary-500/20 text-primary-400 rounded-lg text-xs font-medium hover:bg-primary-500/30 transition-colors">
                                  预约
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button className="w-full mt-6 py-2.5 border border-sky-500/30 text-sky-400 rounded-lg text-sm font-medium hover:bg-sky-500/10 transition-colors flex items-center justify-center gap-2">
                    查看更多老师
                    <ChevronRight className="w-4 h-4" />
                  </button>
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
