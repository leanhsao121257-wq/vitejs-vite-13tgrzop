import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Instagram, Mail, Phone, MapPin, ChevronRight, Search, Clock, Tag, ArrowUpRight } from 'lucide-react';

// --- 模拟数据 (在实际应用中，这些通常来自后台或CMS) ---

const BLOG_POSTS = [
  {
    id: 1,
    title: "2024 室内设计趋势：拥抱自然与可持续性",
    excerpt: "随着人们对生活品质追求的提升，回归自然成为了今年的主旋律。原木材质、天然石材以及充满生机的绿植...",
    category: "设计趋势",
    date: "2024-05-15",
    readTime: "5 min",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4f9d?auto=format&fit=crop&q=80&w=800",
    content: "2024年的室内设计不再仅仅关注视觉的冲击，更多的是关于触感、情感以及与自然的连接。我们看到了大量的暖色调回归，比如陶土色、鼠尾草绿。人们开始厌倦冷冰冰的极简主义，转而追求'温暖的极简'（Warm Minimalism）。这意味着在保持空间整洁的同时，加入更多的纹理，如 boucle 羊毛、未抛光的石材和手工陶瓷..."
  },
  {
    id: 2,
    title: "小户型大变身：如何利用光线放大空间",
    excerpt: "居住空间有限并不意味着要牺牲生活品质。通过巧妙的镜面运用、开放式布局以及色温的把控...",
    category: "软装技巧",
    date: "2024-05-10",
    readTime: "8 min",
    image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&q=80&w=800",
    content: "光线是最好的魔术师。在处理小户型案例时，我通常建议拆除非承重墙，引入LDK一体化设计。如果无法拆墙，室内窗也是一个绝佳的选择。此外，不要忽视角落的照明，一个精心放置的落地灯不仅能照亮角落，还能在视觉上延伸空间的深度..."
  },
  {
    id: 3,
    title: "侘寂之美 (Wabi-Sabi) 在现代家居中的应用",
    excerpt: "接受不完美，欣赏岁月的痕迹。侘寂风不仅仅是一种风格，更是一种生活哲学...",
    category: "美学哲学",
    date: "2024-04-28",
    readTime: "6 min",
    image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=800",
    content: "Wabi-Sabi 是一种在不完美、无常和不完整中发现美的日本美学。在室内设计中，它表现为不对称性、粗糙感（asperity）、简单性、朴素、谦逊、亲密和欣赏自然对象的完整性。试着保留那面斑驳的水泥墙，或者选择一张有结疤的实木桌子..."
  },
  {
    id: 4,
    title: "色彩心理学：卧室颜色如何影响睡眠质量",
    excerpt: "你卧室的墙面颜色可能正是你失眠的原因。探索深蓝、柔和灰与暖白对神经系统的影响...",
    category: "色彩搭配",
    date: "2024-04-15",
    readTime: "4 min",
    image: "https://images.unsplash.com/photo-1616594039964-40891a909d99?auto=format&fit=crop&q=80&w=800",
    content: "蓝色被公认为是最有利于睡眠的颜色。视网膜中的神经节细胞对蓝色最为敏感，它能向大脑传递平静的信号，有助于降低血压和心率。但这并不意味着你要把卧室刷成深海。灰蓝色、迷雾蓝都是非常高级且舒适的选择..."
  }
];

const PORTFOLIO_ITEMS = [
  {
    id: 1,
    title: "静谧 · 湖畔别墅",
    category: "住宅设计",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800",
    desc: "将自然景观引入室内的全案设计"
  },
  {
    id: 2,
    title: "都市 · 极简公寓",
    category: "旧房改造",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
    desc: "黑白灰构建的现代精英空间"
  },
  {
    id: 3,
    title: "暖光 · 亲子宅",
    category: "软装搭配",
    image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=800",
    desc: "为四口之家打造的温馨乐园"
  },
  {
    id: 4,
    title: "Artisan 咖啡馆",
    category: "商业空间",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800",
    desc: "复古工业风与绿植的碰撞"
  },
  {
    id: 5,
    title: "光影 · 艺术工作室",
    category: "商业空间",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
    desc: "最大化自然采光的创作空间"
  },
  {
    id: 6,
    title: "莫兰迪 · 婚房",
    category: "住宅设计",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800",
    desc: "低饱和度色彩的浪漫演绎"
  }
];

const SERVICES = [
  {
    title: "全案设计",
    desc: "从平面布局到施工落地，提供一站式空间解决方案，把控每一个细节。",
    price: "¥500/m² 起"
  },
  {
    title: "软装搭配",
    desc: "无需大动干戈，通过家具、窗帘、灯具和艺术品的搭配，焕新居住氛围。",
    price: "¥300/m² 起"
  },
  {
    title: "精装房改造",
    desc: "针对开发商统一装修的个性化调整，打破千篇一律，注入屋主个性。",
    price: "按需报价"
  },
  {
    title: "在线咨询",
    desc: "针对具体的色彩、布局或选材问题提供专业的远程建议与指导。",
    price: "¥800/小时"
  }
];

// --- 组件 ---

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyle = "px-8 py-3 transition-all duration-300 font-medium tracking-wide text-sm";
  const variants = {
    primary: "bg-stone-800 text-white hover:bg-stone-700",
    outline: "border border-stone-800 text-stone-800 hover:bg-stone-800 hover:text-white",
    ghost: "text-stone-600 hover:text-stone-900 underline-offset-4 hover:underline"
  };
  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

const SectionTitle = ({ title, subtitle, align = "center" }) => (
  <div className={`mb-16 ${align === 'left' ? 'text-left' : 'text-center'}`}>
    <span className="text-amber-700 uppercase tracking-[0.2em] text-xs font-bold mb-2 block">
      {subtitle}
    </span>
    <h2 className="text-3xl md:text-4xl font-serif text-stone-800 leading-tight">
      {title}
    </h2>
    <div className={`h-1 w-12 bg-amber-700 mt-6 ${align === 'center' ? 'mx-auto' : ''}`} />
  </div>
);

const Navbar = ({ activePage, setPage, isScrolled }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: '首页', value: 'home' },
    { name: '作品集', value: 'portfolio' },
    { name: '设计博客', value: 'blog' },
    { name: '服务', value: 'services' },
    { name: '关于', value: 'about' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div 
          className="text-2xl font-serif font-bold text-stone-900 cursor-pointer flex items-center gap-2"
          onClick={() => setPage('home')}
        >
          <div className="w-8 h-8 bg-stone-900 text-white flex items-center justify-center font-serif italic text-lg">Y</div>
          <span>悦居 · 设计</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-10">
          {navLinks.map((link) => (
            <button
              key={link.value}
              onClick={() => setPage(link.value)}
              className={`text-sm tracking-widest uppercase transition-colors ${
                activePage === link.value 
                ? 'text-amber-700 font-bold border-b-2 border-amber-700 pb-1' 
                : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-stone-800">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg py-8 px-6 flex flex-col space-y-6">
          {navLinks.map((link) => (
            <button
              key={link.value}
              onClick={() => {
                setPage(link.value);
                setIsOpen(false);
              }}
              className="text-lg text-stone-800 font-serif text-left border-b border-stone-100 pb-2"
            >
              {link.name}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

// --- 页面内容组件 ---

const HomePage = ({ setPage }) => (
  <>
    {/* Hero Section */}
    <header className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&q=80&w=2000" 
          alt="Interior Hero" 
          className="w-full h-full object-cover brightness-[0.85]"
        />
      </div>
      <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto mt-16">
        <p className="tracking-[0.3em] uppercase mb-6 text-sm md:text-base opacity-90 animate-fade-in-up">
          Less is More
        </p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-8 leading-tight animate-fade-in-up delay-100">
          重塑生活的<br/><span className="italic font-light">艺术空间</span>
        </h1>
        <p className="mb-10 text-lg md:text-xl font-light opacity-90 max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-200">
          我们不仅是在设计房子，更是在构建一种生活方式。从光影到触感，让家成为心灵的栖息地。
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center animate-fade-in-up delay-300">
          <button 
            onClick={() => setPage('portfolio')}
            className="px-10 py-4 bg-white text-stone-900 font-medium tracking-widest hover:bg-amber-50 transition-colors"
          >
            浏览作品
          </button>
          <button 
            onClick={() => setPage('services')}
            className="px-10 py-4 border border-white text-white font-medium tracking-widest hover:bg-white hover:text-stone-900 transition-colors"
          >
            预约咨询
          </button>
        </div>
      </div>
    </header>

    {/* Featured Section */}
    <section className="py-24 bg-stone-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2 relative">
            <div className="absolute top-[-20px] left-[-20px] w-24 h-24 border-l-4 border-t-4 border-amber-700/30"></div>
            <img 
              src="https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&q=80&w=1000" 
              alt="Designer Portrait" 
              className="w-full h-[500px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute bottom-[-20px] right-[-20px] w-24 h-24 border-r-4 border-b-4 border-amber-700/30"></div>
          </div>
          <div className="w-full md:w-1/2">
            <span className="text-amber-700 uppercase tracking-widest text-sm font-bold">Design Philosophy</span>
            <h2 className="text-4xl font-serif text-stone-900 mt-4 mb-8 leading-tight">
              设计不应只是视觉的盛宴，<br/>更是情感的载体。
            </h2>
            <p className="text-stone-600 leading-8 mb-6 text-justify">
              作为一名从业10年的室内设计师，我深信空间是有灵魂的。我的设计理念植根于“自然共生”与“极简美学”。我不追求繁复的装饰，而是通过对光线、材质和比例的精准把控，挖掘空间本身的潜力。
            </p>
            <p className="text-stone-600 leading-8 mb-10 text-justify">
              每一个家都应该讲述屋主的故事。在开始动笔之前，我更愿意花时间倾听你的生活习惯、爱好以及对未来的憧憬。
            </p>
            <div className="flex items-center gap-4">
               <div className="flex -space-x-4">
                 {[1,2,3].map(i => (
                   <div key={i} className="w-12 h-12 rounded-full border-2 border-white bg-stone-200 overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="client" />
                   </div>
                 ))}
               </div>
               <div className="text-sm">
                 <p className="font-bold text-stone-900">500+ 满意客户</p>
                 <div className="flex text-amber-500 text-xs">★★★★★</div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Latest from Blog Preview */}
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <div className="max-w-xl">
             <span className="text-amber-700 uppercase tracking-widest text-sm font-bold">Journal</span>
             <h2 className="text-4xl font-serif text-stone-900 mt-4">设计灵感与干货</h2>
          </div>
          <Button variant="ghost" onClick={() => setPage('blog')} className="hidden md:flex items-center gap-2">
            阅读更多文章 <ArrowRight size={16} />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {BLOG_POSTS.slice(0, 3).map(post => (
            <div key={post.id} className="group cursor-pointer" onClick={() => setPage('blog')}>
              <div className="overflow-hidden mb-6 h-64 w-full bg-stone-100">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="flex items-center gap-4 text-xs text-stone-500 mb-3 uppercase tracking-wide">
                <span>{post.category}</span>
                <span className="w-1 h-1 bg-stone-300 rounded-full"></span>
                <span>{post.date}</span>
              </div>
              <h3 className="text-xl font-serif text-stone-900 mb-3 group-hover:text-amber-700 transition-colors">
                {post.title}
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed line-clamp-2">
                {post.excerpt}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
           <Button variant="outline" onClick={() => setPage('blog')}>查看更多</Button>
        </div>
      </div>
    </section>
  </>
);

const BlogPage = ({ activePostId, setActivePostId }) => {
  // 如果选择了具体的文章，显示详情
  if (activePostId) {
    const post = BLOG_POSTS.find(p => p.id === activePostId);
    return (
      <div className="pt-32 pb-24 min-h-screen bg-white animate-fade-in">
        <div className="container mx-auto px-6 max-w-4xl">
          <button 
            onClick={() => setActivePostId(null)}
            className="flex items-center gap-2 text-stone-500 hover:text-amber-700 mb-8 transition-colors text-sm uppercase tracking-wide"
          >
            ← 返回列表
          </button>
          
          <div className="mb-8">
             <div className="flex items-center gap-3 text-sm text-amber-700 font-medium mb-4">
                <span className="bg-amber-50 px-3 py-1 rounded-full">{post.category}</span>
                <span className="flex items-center gap-1 text-stone-400"><Clock size={14}/> {post.readTime}</span>
             </div>
             <h1 className="text-4xl md:text-5xl font-serif text-stone-900 leading-tight mb-8">
               {post.title}
             </h1>
          </div>

          <div className="w-full h-[400px] md:h-[500px] overflow-hidden mb-12">
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          </div>

          <article className="prose prose-stone prose-lg max-w-none font-light text-stone-700 leading-loose">
            <p className="text-xl text-stone-900 font-serif leading-relaxed mb-8 border-l-4 border-amber-700 pl-6 italic">
              {post.excerpt}
            </p>
            {/* 模拟很长的内容 */}
            <p>{post.content}</p>
            <p className="mt-8">
              室内设计的核心在于平衡。正如我们在上面的案例中看到的，光影、材质和色彩共同作用，创造出既美观又实用的空间。希望这些见解能为你的下一个装修项目提供灵感。
            </p>
            <h3 className="font-serif text-2xl text-stone-900 mt-12 mb-6">关键要点总结</h3>
            <ul className="list-disc pl-6 space-y-4">
              <li>关注空间的流动性而非单纯的填充。</li>
              <li>使用自然材质来增加空间的温度和质感。</li>
              <li>照明设计要有层次，结合主灯、氛围灯和功能照明。</li>
            </ul>
          </article>
          
          <div className="mt-16 pt-10 border-t border-stone-200 flex justify-between items-center">
             <div className="font-serif italic text-stone-500">作者：悦居设计团队</div>
             <div className="flex gap-4">
                <button className="p-2 rounded-full hover:bg-stone-100 text-stone-600"><Instagram size={20}/></button>
                <button className="p-2 rounded-full hover:bg-stone-100 text-stone-600"><Mail size={20}/></button>
             </div>
          </div>
        </div>
      </div>
    );
  }

  // 博客列表视图
  return (
    <div className="pt-32 pb-24 min-h-screen bg-stone-50">
      <div className="container mx-auto px-6">
        <SectionTitle 
          title="设计日志" 
          subtitle="INSIGHTS & IDEAS" 
          align="center"
        />

        <div className="max-w-2xl mx-auto relative mb-16">
          <input 
            type="text" 
            placeholder="搜索文章主题..." 
            className="w-full pl-12 pr-4 py-4 bg-white border border-stone-200 focus:outline-none focus:border-amber-700 transition-colors"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={20} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {BLOG_POSTS.map((post, index) => (
            <div 
              key={post.id} 
              className={`bg-white group cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row h-full overflow-hidden ${index === 0 ? 'lg:col-span-2' : ''}`}
              onClick={() => setActivePostId(post.id)}
            >
              <div className={`overflow-hidden relative ${index === 0 ? 'md:w-3/5 h-80 md:h-auto' : 'md:w-2/5 h-64 md:h-auto'}`}>
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 text-xs font-bold uppercase tracking-wider text-stone-800">
                  {post.category}
                </div>
              </div>
              <div className={`p-8 md:p-10 flex flex-col justify-center ${index === 0 ? 'md:w-2/5' : 'md:w-3/5'}`}>
                <div className="flex items-center gap-2 text-stone-400 text-xs mb-4 uppercase">
                   <Clock size={12}/> {post.readTime} READ
                </div>
                <h3 className={`${index === 0 ? 'text-3xl' : 'text-xl'} font-serif font-medium text-stone-900 mb-4 group-hover:text-amber-700 transition-colors leading-tight`}>
                  {post.title}
                </h3>
                <p className="text-stone-500 text-sm leading-relaxed mb-6 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="mt-auto flex items-center text-amber-700 text-sm font-bold tracking-wide group/btn">
                  阅读全文 <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const PortfolioPage = () => {
  const [filter, setFilter] = useState('全部');
  const categories = ['全部', '住宅设计', '商业空间', '软装搭配', '旧房改造'];

  const filteredItems = filter === '全部' 
    ? PORTFOLIO_ITEMS 
    : PORTFOLIO_ITEMS.filter(item => item.category === filter);

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="container mx-auto px-6">
        <SectionTitle 
          title="精选案例" 
          subtitle="SELECTED WORKS" 
        />
        
        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-sm uppercase tracking-widest pb-2 transition-all ${
                filter === cat 
                ? 'text-stone-900 border-b-2 border-stone-900' 
                : 'text-stone-400 hover:text-stone-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="relative overflow-hidden aspect-[4/5] mb-4 bg-stone-100">
                <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/20 transition-colors z-10 duration-500"></div>
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute bottom-6 left-6 z-20 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 text-white">
                  <div className="bg-white/20 backdrop-blur-md p-3 rounded-full w-12 h-12 flex items-center justify-center border border-white/30">
                     <ArrowUpRight />
                  </div>
                </div>
              </div>
              <div>
                <div className="text-xs text-amber-700 uppercase tracking-widest font-bold mb-1">
                  {item.category}
                </div>
                <h3 className="text-xl font-serif text-stone-900">{item.title}</h3>
                <p className="text-stone-500 text-sm mt-1">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ServicesPage = () => (
  <div className="pt-32 pb-24 bg-stone-50 min-h-screen">
    <div className="container mx-auto px-6">
       <SectionTitle title="服务流程" subtitle="OUR SERVICES" />
       
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {SERVICES.map((service, index) => (
           <div key={index} className="bg-white p-10 hover:shadow-lg transition-shadow duration-300 flex flex-col h-full border-t-4 border-transparent hover:border-amber-700">
             <div className="text-4xl font-serif text-stone-200 mb-6 font-bold">0{index + 1}</div>
             <h3 className="text-xl font-serif text-stone-900 mb-4">{service.title}</h3>
             <p className="text-stone-600 text-sm leading-relaxed mb-8 flex-grow">
               {service.desc}
             </p>
             <div className="pt-6 border-t border-stone-100">
               <span className="text-amber-700 font-medium text-sm">{service.price}</span>
             </div>
           </div>
         ))}
       </div>

       <div className="mt-24 bg-stone-900 text-white p-12 md:p-20 relative overflow-hidden">
         <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
           <div className="md:w-2/3">
             <h3 className="text-3xl md:text-4xl font-serif mb-6">准备好打造你的梦想之家了吗？</h3>
             <p className="text-stone-400 font-light max-w-xl">
               填写我们的需求问卷，或直接预约一次免费的30分钟初步咨询。让我们听听你的想法。
             </p>
           </div>
           <div>
             <Button variant="outline" className="border-white text-white hover:bg-white hover:text-stone-900">
               立即预约
             </Button>
           </div>
         </div>
       </div>
    </div>
  </div>
);

const Footer = ({ setPage }) => (
  <footer className="bg-stone-900 text-white pt-20 pb-10">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <div className="text-2xl font-serif font-bold italic mb-6">悦居 · 设计</div>
          <p className="text-stone-400 text-sm leading-7">
            致力于创造有温度、有质感、经得起时间考验的居住空间。
          </p>
        </div>
        
        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-stone-500">导航</h4>
          <ul className="space-y-4 text-sm text-stone-300">
            <li><button onClick={() => setPage('home')} className="hover:text-amber-500 transition-colors">首页</button></li>
            <li><button onClick={() => setPage('portfolio')} className="hover:text-amber-500 transition-colors">作品集</button></li>
            <li><button onClick={() => setPage('blog')} className="hover:text-amber-500 transition-colors">设计博客</button></li>
            <li><button onClick={() => setPage('services')} className="hover:text-amber-500 transition-colors">服务报价</button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-stone-500">联系方式</h4>
          <ul className="space-y-4 text-sm text-stone-300">
            <li className="flex items-center gap-3"><Mail size={16}/> hello@yueliving.com</li>
            <li className="flex items-center gap-3"><Phone size={16}/> +86 138 0000 0000</li>
            <li className="flex items-center gap-3"><MapPin size={16}/> 上海市静安区设计创意园</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-stone-500">关注我们</h4>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 border border-stone-700 rounded-full flex items-center justify-center hover:bg-white hover:text-stone-900 transition-all">
               <Instagram size={18} />
            </a>
            {/* 更多社交图标 */}
          </div>
        </div>
      </div>
      
      <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-stone-600">
        <p>&copy; 2024 Yueliving Design. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#">隐私政策</a>
          <a href="#">服务条款</a>
        </div>
      </div>
    </div>
  </footer>
);

// --- 主应用组件 ---

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [activePostId, setActivePostId] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  // 监听滚动以改变导航栏样式
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 切换页面时重置滚动位置
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage, activePostId]);

  // 处理博客页面逻辑（列表 vs 详情）
  const renderBlog = () => (
    <BlogPage activePostId={activePostId} setActivePostId={setActivePostId} />
  );

  const renderContent = () => {
    switch(currentPage) {
      case 'home': return <HomePage setPage={setCurrentPage} />;
      case 'portfolio': return <PortfolioPage />;
      case 'blog': return renderBlog();
      case 'services': return <ServicesPage />;
      case 'about': return <HomePage setPage={setCurrentPage} />; // 简化：关于页面复用首页或跳到底部
      default: return <HomePage setPage={setCurrentPage} />;
    }
  };

  return (
    <div className="font-sans text-stone-800 bg-white min-h-screen selection:bg-amber-100 selection:text-amber-900">
      <Navbar activePage={currentPage} setPage={(page) => { setCurrentPage(page); setActivePostId(null); }} isScrolled={isScrolled} />
      
      <main>
        {renderContent()}
      </main>

      <Footer setPage={setCurrentPage} />

      {/* 回到顶部按钮 (仅在滚动后显示) */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-8 right-8 bg-stone-900 text-white p-3 rounded-full shadow-lg transition-all duration-300 z-40 ${isScrolled ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
      >
        <ArrowUpRight size={20} />
      </button>

      {/* Global CSS for animations */}
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        
        .animate-fade-in {
          animation: fade-in-up 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;