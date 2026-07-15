import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ChevronLeft, ChevronRight, Star, Eye, Heart, MessageCircle, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const works = [
  {
    id: 1,
    title: '数学建模大赛获奖作品',
    author: '张明',
    avatar: 'ZM',
    category: '数学',
    likes: 328,
    views: 2156,
    rating: 4.9,
    image: 'https://picsum.photos/seed/work1/800/600',
  },
  {
    id: 2,
    title: 'AI绘画艺术创作',
    author: '李华',
    avatar: 'LH',
    category: '艺术',
    likes: 567,
    views: 3421,
    rating: 4.8,
    image: 'https://picsum.photos/seed/work2/800/600',
  },
  {
    id: 3,
    title: '编程算法优化项目',
    author: '王强',
    avatar: 'WQ',
    category: '编程',
    likes: 234,
    views: 1890,
    rating: 4.7,
    image: 'https://picsum.photos/seed/work3/800/600',
  },
  {
    id: 4,
    title: '英语演讲比赛视频',
    author: '陈雪',
    avatar: 'CX',
    category: '英语',
    likes: 445,
    views: 2789,
    rating: 4.9,
    image: 'https://picsum.photos/seed/work4/800/600',
  },
  {
    id: 5,
    title: '物理实验探究报告',
    author: '刘伟',
    avatar: 'LW',
    category: '物理',
    likes: 189,
    views: 1234,
    rating: 4.6,
    image: 'https://picsum.photos/seed/work5/800/600',
  },
];

const categories = ['全部', '数学', '艺术', '编程', '英语', '物理'];

export default function WorksPage() {
  const [activeCategory, setActiveCategory] = useState('全部');
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredWorks = activeCategory === '全部' ? works : works.filter(w => w.category === activeCategory);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredWorks.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredWorks.length) % filteredWorks.length);
  };

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />

      <main className="pt-20 pb-24">
        <section className="py-12">
          <div className="container mx-auto px-6">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              <span className="gradient-text">学员</span>作品
            </h1>
            <p className="text-dark-300 text-lg">展示优秀学员的学习成果</p>
          </div>
        </section>

        <section className="py-8">
          <div className="container mx-auto px-6">
            <div className="flex flex-wrap gap-3 mb-8">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeCategory === category
                      ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30'
                      : 'glass-card text-dark-300 hover:text-white hover:bg-dark-800'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative">
              <div className="hidden lg:block">
                <div className="flex overflow-hidden">
                  <div
                    className="flex transition-transform duration-500 ease-out"
                    style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                  >
                    {filteredWorks.map((work) => (
                      <div key={work.id} className="w-full flex-shrink-0 px-2">
                        <div className="glass-card rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-500">
                          <div className="relative h-80">
                            <img
                              src={work.image}
                              alt={work.title}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-dark-900/20 to-transparent" />
                            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary-500/90 text-white text-xs font-medium">
                              {work.category}
                            </span>
                            <div className="absolute bottom-4 left-4 right-4">
                              <h3 className="font-display text-xl font-bold text-white mb-2">{work.title}</h3>
                              <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2">
                                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-xs font-bold">
                                    {work.avatar}
                                  </div>
                                  <span className="text-dark-200 text-sm">{work.author}</span>
                                </div>
                                <div className="flex items-center gap-1 text-yellow-400">
                                  <Star className="w-4 h-4 fill-yellow-400" />
                                  {work.rating}
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="p-6 flex items-center justify-between">
                            <div className="flex items-center gap-6">
                              <span className="flex items-center gap-2 text-dark-400">
                                <Heart className="w-4 h-4" />
                                {work.likes}
                              </span>
                              <span className="flex items-center gap-2 text-dark-400">
                                <Eye className="w-4 h-4" />
                                {work.views}
                              </span>
                              <span className="flex items-center gap-2 text-dark-400">
                                <MessageCircle className="w-4 h-4" />
                                评论
                              </span>
                            </div>
                            <button className="px-4 py-2 bg-primary-500/20 text-primary-400 rounded-lg text-sm font-medium hover:bg-primary-500/30 transition-colors flex items-center gap-1">
                              查看详情
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-center gap-4 mt-8">
                  <button
                    onClick={prevSlide}
                    className="w-12 h-12 rounded-full bg-dark-800 flex items-center justify-center text-dark-300 hover:text-primary-400 hover:bg-dark-700 transition-all"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <div className="flex gap-2">
                    {filteredWorks.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                          index === currentIndex
                            ? 'bg-primary-500 w-8'
                            : 'bg-dark-700 hover:bg-dark-600'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    onClick={nextSlide}
                    className="w-12 h-12 rounded-full bg-dark-800 flex items-center justify-center text-dark-300 hover:text-primary-400 hover:bg-dark-700 transition-all"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>
              </div>

              <div className="lg:hidden grid grid-cols-2 gap-4">
                {filteredWorks.map((work) => (
                  <div key={work.id} className="glass-card rounded-xl overflow-hidden">
                    <div className="relative h-40">
                      <img
                        src={work.image}
                        alt={work.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent" />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-primary-500/90 text-white text-xs">
                        {work.category}
                      </span>
                    </div>
                    <div className="p-3">
                      <h3 className="font-display text-sm font-bold text-white truncate">{work.title}</h3>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-dark-400 text-xs">{work.author}</span>
                        <div className="flex items-center gap-1 text-yellow-400 text-xs">
                          <Star className="w-3 h-3 fill-yellow-400" />
                          {work.rating}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 bg-dark-950">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl font-bold text-white mb-4">作品展示数据</h2>
              <p className="text-dark-300">实时更新的学员作品统计</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { value: '1,234', label: '作品总数' },
                { value: '56,789', label: '总浏览量' },
                { value: '34,567', label: '总点赞数' },
                { value: '890', label: '获奖作品' },
              ].map((stat, index) => (
                <div key={index} className="glass-card rounded-xl p-6 text-center">
                  <div className="font-display text-3xl font-bold gradient-text mb-2">{stat.value}</div>
                  <div className="text-dark-400 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
