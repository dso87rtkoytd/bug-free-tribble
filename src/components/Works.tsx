import { ChevronLeft, ChevronRight, Star, User } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

const works = [
  {
    id: 1,
    title: '数学建模大赛获奖作品',
    author: '张明',
    rating: 5,
    category: '数学',
    image: 'https://picsum.photos/seed/math/640/360',
  },
  {
    id: 2,
    title: 'AI绘画创作作品集',
    author: '李华',
    rating: 5,
    category: '艺术',
    image: 'https://picsum.photos/seed/art/640/360',
  },
  {
    id: 3,
    title: '编程项目实战成果',
    author: '王强',
    rating: 4,
    category: '编程',
    image: 'https://picsum.photos/seed/code/640/360',
  },
  {
    id: 4,
    title: '英语写作提升记录',
    author: '陈雪',
    rating: 5,
    category: '语言',
    image: 'https://picsum.photos/seed/writing/640/360',
  },
  {
    id: 5,
    title: '物理实验数据报告',
    author: '刘伟',
    rating: 4,
    category: '物理',
    image: 'https://picsum.photos/seed/physics/640/360',
  },
];

export default function Works() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollItemWidth = 340;

  useEffect(() => {
    const handleScroll = () => {
      if (scrollRef.current) {
        const index = Math.round(scrollRef.current.scrollLeft / scrollItemWidth);
        setCurrentIndex(Math.max(0, Math.min(index, works.length - 1)));
      }
    };

    const element = scrollRef.current;
    if (element) {
      element.addEventListener('scroll', handleScroll, { passive: true });
      return () => element.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const newIndex = direction === 'left' 
        ? Math.max(0, currentIndex - 1) 
        : Math.min(works.length - 1, currentIndex + 1);
      setCurrentIndex(newIndex);
      scrollRef.current.scrollTo({
        left: newIndex * scrollItemWidth,
        behavior: 'smooth',
      });
    }
  };

  const goToIndex = (index: number) => {
    setCurrentIndex(index);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        left: index * scrollItemWidth,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="works" className="py-24 bg-dark-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <span className="inline-block px-4 py-2 rounded-full glass-card text-primary-400 text-sm font-medium mb-4">
              学员作品
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              展示你的<span className="gradient-text">学习成果</span>
            </h2>
            <p className="text-dark-300 text-lg max-w-2xl">
              看看其他学员通过AI教育平台取得的成就，激励自己不断进步
            </p>
          </div>

          <div className="flex gap-3 mt-6 md:mt-0">
            <button
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-dark-300 hover:text-primary-400 hover:bg-dark-800 transition-all duration-300"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-dark-300 hover:text-primary-400 hover:bg-dark-800 transition-all duration-300"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {works.map((work, index) => (
            <div
              key={work.id}
              className="snap-center flex-shrink-0 w-[320px] group"
            >
              <div className="glass-card rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-500">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={work.image}
                    alt={work.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary-500/90 text-white text-xs font-medium">
                    {work.category}
                  </span>
                </div>
                
                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold text-white mb-3 group-hover:text-primary-400 transition-colors">
                    {work.title}
                  </h3>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                        <User className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-dark-300 text-sm">{work.author}</span>
                    </div>
                    
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < work.rating
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-dark-600'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-8">
          <div className="flex gap-2">
            {works.map((_, index) => (
              <button
                key={index}
                onClick={() => goToIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-8 bg-primary-500'
                    : 'bg-dark-600 hover:bg-dark-500'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
