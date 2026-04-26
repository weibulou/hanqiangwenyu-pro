import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  ArrowRight, 
  Cpu, 
  Sparkles, 
  Plus, 
  Pencil, 
  Building, 
  Palette, 
  Component,
  ChevronLeft,
  Download,
  Info,
  ShieldCheck,
  Globe,
  Share2,
  Layers,
  Settings,
  History,
  Grid,
  RotateCcw,
  Heart,
  Maximize2,
  ZoomIn,
  ZoomOut,
  Upload,
  Box,
  Trash2,
  User,
  BookOpen,
  HelpCircle,
  LogOut
} from 'lucide-react';
import { useState, useEffect, ReactNode, MouseEvent, useRef, useMemo } from 'react';
import * as d3 from 'd3';

// --- Types ---
type View = 'home' | 'archive' | 'studio' | 'commercial' | 'eco';

// --- Components ---

// --- Components ---

interface GraphNode extends d3.SimulationNodeDatum {
  id: string;
  group: number;
  label: string;
  description?: string;
  image?: string;
}

interface GraphLink extends d3.SimulationLinkDatum<GraphNode> {
  source: string;
  target: string;
}

function KnowledgeGraph({ onNodeClick }: { onNodeClick: (label: string) => void }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [selectedNodeData, setSelectedNodeData] = useState<GraphNode | null>(null);

  const data = useMemo(() => {
    const nodes: GraphNode[] = [
      { id: 'qiang', group: 1, label: '羌族文化', description: '羌族自古以来即以“羊”为图腾，云吞、羊角是其最具代表性的视觉语言。', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCf2OTSL2u-cei3vBf95fwXQEu1jYXU0EYaIW03Di2j7mphBGOUjhPA_7q2sbXL7swCgNXUsuzsmYviiIni2RLMgt4hzFiEhFHuFFVfH6xgl_94B6lC23ql1M4baFHPnvOb6u7Yx1lJzYvwe-pqFTqawiOVRIGaxqZETOJNMhSSAIfNasBb5b7eaRnDUeYMoCQ97eq3T4niCz7M7PlI2QXEBZGN5XOLcgiZ2dPaLUd-immS8FGK61mKQav6_4vMD9hF8nq4-vldCRc' },
      { id: 'han', group: 1, label: '汉代文明', description: '汉代纹样强调气势与律动感，通过云雷、夔凤展示大一统时期的宇宙观。', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuCjdYmd2ZlaFGxGT42Cn_-x3nbwvI_rtiTMdrTBJK8NcfRWfa0V5xJukOC1njeRlDnezo7znKRQiTr4NnF9MgX-56E7W2fBPRzLzoxpStb-gqVpxl6xD_UTVx7g4Jr-lj2LypveXJO4NVazJvuAM-PzrDZ7Z_jky03OsCJuf23njlqTgXIL3JT3B6Hxz5tUGmw4nIPS5grpFo25pm5lg2caRJpVoPeXbSGvRTwap-58EcbYhW3PJC9mYzRKKgI6_ziYggTjtZYzU' },
      { id: 'geo_nq', group: 2, label: '宁强', description: '汉羌交汇之心，古道咽喉。羌绣在这里保留了最原始的编织与挑花技艺。' },
      { id: 'geo_ly', group: 2, label: '略阳', description: '嘉陵江畔的文化明珠，以漆艺与石刻纹样见长。' },
      { id: 'geo_ht', group: 2, label: '汉台', description: '两汉文明的发祥地，拥有丰富的汉砖与石刻艺术基因。' },
      { id: 'tech_emb', group: 3, label: '羌绣工艺', description: '包含平绣、挑绣、纳绣等数十种针法，是活着的几何史诗。' },
      { id: 'tech_stone', group: 3, label: '金石纹饰', description: '受其建筑与祭祀文化影响，金石纹样更具厚重感与仪式感。' },
      { id: 'concept_aus', group: 4, label: '吉祥寓意', description: '万物皆有灵。花鸟鱼虫皆被赋予长寿、多子、富贵等朴素祈愿。' },
    ];

    const links: GraphLink[] = [
      { source: 'qiang', target: 'geo_nq' },
      { source: 'qiang', target: 'tech_emb' },
      { source: 'qiang', target: 'concept_aus' },
      { source: 'han', target: 'geo_ht' },
      { source: 'han', target: 'tech_stone' },
      { source: 'han', target: 'concept_aus' },
      { source: 'geo_nq', target: 'geo_ly' },
      { source: 'geo_ht', target: 'geo_ly' },
    ];

    return { nodes, links };
  }, []);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = svgRef.current.parentElement?.clientWidth || 800;
    const height = 500;

    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height)
      .attr('viewBox', [0, 0, width, height]);

    svg.selectAll('*').remove();

    // Definitions for gradients, filters, and patterns
    const defs = svg.append('defs');

    // Embroidery texture filter
    const embroideryFilter = defs.append('filter')
      .attr('id', 'embroidery-filter')
      .attr('x', '-20%')
      .attr('y', '-20%')
      .attr('width', '140%')
      .attr('height', '140%');
    embroideryFilter.append('feTurbulence')
      .attr('type', 'fractalNoise')
      .attr('baseFrequency', '0.8')
      .attr('numOctaves', '4')
      .attr('result', 'noise');
    embroideryFilter.append('feDisplacementMap')
      .attr('in', 'SourceGraphic')
      .attr('in2', 'noise')
      .attr('scale', '2');

    // Link gradient (Light red to Ochre)
    const linkGradient = defs.append('linearGradient')
      .attr('id', 'link-gradient')
      .attr('gradientUnits', 'userSpaceOnUse');
    linkGradient.append('stop').attr('offset', '0%').attr('stop-color', '#c96666');
    linkGradient.append('stop').attr('offset', '100%').attr('stop-color', '#a67b5b');

    // Background cloud pattern
    const bgPattern = defs.append('pattern')
      .attr('id', 'bg-pattern')
      .attr('width', '100')
      .attr('height', '100')
      .attr('patternUnits', 'userSpaceOnUse');
    bgPattern.append('path')
      .attr('d', 'M0 50 Q 25 25 50 50 Q 75 75 100 50')
      .attr('fill', 'none')
      .attr('stroke', '#6d0009')
      .attr('stroke-opacity', '0.04')
      .attr('stroke-width', '1');

    // Add background pattern
    svg.append('rect')
      .attr('width', width)
      .attr('height', height)
      .attr('fill', 'url(#bg-pattern)');

    const container = svg.append('g');

    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.5, 3])
      .on('zoom', (event) => {
        container.attr('transform', event.transform);
      });

    svg.call(zoom);

    const simulation = d3.forceSimulation<GraphNode>(data.nodes)
      .force('link', d3.forceLink<GraphNode, GraphLink>(data.links).id(d => d.id).distance(150))
      .force('charge', d3.forceManyBody().strength(-500))
      .force('center', d3.forceCenter(width / 2, height / 2));

    const link = container.append('g')
      .selectAll('line')
      .data(data.links)
      .join('line')
      .attr('stroke', 'url(#link-gradient)')
      .attr('stroke-opacity', 0.4)
      .attr('stroke-width', 1.5)
      .attr('stroke-dasharray', '4,2');

    const node = container.append('g')
      .selectAll('.node')
      .data(data.nodes)
      .join('g')
      .attr('class', 'node')
      .style('cursor', 'pointer')
      .call(d3.drag<SVGGElement, GraphNode>()
        .on('start', (event, d) => {
          if (!event.active) simulation.alphaTarget(0.3).restart();
          d.fx = d.x;
          d.fy = d.y;
        })
        .on('drag', (event, d) => {
          d.fx = event.x;
          d.fy = event.y;
        })
        .on('end', (event, d) => {
          if (!event.active) simulation.alphaTarget(0);
          d.fx = null;
          d.fy = null;
        }) as any)
      .on('click', (event, d) => {
        setSelectedNodeId(d.id);
        setSelectedNodeData(d);
        onNodeClick(d.label);
      });

    // Node groups background
    node.append('circle')
      .attr('r', d => (d.group === 1 ? 45 : 35))
      .attr('fill', '#fdfcf8') // 米白色
      .attr('stroke', d => (selectedNodeId === d.id ? '#d4af37' : '#6d0009')) // Gold highlight for selected
      .attr('stroke-width', d => (selectedNodeId === d.id ? 3 : 1.5))
      .attr('filter', 'url(#embroidery-filter)')
      .attr('class', 'transition-all duration-300');

    // Add icon placeholder based on group
    node.each(function(d) {
        const g = d3.select(this);
        if (d.group === 2) { // Region: City-like icon
            g.append('path')
                .attr('d', 'M-10 10 L-10 0 L0 -10 L10 0 L10 10 Z')
                .attr('fill', 'none')
                .attr('stroke', '#6d0009')
                .attr('stroke-width', '1')
                .attr('opacity', 0.2);
        } else if (d.group === 4) { // Auspicious
            g.append('circle')
                .attr('r', 15)
                .attr('fill', 'none')
                .attr('stroke', '#6d0009')
                .attr('stroke-width', '0.5')
                .attr('stroke-dasharray', '2,1')
                .attr('opacity', 0.3);
        }
    });

    node.append('text')
      .text(d => d.label)
      .attr('text-anchor', 'middle')
      .attr('dy', '.35em')
      .attr('font-size', d => (d.group === 1 ? '13px' : '11px'))
      .attr('font-family', 'serif') // 宋体/Serif
      .attr('fill', d => (selectedNodeId === d.id ? '#6d0009' : '#8c6b54'))
      .attr('font-weight', d => (selectedNodeId === d.id ? 'bold' : 'normal'));

    simulation.on('tick', () => {
      link
        .attr('x1', d => (d.source as any).x)
        .attr('y1', d => (d.source as any).y)
        .attr('x2', d => (d.target as any).x)
        .attr('y2', d => (d.target as any).y);

      node
        .attr('transform', d => `translate(${d.x},${d.y})`);
    });

    return () => simulation.stop();
  }, [data, onNodeClick, selectedNodeId]);

  return (
    <div className="relative border border-stone-100 bg-[#fdfcf8] overflow-hidden rounded-sm shadow-inner group">
      <div className="absolute top-6 left-6 z-10 pointer-events-none opacity-40 group-hover:opacity-100 transition-opacity">
        <div className="text-[10px] font-serif tracking-[0.4em] text-primary space-y-1">
          <p>织网：文化基因拓扑</p>
          <p className="text-stone-300 uppercase">Interactive Weaving Map</p>
        </div>
      </div>
      <svg ref={svgRef} className="cursor-move" />
      
      {/* Node Detail Panel - Themed */}
      <AnimatePresence>
        {selectedNodeData && (
          <motion.div 
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            className="absolute top-0 right-0 h-full w-full md:w-96 bg-white/95 backdrop-blur-xl shadow-2xl p-10 overflow-y-auto border-l border-stone-100 z-20 scrollbar-hide"
          >
            <button 
              onClick={() => { setSelectedNodeId(null); setSelectedNodeData(null); }}
              className="absolute top-6 right-6 text-stone-300 hover:text-primary transition-colors"
            >
              <Plus className="w-8 h-8 rotate-45" />
            </button>
            <div className="space-y-8">
              <div className="space-y-3">
                <span className="text-[10px] items-center gap-2 inline-flex font-serif text-primary tracking-[0.3em] uppercase">
                  <div className="w-4 h-[1px] bg-primary"></div> ARCHIVE NODE
                </span>
                <h4 className="text-3xl font-serif text-stone-900 leading-tight">{selectedNodeData.label}</h4>
              </div>

              {selectedNodeData.image && (
                <div className="aspect-[4/3] bg-stone-50 overflow-hidden border border-stone-100">
                  <img src={selectedNodeData.image} alt={selectedNodeData.label} className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-700" />
                </div>
              )}
              
              <div className="space-y-6">
                <div className="p-6 bg-stone-50/50 border-l-2 border-primary/20 relative">
                   <div className="absolute top-0 right-4 text-primary opacity-5 font-serif text-6xl">“</div>
                   <p className="text-sm text-stone-500 leading-loose font-serif">
                    {selectedNodeData.description || '沉浸于汉羌文化的深厚底蕴。这一节点串联了历史文献与民间手艺的基因序列，揭示了非遗美学在时光中的演变轨迹。'}
                   </p>
                </div>
                
                <div className="grid grid-cols-2 gap-6 pt-4">
                  <div className="space-y-2">
                    <span className="text-[10px] text-stone-300 font-serif uppercase tracking-widest block">关联工艺</span>
                    <p className="text-xs font-serif text-stone-600">织绣、刻绘、编结</p>
                  </div>
                  <div className="space-y-2">
                    <span className="text-[10px] text-stone-300 font-serif uppercase tracking-widest block">文化层级</span>
                    <p className="text-xs font-serif text-stone-600">核心遗产资源</p>
                  </div>
                </div>

                <div className="pt-8 border-t border-stone-100">
                  <button 
                    onClick={() => onNodeClick(selectedNodeData.label)}
                    className="w-full py-4 bg-stone-900 text-white font-serif text-xs tracking-[0.4em] hover:bg-primary transition-all flex items-center justify-center gap-3"
                  >
                    检索关联资源 <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        setProgress((window.scrollY / scrollHeight) * 100);
      }
    };
    window.addEventListener('scroll', updateProgress);
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <motion.div 
      className="fixed top-0 left-0 h-0.5 bg-primary z-[110] origin-left"
      style={{ width: `${progress}%` }}
    />
  );
}

function Navbar({ onNavigate, currentView }: { onNavigate: (v: View) => void, currentView: View }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { name: string, id: View }[] = [
    { name: '纹藏档案', id: 'archive' },
    { name: '纹创实验室', id: 'studio' },
    { name: '商业应用', id: 'commercial' },
    { name: '非遗传承', id: 'eco' }
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${isScrolled || currentView !== 'home' ? 'bg-white/80 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'}`}>
      <div className="flex justify-between items-center w-full px-8 lg:px-12 max-w-[1920px] mx-auto">
        <div className="flex items-center gap-16">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl lg:text-3xl font-serif font-bold tracking-tighter text-primary cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            汉羌纹语
          </motion.span>
          <div className="hidden lg:flex gap-10">
            {navItems.map((item, i) => (
              <motion.button 
                key={item.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.1 }}
                onClick={() => onNavigate(item.id)}
                className={`font-serif text-sm tracking-widest transition-colors cursor-pointer ${currentView === item.id ? 'text-primary border-b border-primary pb-1' : 'text-stone-500 hover:text-primary'}`}
              >
                {item.name}
              </motion.button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-8">
          <button className="font-serif text-sm text-stone-500 hover:text-primary transition-colors">登录</button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('studio')}
            className="hidden lg:flex bg-primary text-white px-8 py-2.5 text-sm font-serif tracking-[0.2em] hover:bg-stone-900 transition-colors shadow-sm"
          >
            开启设计
          </motion.button>
        </div>
      </div>
    </nav>
  );
}

// --- View: HOME ---
function HomeView({ onNavigate }: { onNavigate: (v: View) => void }) {
  const steps = [
    { title: '文化保护', sub: 'Archive', icon: Globe, desc: '通过田野调查与遗产采集，建立汉羌纹样数字基因库。' },
    { title: 'AI 创意设计', sub: 'Generative', icon: Sparkles, desc: '利用 LoRA 与 ControlNet 技术，实现传统纹样的高质量二创。' },
    { title: '商业应用', icon: Building, sub: 'Product', desc: '一键适配实物模板，实时 3D 渲染，导出印刷级生产文件。' }
  ];

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 px-8 lg:px-12 overflow-hidden bg-white">
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-stone-50/50 -skew-x-12 transform origin-top-right transition-all duration-1000"></div>
        
        <div className="max-w-[1920px] mx-auto w-full grid grid-cols-12 gap-0 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="col-span-12 lg:col-span-5 z-10 space-y-12"
          >
            <div className="space-y-6">
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-block text-primary font-serif tracking-[0.5em] text-sm uppercase px-4 py-1 border border-primary/20 rounded-full"
              >
                Next-Gen Heritage SaaS
              </motion.span>
              <h1 className="text-6xl lg:text-8xl font-serif leading-[1.05] text-stone-900 tracking-tighter overflow-hidden">
                {"汉羌纹语".split("").map((char, i) => (
                  <motion.span
                    key={i}
                    initial={{ y: "100%" }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.1, duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}<br />
                <motion.span 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.2, duration: 1 }}
                  className="text-secondary italic font-light"
                >
                  智能设计
                </motion.span><br />
                <motion.span
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.5 }}
                >
                  一站式平台
                </motion.span>
              </h1>
            </div>
            <p className="text-xl text-stone-500 max-w-lg leading-relaxed font-light">
              全球首个垂直聚焦汉羌文化的AI纹样生成模型。从“找不到”到“一键出图”，打通非遗数字化与商业落地的全链路。
            </p>
            <div className="flex items-center gap-8 pt-4">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('studio')}
                className="bg-primary text-white px-12 py-6 font-serif text-sm tracking-[0.3em] hover:bg-stone-900 transition-all shadow-2xl flex items-center gap-4 group"
              >
                立即开启设计
                <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </motion.button>
              <button 
                onClick={() => onNavigate('archive')}
                className="flex items-center gap-3 font-serif text-sm tracking-[0.2em] text-stone-900 group"
              >
                <span className="w-12 h-[1px] bg-stone-300 group-hover:w-16 group-hover:bg-primary transition-all"></span>
                探索 1,500+ 原型
              </button>
            </div>
          </motion.div>

          <div className="col-span-12 lg:col-span-7 relative h-[60vh] lg:h-[90vh] flex items-center justify-end mt-12 lg:mt-0">
            <motion.div 
              initial={{ opacity: 0, scale: 1.1, rotate: 2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative w-full aspect-[4/5] lg:w-[80%] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] group"
            >
              <img 
                className="w-full h-full object-cover brightness-110 group-hover:scale-110 transition-all duration-1000" 
                alt="Traditional embroidery pattern"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdTcI3Rmut5Yb5pC1gfl-45dItfLzFX2x9tdc9rKcouOfCDCNuHEGfWTbvx7VHSbTOJeqygkuXzV_zhU3Ed5IP6LcezDt-WHT0aoVAYlgBgKHyOnEcIYg0hrIpSPAIc4dRArBmYTsJZiaticzs8uD2o6pXDleMeFuoNB1WKaBd-q1iGHc1G_8Zop7kU5ZCgjp94kg0Z6U13cYO6MkQm9kaORvf08lP4eMGvE2Fi9O7VYj55l54iCQ3xi6bc6sfz58Hejln293_OrE" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 to-transparent"></div>
              {/* Floating label */}
              <div className="absolute bottom-12 left-12 p-8 bg-white/10 backdrop-blur-md border border-white/20 text-white space-y-2">
                <span className="text-[10px] tracking-[0.4em] uppercase opacity-60">Source Artifact</span>
                <p className="text-xl font-serif">宁强羌绣·羊角花开</p>
              </div>
            </motion.div>
            <div className="absolute right-0 top-0 vertical-text text-stone-100 text-[12rem] lg:text-[18rem] font-serif opacity-50 pointer-events-none select-none -z-10 tracking-widest">
              非遗智造
            </div>
          </div>
        </div>
      </section>

      {/* SaaS Feature Overview */}
      <section className="py-40 px-8 lg:px-12 bg-stone-50 overflow-hidden">
        <div className="max-w-[1920px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-24 items-start mb-32">
            <div className="lg:w-1/3 sticky top-32 space-y-8">
              <div className="w-20 h-1 bg-primary mb-12"></div>
              <h2 className="text-5xl font-serif leading-tight">解决非遗应用<br/>“找不到、不会用、用不起”的痛点</h2>
              <p className="text-stone-500 font-light leading-loose text-lg">
                用户无需安装专业软件，登录网页即可访问高清素材库，借助 AI 实时预览产品效果，打通生产交付。
              </p>
            </div>
            <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-12">
              {[
                { 
                  title: '纹藏：数字基因库', 
                  desc: '系统采集羌绣、汉砖、青铜纹饰，高清修复转为矢量。每一件均有明确版权溯源与文化故事解读。',
                  icon: Globe,
                  color: 'bg-stone-100'
                },
                { 
                  title: '纹创：AI 智能融合', 
                  desc: '自研 LoRA 模型适配非遗风格。支持风格迁移、元素融合与参数化定制，彻底消除设计门槛。',
                  icon: Sparkles,
                  color: 'bg-primary/5'
                },
                { 
                  title: '纹用：一键适配预览', 
                  desc: '内置数百款产品模板，秒级生成 3D 效果。直接导出 CMYK 高清印刷稿，对接本地工厂生产。',
                  icon: Building,
                  color: 'bg-stone-100'
                },
                { 
                  title: '传承：商业正循环', 
                  desc: '手艺人技艺数字化，通过授权获得版税分成。文旅商户低成本拥有专属包装，提升品牌附加值。',
                  icon: Share2,
                  color: 'bg-primary/5'
                }
              ].map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`p-16 ${f.color} border border-stone-200/50 hover:shadow-xl transition-shadow group`}
                >
                  <f.icon className="w-10 h-10 text-primary mb-8" />
                  <h3 className="text-2xl font-serif mb-6">{f.title}</h3>
                  <p className="text-stone-500 text-sm leading-relaxed font-light">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technology Core Section */}
      <section className="py-40 bg-stone-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none overflow-hidden">
          <div className="grid grid-cols-6 gap-4 transform -rotate-12 scale-150">
             {[...Array(24)].map((_, i) => (
               <div key={i} className="aspect-square border border-white/20"></div>
             ))}
          </div>
        </div>

        <div className="max-w-[1920px] mx-auto px-8 lg:px-12 relative z-10">
          <div className="mb-32 text-center max-w-3xl mx-auto space-y-8">
            <span className="text-primary font-serif tracking-[0.5em] text-sm uppercase">Technical Architecture</span>
            <h2 className="text-5xl lg:text-7xl font-serif">自研三项核心 AI 技术<br/><span className="text-stone-500">重构非遗生产力</span></h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
             {[
               { 
                 title: '小样本纹样生成', 
                 sub: 'SD + LoRA 架构',
                 desc: '针对羌绣样本稀缺困境，仅需 50-80 张样本即可稳定学习构图规律，在极小数据集下保持生成多样性。'
               },
               { 
                 title: '多模态语义理解', 
                 sub: 'CLIP 语义对齐',
                 desc: '引入 CLIP 模型，将纹样与“吉祥如意”等抽象文化寓意进行映射。实现“用大白话搜纹样、以纹样找灵感”。'
               },
               { 
                 title: '可控生成与导出', 
                 sub: 'ControlNet + 矢量化',
                 desc: '精确约束骨架结构，并采用自研位图转矢量算法，确保 AI 生成结果直接对接印刷后端。'
               }
             ].map((tech, i) => (
               <div key={i} className="p-12 border border-white/10 bg-white/5 backdrop-blur-sm group hover:border-primary transition-all">
                 <div className="text-primary text-xs font-serif tracking-[0.3em] uppercase mb-4 mb-2 opacity-60">Tech {i+1}</div>
                 <h3 className="text-2xl font-serif mb-4">{tech.title}</h3>
                 <p className="text-primary text-[10px] tracking-[0.2em] mb-8 font-serif uppercase">{tech.sub}</p>
                 <p className="text-stone-400 text-sm leading-loose font-light">{tech.desc}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Cultural DNA Mapping - Creative Section */}
      <section className="py-40 px-8 lg:px-12 bg-white overflow-hidden">
        <div className="max-w-[1920px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2 relative">
              <motion.div 
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 1, 0]
                }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="absolute inset-0 flex items-center justify-center -z-10"
              >
                <div className="w-[120%] aspect-square border border-stone-100/50 rounded-full" />
              </motion.div>
              <div className="grid grid-cols-2 gap-4 relative">
                {[
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuAdTcI3Rmut5Yb5pC1gfl-45dItfLzFX2x9tdc9rKcouOfCDCNuHEGfWTbvx7VHSbTOJeqygkuXzV_zhU3Ed5IP6LcezDt-WHT0aoVAYlgBgKHyOnEcIYg0hrIpSPAIc4dRArBmYTsJZiaticzs8uD2o6pXDleMeFuoNB1WKaBd-q1iGHc1G_8Zop7kU5ZCgjp94kg0Z6U13cYO6MkQm9kaORvf08lP4eMGvE2Fi9O7VYj55l54iCQ3xi6bc6sfz58Hejln293_OrE',
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuCf2OTSL2u-cei3vBf95fwXQEu1jYXU0EYaIW03Di2j7mphBGOUjhPA_7q2sbXL7swCgNXUsuzsmYviiIni2RLMgt4hzFiEhFHuFFVfH6xgl_94B6lC23ql1M4baFHPnvOb6u7Yx1lJzYvwe-pqFTqawiOVRIGaxqZETOJNMhSSAIfNasBb5b7eaRnDUeYMoCQ97eq3T4niCz7M7PlI2QXEBZGN5XOLcgiZ2dPaLUd-immS8FGK61mKQav6_4vMD9hF8nq4-vldCRc',
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuAuCjdYmd2ZlaFGxGT42Cn_-x3nbwvI_rtiTMdrTBJK8NcfRWfa0V5xJukOC1njeRlDnezo7znKRQiTr4NnF9MgX-56E7W2fBPRzLzoxpStb-gqVpxl6xD_UTVx7g4Jr-lj2LypveXJO4NVazJvuAM-PzrDZ7Z_jky03OsCJuf23njlqTgXIL3JT3B6Hxz5tUGmw4nIPS5grpFo25pm5lg2caRJpVoPeXbSGvRTwap-58EcbYhW3PJC9mYzRKKgI6_ziYggTjtZYzU',
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuC43BKaqj36O2SGgBaPe3aIlviuAwdnVeaz4B0NHCYt2NS8SmMMMzyZ7LdYSs7spoiWVugcCQz1-R6L7oMLUlY0J_H33aIDaTUtGgDavztWcyXlEZXWYom6fl2Y-wYT4carbxJYd7LjdXlAqghQ5cyijEAU8gB0OPmHwwBZ1gSv6oD8CMZg7nR_XAFZPjz6DHoUukQ3jIT8LLdWeeHH833hSa_6ZbKDjkGjKR9QISUKGZurXDAb3kJwn9UUAYozv-j2c8mW-Op6Ft0'
                ].map((img, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.05, zIndex: 10 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="aspect-square bg-white border border-stone-100 overflow-hidden relative group shadow-sm"
                  >
                    <img src={img} className="w-full h-full object-contain p-6 opacity-30 group-hover:opacity-100 transition-all duration-700" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-stone-900/5 backdrop-blur-[2px]">
                      <div className="text-[10px] font-sans text-stone-900 font-bold bg-white px-3 py-1 shadow-sm">DNA SEQUENCE {i+1}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 space-y-12">
              <div className="space-y-6">
                <span className="text-primary font-serif tracking-[0.4em] text-sm uppercase">Creative Logic</span>
                <h2 className="text-5xl font-serif">文化基因解码<br/>重构美学可能</h2>
                <p className="text-stone-500 font-light leading-relaxed text-lg">
                  每一笔传统线条都被拆解为数字拓扑结构。在保核心视觉骨骼的前提下，通过智能扰动，生成既符合传统意涵又具现代张力的全新视觉语言。
                </p>
              </div>
              <div className="space-y-8">
                {[
                  { label: '骨骼识别 (Structure)', val: '98% Accuracy' },
                  { label: '寓意关联 (Semantics)', val: 'Heritage Aligned' },
                  { label: '生产可用 (Feasibility)', val: 'Ready for CMYK' }
                ].map((stat, i) => (
                  <div key={i} className="space-y-3">
                    <div className="flex justify-between items-end">
                      <span className="text-sm font-serif text-stone-900">{stat.label}</span>
                      <span className="text-xs text-primary font-serif italic">{stat.val}</span>
                    </div>
                    <div className="h-[2px] bg-stone-100 w-full">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: '100%' }}
                        transition={{ duration: 1, delay: i * 0.2 }}
                        className="h-full bg-primary"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition for Three Roles */}
      <section className="py-40 px-8 lg:px-12 bg-white">
        <div className="max-w-[1920px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
            <div className="lg:col-span-4 space-y-12">
              <h2 className="text-5xl font-serif">为产业链上每一环<br/>创造可感知的价值</h2>
              <div className="space-y-8">
                {[
                  { role: '非遗手艺人', val: '技艺数字化永久保存，通过商用授权告别“守着宝贝过穷日子”。' },
                  { role: '文旅商户', val: '设计成本降低 95%。告别千店一面，拥有融合本土文化的专属文创。' },
                  { role: '独立设计师', val: '工作流提效 80%。从繁琐绘图中解放，聚焦创意决策与灵感。' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 border-l-2 border-stone-100 pl-8 transition-all hover:border-primary">
                    <div className="space-y-4">
                      <h4 className="text-xl font-serif">{item.role}</h4>
                      <p className="text-stone-500 text-sm font-light leading-relaxed">{item.val}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-8 grid grid-cols-2 gap-8 h-[600px]">
              <div className="col-span-1 rounded-sm bg-stone-100 overflow-hidden relative group">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFLE0jJEFili2fx6qHpYzcb4omKzpI1q8ro_67aHYDiIb-TJLFu7TyfjqfZgIStL9KIVGlwiYEg_aByZNBgt2kVYDMsRjm7Q_kbp0OnsybAU4T_HdepO0jG6RAyrehNsSCe2WW9FSTzVlQkPpqEqnZ9NOWTYkGNwPc1glmnqnTdDop-DotxC6j-buQVSo6xpu2OScA_GJlvZoq4hhEMe8E2cnA1482V9R4Ny6rKaiajMfEC21CdqEH8pNWi7qwM_a8BELiv4EdOiI" className="w-full h-full object-cover transform opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000" />
              </div>
              <div className="col-span-1 flex flex-col gap-8">
                <div className="flex-1 rounded-sm bg-primary/10 overflow-hidden relative group">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDq-7V3nR8Q9RnM75rY5AfVB-U-VB6LDs6U4Cb28RPh6Hc6OY_2VNRrUp9jj3cLe_AJXq4ctnS7-T5iygK9HeS2GaerfCnAumCzCWAQklbHzanUg1wAKcEb7fvP-rVrlC0l9-IEKKqeE89JFV1FqDJnziYZzj8ItNEAczsuId0fFCfWo3sfd0ufYtrdLHAhPWZaTVCYMOjFEBV6lwPqPdRp-uXFshC5Ke37Y4XcXyM6XeO5k4PXLhI8Z8mXmtejHtDUpjTeOJrG31w" className="w-full h-full object-cover transform opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000" />
                </div>
                <div className="flex-1 rounded-sm bg-stone-900 flex items-center justify-center p-12 text-center group overflow-hidden relative">
                   <div className="absolute inset-0 pattern-overlay opacity-20 group-hover:scale-150 transition-transform duration-1000"></div>
                   <div className="relative z-10 space-y-4">
                     <p className="text-white font-serif text-2xl">立即开启您的<br/>非遗创意之旅</p>
                     <button onClick={() => onNavigate('studio')} className="text-primary text-xs tracking-widest font-serif border-b border-primary pb-1">START DESIGN →</button>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 bg-stone-50 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-8 space-y-16">
          <h2 className="text-5xl lg:text-7xl font-serif">让千年美学，<br/><span className="text-primary italic">重塑</span>您的品牌底色</h2>
          <div className="flex flex-col md:flex-row justify-center gap-8">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              onClick={() => onNavigate('studio')}
              className="bg-primary text-white px-16 py-6 font-serif text-sm tracking-[0.3em] shadow-xl hover:bg-stone-900 transition-colors"
            >
              申请企业级权限
            </motion.button>
            <button 
              onClick={() => onNavigate('archive')}
              className="border border-stone-300 px-16 py-6 font-serif text-sm tracking-[0.3em] hover:bg-white hover:border-primary transition-all"
            >
              浏览档案馆 (1.5k+)
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

// --- View: ARCHIVE ---
function ArchiveView() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('全部');
  const [regionFilter, setRegionFilter] = useState('全部');
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const categories = ['全部', '汉代', '羌族', '明清', '现代设计'];
  const regions = ['全部', '宁强', '略阳', '汉台', '汉中博物馆'];
  
  const allItems = [
    { 
      name: '羊角花纹', 
      sub: 'Qiang Culture Heritage', 
      tag: '#吉祥', 
      category: '羌族', 
      region: '宁强', 
      era: '当代/非遗传承',
      meaning: '生命常青与民族繁荣', 
      process: '羌绣工艺',
      story: '羊角花是羌族的族花，在羌语中代表“纳吉纳鲁”。它是羌山灵魂的象征。在羌绣中，羊角花的演变与西迁历史密切相关。它是羌族女性在漫长的迁徙中，将对山野的观察凝结出的几何艺术。每一个折角都代表着崇山峻岭与生机悖悖。',
      application: '文创包装、服饰边缘饰、家装屏风',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCf2OTSL2u-cei3vBf95fwXQEu1jYXU0EYaIW03Di2j7mphBGOUjhPA_7q2sbXL7swCgNXUsuzsmYviiIni2RLMgt4hzFiEhFHuFFVfH6xgl_94B6lC23ql1M4baFHPnvOb6u7Yx1lJzYvwe-pqFTqawiOVRIGaxqZETOJNMhSSAIfNasBb5b7eaRnDUeYMoCQ97eq3T4niCz7M7PlI2QXEBZGN5XOLcgiZ2dPaLUd-immS8FGK61mKQav6_4vMD9hF8nq4-vldCRc' 
    },
    { 
      name: '云雷纹', 
      sub: 'Han Dynasty Geometric', 
      tag: '#守护', 
      category: '汉代', 
      region: '汉台', 
      era: '西汉',
      meaning: '雷泽之神，庇护五谷', 
      process: '金石纹饰',
      story: '此纹样采集自汉中出土的汉砖。在汉代，“云”与“雷”是自然的呼吸与怒吼，代表着皇权神授与风调雨顺的农业理想。其几何连续的特性，体现了汉人对宇宙无限循环的朴素宇宙观。是目前汉羌文化融合中最为重要的骨干支撑纹样。',
      application: '数码印花、建筑地材、陶瓷贴花',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuCjdYmd2ZlaFGxGT42Cn_-x3nbwvI_rtiTMdrTBJK8NcfRWfa0V5xJukOC1njeRlDnezo7znKRQiTr4NnF9MgX-56E7W2fBPRzLzoxpStb-gqVpxl6xD_UTVx7g4Jr-lj2LypveXJO4NVazJvuAM-PzrDZ7Z_jky03OsCJuf23njlqTgXIL3JT3B6Hxz5tUGmw4nIPS5grpFo25pm5lg2caRJpVoPeXbSGvRTwap-58EcbYhW3PJC9mYzRKKgI6_ziYggTjtZYzU' 
    },
    { 
      name: '富贵牡丹', 
      sub: 'Classic Prosperity Floral', 
      tag: '#繁荣', 
      category: '明清', 
      region: '略阳', 
      era: '晚清',
      meaning: '富贵吉祥，幸福圆满', 
      process: '雕版印花',
      story: '牡丹在汉羌走廊的演变中融入了更多写意风格。当地人在传统的富贵寓意基础上，加入了对山间灵动植物的观察，线条更为舒展流畅。其构图多采用左右对称，象征着家庭和谐与阴阳平衡。',
      application: '丝巾印花、礼盒包装、IP衍生品',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC43BKaqj36O2SGgBaPe3aIlviuAwdnVeaz4B0NHCYt2NS8SmMMMzyZ7LdYSs7spoiWVugcCQz1-R6L7oMLUlY0J_H33aIDaTUtGgDavztWcyXlEZXWYom6fl2Y-wYT4carbxJYd7LjdXlAqghQ5cyijEAU8gB0OPmHwwBZ1gSv6oD8CMZg7nR_XAFZPjz6DHoUukQ3jIT8LLdWeeHH833hSa_6ZbKDjkGjKR9QISUKGZurXDAb3kJwn9UUAYozv-j2c8mW-Op6Ft0' 
    },
    { 
      name: '万叠山水', 
      sub: 'Ink Landscape Ethereal', 
      tag: '#禅意', 
      category: '现代设计', 
      region: '宁强', 
      era: '2024 文研院重构',
      meaning: '高山流水，知音共赏', 
      process: '数码矢量重构',
      story: '这是我们团队基于宁强山脉重叠视觉生成的现代重构纹样。利用AI提取传统山水画的笔触，与羌族挑绣的像素感相结合。它架起了传统审美与数字极简主义的桥头堡。',
      application: '高端艺术衍生、品牌Logo视觉、界面底层设计',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2BlJrDeB12MF7izXoSubq4duB6R_GV5GVtQR48Nx5qqavH8pNsQBOwhGVd9BvnDsH4CdomlLSctu_Yg-6tRnFsLtLxjUzXU6rHYdvNgfbTdk5uV9y1VHQfNgk3Sf-20Y2E9VGzCLwKSOqaBTn9Us7JrewMZhBp-XOn7qAvnyK8-mITp73c2-2txN7tZ7ckb-zzdwlFrA9cfoZe2h06nOGqQ9PNSp47WImXgsGGWwor7UtpIPO_QSFcHrh-VuKup4I5-NFwMtgHHo' 
    },
  ];

  const handleNodeClick = (label: string) => {
    // Logic to filter based on graph interaction
    if (label.includes('汉代')) setCategoryFilter('汉代');
    else if (label.includes('羌族')) setCategoryFilter('羌族');
    else if (label.includes('宁强')) setRegionFilter('宁强');
    else if (label.includes('略阳')) setRegionFilter('略阳');
    else if (label.includes('汉台')) setRegionFilter('汉台');
    else if (label.includes('工艺')) setSearch('工艺');
    else {
      setSearch(label);
    }
  };

  const filtered = allItems.filter(item => 
    (categoryFilter === '全部' || item.category === categoryFilter) &&
    (regionFilter === '全部' || item.region === regionFilter) &&
    (item.name.includes(search) || 
     item.sub.toLowerCase().includes(search.toLowerCase()) || 
     item.meaning.includes(search) ||
     item.process.includes(search))
  );

  return (
    <div className="pt-32 pb-20 px-8 lg:px-12 bg-white min-h-screen">
      <div className="max-w-[1920px] mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-12">
          <div className="space-y-4">
            <span className="text-primary font-serif tracking-[0.4em] text-sm italic">ARCHIVE</span>
            <h2 className="text-4xl lg:text-5xl font-serif">纹藏：民族美学基因库</h2>
          </div>
          <div className="relative w-full lg:w-1/3 group">
            <input 
              type="text" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent border-b border-stone-200 focus:border-primary px-0 py-4 focus:ring-0 text-sm font-light transition-all placeholder:text-stone-400 outline-none" 
              placeholder="检索、筛选或通过图谱交互..." 
            />
            <Search className="absolute right-0 top-1/2 -translate-y-1/2 text-stone-300 w-5 h-5 group-hover:text-primary transition-colors" />
          </div>
        </div>

        {/* Culture Knowledge Graph Section */}
        <div className="mb-24 space-y-12">
          <div className="flex flex-col md:flex-row items-start justify-between gap-8">
            <div className="max-w-xl space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-[1px] bg-primary"></div>
                <span className="text-[10px] text-primary font-serif tracking-widest uppercase">Interactive Knowledge Graph</span>
              </div>
              <h3 className="text-3xl font-serif">汉羌文化知识图谱</h3>
              <p className="text-stone-500 text-sm leading-loose font-light font-serif">
                这是一个多维交互的认知容器。通过关联地域、民族、工艺、意涵，我们展示了非遗美学的流动关系。<strong>点击节点</strong>可查看文化解读并同步过滤下方资源库。
              </p>
            </div>
          </div>
          <KnowledgeGraph onNodeClick={handleNodeClick} />
        </div>

        {/* Multi-Condition Filters */}
        <div className="mb-12 space-y-8 bg-stone-50/50 p-8 border border-stone-100">
          <div className="flex flex-wrap gap-x-12 gap-y-6 items-center">
            <div className="space-y-3">
              <span className="text-[10px] text-stone-400 font-serif uppercase tracking-widest block">按年代/民族划分</span>
              <div className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCategoryFilter(cat)}
                    className={`font-serif text-xs tracking-widest transition-all whitespace-nowrap pb-1 ${categoryFilter === cat ? 'text-primary border-b border-primary' : 'text-stone-400 hover:text-stone-600'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="space-y-3">
              <span className="text-[10px] text-stone-400 font-serif uppercase tracking-widest block">按采集地域划分</span>
              <div className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth">
                {regions.map(reg => (
                  <button
                    key={reg}
                    onClick={() => setRegionFilter(reg)}
                    className={`font-serif text-xs tracking-widest transition-all whitespace-nowrap pb-1 ${regionFilter === reg ? 'text-primary border-b border-primary' : 'text-stone-400 hover:text-stone-600'}`}
                  >
                    {reg}
                  </button>
                ))}
              </div>
            </div>

            <div className="ml-auto">
              <button 
                onClick={() => {setSearch(''); setCategoryFilter('全部'); setRegionFilter('全部');}}
                className="text-[10px] text-stone-400 hover:text-primary transition-colors flex items-center gap-2 font-serif uppercase tracking-widest"
              >
                <RotateCcw className="w-3 h-3" /> 重置筛选
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.div 
                key={item.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -8 }}
                onClick={() => setSelectedItem(item)}
                className="bg-white p-6 border border-stone-100 shadow-sm cursor-pointer group"
              >
                <div className="aspect-square bg-stone-50 overflow-hidden mb-8 relative">
                  <img src={item.img} alt={item.name} className="w-full h-full object-contain p-6 group-hover:scale-110 transition-all duration-700" />
                  <div className="absolute inset-0 bg-stone-900/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-serif mb-1">{item.name}</h3>
                    <p className="text-[10px] text-stone-400 tracking-widest uppercase mb-1">{item.sub}</p>
                    <p className="text-[10px] text-primary italic font-serif">{item.era}</p>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[10px] text-primary italic font-serif">{item.tag}</span>
                    <span className="text-[9px] text-stone-300 font-serif mt-2 tracking-tighter">VIEW DETAILS +</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Pattern Detail Modal - ENHANCED */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 lg:p-12">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-stone-900/80 backdrop-blur-md" 
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white max-w-7xl w-full h-[90vh] lg:h-auto overflow-y-auto lg:overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-12 p-8 lg:p-16 rounded-sm shadow-2xl relative scrollbar-hide"
            >
              <button 
                onClick={() => setSelectedItem(null)}
                className="absolute top-6 right-6 text-stone-400 hover:text-primary transition-colors z-20"
              >
                <Plus className="w-8 h-8 rotate-45" />
              </button>
              
              <div className="lg:col-span-12 xl:col-span-5 bg-stone-50 aspect-square flex items-center justify-center overflow-hidden border border-stone-100 relative group min-h-[400px]">
                <img src={selectedItem.img} alt={selectedItem.name} className="w-full h-full object-contain p-12 transition-transform duration-1000 group-hover:scale-125" />
                <div className="absolute bottom-6 left-6 flex gap-4">
                  <div className="w-12 h-12 bg-white/90 shadow-sm flex items-center justify-center cursor-pointer hover:bg-white"><Maximize2 className="w-4 h-4 text-stone-400" /></div>
                  <div className="w-12 h-12 bg-white/90 shadow-sm flex items-center justify-center cursor-pointer hover:bg-white"><RotateCcw className="w-4 h-4 text-stone-400" /></div>
                </div>
              </div>
              
              <div className="lg:col-span-12 xl:col-span-7 flex flex-col gap-10">
                <div className="space-y-4">
                  <span className="text-primary font-serif tracking-[0.4em] text-xs uppercase">{selectedItem.category} 溯源档案</span>
                  <h2 className="text-5xl font-serif tracking-tighter">{selectedItem.name}</h2>
                  <div className="flex flex-wrap gap-4">
                     {['#矢量库', '#商用权限', '#数字防伪'].map(t => (
                       <span key={t} className="text-[10px] bg-stone-100 px-3 py-1 text-stone-500 font-serif">{t}</span>
                     ))}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  <div className="space-y-2">
                    <span className="text-stone-300 font-serif text-[10px] uppercase tracking-widest block">采集地域</span>
                    <p className="text-stone-900 text-sm whitespace-nowrap">{selectedItem.region}</p>
                  </div>
                  <div className="space-y-2">
                    <span className="text-stone-300 font-serif text-[10px] uppercase tracking-widest block">工艺类型</span>
                    <p className="text-stone-900 text-sm whitespace-nowrap">{selectedItem.process}</p>
                  </div>
                  <div className="space-y-2">
                    <span className="text-stone-300 font-serif text-[10px] uppercase tracking-widest block">历史年代</span>
                    <p className="text-stone-900 text-sm whitespace-nowrap">{selectedItem.era}</p>
                  </div>
                  <div className="space-y-2">
                    <span className="text-stone-300 font-serif text-[10px] uppercase tracking-widest block">寓意内涵</span>
                    <p className="text-stone-900 text-sm whitespace-nowrap">{selectedItem.meaning}</p>
                  </div>
                </div>

                <div className="space-y-4">
                   <h4 className="text-xs font-serif text-primary uppercase tracking-[0.3em] font-bold">纹样前世今生</h4>
                   <p className="text-stone-500 text-sm leading-relaxed font-light first-letter:text-4xl first-letter:text-primary first-letter:font-serif first-letter:mr-2">
                     {selectedItem.story}
                   </p>
                </div>

                <div className="p-8 bg-stone-50 border-l-4 border-primary">
                   <h4 className="text-[10px] text-stone-400 font-serif tracking-[0.3em] uppercase mb-4">商业应用建议</h4>
                   <p className="text-xs text-stone-600 font-serif leading-relaxed">{selectedItem.application}</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 pt-6">
                  <button className="flex-1 bg-stone-900 text-white py-6 font-serif text-sm tracking-[0.4em] hover:bg-primary transition-all flex items-center justify-center gap-4 shadow-xl">
                    <Download className="w-4 h-4" />
                    下载生产级文件 (AI矢量)
                  </button>
                  <button onClick={() => {onNavigate('studio'); setSelectedItem(null);}} className="flex-1 bg-white border border-stone-200 text-stone-900 py-6 font-serif text-sm tracking-[0.4em] hover:border-primary transition-all flex items-center justify-center gap-4">
                    <Sparkles className="w-4 h-4 text-primary" />
                    以此开始 AI 二创
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- View: STUDIO ---
function StudioView() {
  const [params, setParams] = useState({ density: 65, thickness: 50 });
  const [isGenerating, setIsGenerating] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [selectedStyle, setSelectedStyle] = useState('qiang');
  const [zoom, setZoom] = useState(100);

  const startGen = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 2000);
  };

  const styles = [
    { id: 'qiang', name: '羌绣重构', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVWInV_zCkBl_ekuTuEtzqsKH7TOyd7Jy7qKnt6dta89QmWvhntbkn_60lTlIT5K7KuOpb6JSjc4YU4PtPx8dpDraSgHAD4DtWVcAFV92LZqa3T-asfwu0_3BhRMsfEl_A9yjteCaXAEyNXAM65lliDAaYU_ykGJZqLpDpcaawwFCzjo1UwRow1KQ6Tp9yjbFz2WSxUA-bWC9DBiRv-WfqJWivjdQT0-dKQxsbJcC8rnhv6aPluYuiYC9DnHwaVv-KyX5s3zT7xVE' },
    { id: 'ancient', name: '古物器韵', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBBXWHDqNBhFlvla__TyBQM03DhK-nxA4rMq5ocXc3sgo5aYCOLWj4RH510EPANOakWw6YNm5Xckxo14L4LoXNC5nRuUMdkOH5SR4V-4hlv2kNarXaBaajpi1tU-ZhKdJ-piB7c3QA6TAePO_w_7MG7R12npsLMu_-tyznW9rdHJOOUSmFLg6mZT0lFl0pG-HC7M8bJgOgvmVGpRqVqQFu71aIfzyt6xMygUixBQ6SWhZAputWeaSztbia-Ls0el9OpuDxJrN9bsv0' },
    { id: 'tower', name: '石楼筑影', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEhEHhSh-aDTDf0NhJL7qnY1lXX3HX_1awnDqzuiQLZmHffim4NPKYghf2BJFgCKj76VJaCYNAasnbdaC6PgEa891eko8Qxji0kMTMIUBwPIcPpMPkpLYvldrpIUIoO2c-Hi-bNXc0Sm8czcRHpegM9MLS7SDJxcnaW5_fY9gA0WmCt-CqKXzdfvaoaXNaxPQM4mpOEuX7zOh1tRbYRNZvPmXVlaNfa4pDyd3km6fOGxYlFD8ncVXwWfCNkGnxmwvJdTwdJhLcRC0' },
  ];

  const currentPattern = selectedStyle === 'qiang' ? styles[0].img : (selectedStyle === 'ancient' ? styles[1].img : styles[2].img);

  return (
    <div className="pt-24 lg:pt-0 min-h-screen lg:h-screen flex bg-surface-container/30 overflow-hidden">
      {/* Side Control Panel */}
      <section className="w-full lg:w-[450px] bg-white border-r border-stone-200/50 flex flex-col h-full overflow-y-auto scrollbar-hide shrink-0 z-10">
        <div className="p-8 lg:p-10 space-y-10">
          <header className="space-y-2">
            <h1 className="text-2xl font-serif font-bold text-primary">纹创：AI 智能生成工作台</h1>
            <p className="text-stone-400 text-sm font-serif">融合汉风与羌韵的数字化美学重构</p>
          </header>

          {/* Prompt Section */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <label className="text-[10px] font-manrope font-bold text-secondary uppercase tracking-[0.2em]">灵感意向描述</label>
              <span className="text-[10px] text-stone-300 font-serif">{prompt.length} / 500</span>
            </div>
            <div className="relative group">
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full bg-stone-50/50 border border-stone-100 focus:border-primary/20 focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all rounded-xl h-36 p-5 text-sm font-serif leading-relaxed outline-none" 
                placeholder="例如：将羊角花与云雷纹自然融合，色调参考朱砂红与石青，追求水墨流动的质感..."
              />
              <div className="absolute bottom-4 right-4 flex gap-2">
                {['羊角花 · 云雷', '水墨流转'].map(chip => (
                  <button 
                    key={chip}
                    onClick={() => setPrompt(prev => prev + (prev ? ' ' : '') + chip)}
                    className="px-3 py-1.5 bg-white border border-stone-100 text-[10px] text-stone-500 rounded-full hover:border-primary hover:text-primary transition-all shadow-sm font-serif"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Reference Image */}
          <div className="space-y-4">
            <label className="text-[10px] font-manrope font-bold text-secondary uppercase tracking-[0.2em]">视觉参考</label>
            <div className="border-2 border-dashed border-stone-200 bg-stone-50/50 rounded-2xl p-8 flex flex-col items-center justify-center gap-4 hover:border-primary/20 hover:bg-white transition-all cursor-pointer group">
              <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center">
                <Upload className="w-5 h-5 text-stone-300 group-hover:text-primary transition-colors" />
              </div>
              <span className="text-xs text-stone-400 font-serif">上传参考图或从素材库拖拽</span>
            </div>
          </div>

          {/* Style Library */}
          <div className="space-y-4">
            <label className="text-[10px] font-manrope font-bold text-secondary uppercase tracking-[0.2em]">核心美学风格</label>
            <div className="grid grid-cols-3 gap-4">
              {styles.map(style => (
                <div 
                  key={style.id} 
                  onClick={() => setSelectedStyle(style.id)}
                  className="group cursor-pointer space-y-2 text-center"
                >
                  <div className={`aspect-square overflow-hidden rounded-lg transition-all ${selectedStyle === style.id ? 'border-2 border-primary ring-4 ring-primary/5 scale-105' : 'border border-stone-100 opacity-60 hover:opacity-100'}`}>
                    <img src={style.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={style.name} />
                  </div>
                  <p className={`text-[10px] font-serif transition-colors ${selectedStyle === style.id ? 'text-primary font-bold' : 'text-stone-400'}`}>{style.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Parameters */}
          <div className="space-y-8 bg-stone-50/50 p-6 rounded-2xl border border-stone-100">
            <div className="space-y-5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-serif text-stone-600">纹样疏密</label>
                <span className="text-[10px] font-manrope text-primary bg-primary/5 px-2 py-0.5 rounded">{params.density}%</span>
              </div>
              <input 
                type="range" 
                max="100" 
                min="0" 
                value={params.density}
                onChange={e => setParams({...params, density: parseInt(e.target.value)})}
                className="w-full" 
              />
            </div>
            <div className="space-y-5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-serif text-stone-600">线条粗细</label>
                <span className="text-[10px] text-stone-400 font-serif">{params.thickness > 60 ? '粗犷' : params.thickness < 40 ? '纤细' : '适中'}</span>
              </div>
              <input 
                type="range" 
                max="100" 
                min="0" 
                value={params.thickness}
                onChange={e => setParams({...params, thickness: parseInt(e.target.value)})}
                className="w-full" 
              />
            </div>

            <div className="pt-2 border-t border-stone-200/50">
              <div className="flex items-start gap-4 p-4 bg-white/80 rounded-xl">
                <BookOpen className="w-4 h-4 text-stone-400 mt-1" />
                <div className="space-y-2">
                  <p className="text-[11px] font-bold text-stone-700 font-serif">文化内涵解析</p>
                  <p className="text-[10px] text-stone-400 leading-relaxed font-serif">当前选择包含“羊角纹”，象征着羌族对生命的崇拜。建议搭配朱红色调以增强原生态质感。</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-4 h-4 text-green-600" />
                <label className="text-[11px] font-serif text-stone-600">文化合规性智能校验</label>
              </div>
              <div className="w-9 h-5 bg-primary rounded-full relative cursor-pointer shadow-inner">
                <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full shadow-sm"></div>
              </div>
            </div>
          </div>

          <button 
            onClick={startGen}
            disabled={isGenerating}
            className="w-full py-5 bg-primary text-white font-serif font-bold tracking-[0.3em] hover:bg-stone-900 transition-all rounded-xl shadow-xl shadow-primary/10 flex items-center justify-center gap-4 group disabled:bg-stone-300"
          >
            {isGenerating ? (
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                <Sparkles className="w-5 h-5 text-white" />
              </motion.div>
            ) : (
              <Sparkles className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
            )}
            {isGenerating ? 'AI 解析中...' : '开始智能生成'}
          </button>
        </div>
      </section>

      {/* Main Preview Area */}
      <section className="flex-1 flex flex-col p-8 lg:p-10 gap-8 h-full">
        <div className="flex-1 relative bg-white rounded-[2.5rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] group pattern-overlay">
          {/* Main Image View */}
          <div className="absolute inset-0 flex items-center justify-center p-12 lg:p-24 overflow-hidden">
             <motion.div 
               animate={{ 
                 scale: (zoom / 100) * (isGenerating ? 0.95 : 1),
                 opacity: isGenerating ? 0.4 : 1
               }}
               transition={{ duration: 0.5 }}
               className="relative w-full h-full"
             >
                <img 
                  src={currentPattern} 
                  className="w-full h-full object-contain transition-all duration-1000 shadow-2xl" 
                  alt="AI Generative Result"
                />
             </motion.div>
          </div>

          {/* Progress Overlay */}
          <AnimatePresence>
            {isGenerating && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-stone-50/20 backdrop-blur-md flex items-center justify-center z-20"
              >
                <div className="text-center space-y-6">
                  <div className="w-64 h-[1px] bg-stone-200 relative overflow-hidden">
                    <motion.div 
                      initial={{ left: '-100%' }}
                      animate={{ left: '100%' }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="absolute inset-y-0 w-1/2 bg-primary"
                    />
                  </div>
                  <p className="text-[10px] font-serif uppercase tracking-[0.5em] text-primary">美学向量解算中</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* UI Labels */}
          <div className="absolute top-10 left-10 flex items-center gap-4 z-10">
            <div className="px-6 py-2.5 bg-primary text-white font-serif text-sm backdrop-blur-md shadow-2xl rounded-sm tracking-widest">
              实时生成预览 #HQ-2024-001
            </div>
            <div className="px-4 py-2.5 bg-white/80 backdrop-blur-md text-stone-500 font-serif text-[10px] rounded-sm border border-stone-200/50 shadow-lg tracking-widest">
              RESOLUTION: 1024 x 1024
            </div>
          </div>

          {/* Floating Info */}
          <div className="absolute top-10 right-10 z-10">
            <button className="w-12 h-12 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-stone-500 hover:text-primary transition-all shadow-xl border border-stone-100 border-white">
              <Info className="w-5 h-5" />
            </button>
          </div>

          {/* Zoom & Grid Controls */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-6 bg-white/95 backdrop-blur-xl px-10 py-4 rounded-full shadow-2xl border border-stone-100 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all z-10">
            <button onClick={() => setZoom(z => Math.max(z - 10, 50))} className="text-stone-400 hover:text-primary transition-colors"><ZoomOut className="w-5 h-5" /></button>
            <span className="text-[10px] font-manrope font-bold text-stone-500 w-12 text-center">{zoom}%</span>
            <button onClick={() => setZoom(z => Math.min(z + 10, 200))} className="text-stone-400 hover:text-primary transition-colors"><ZoomIn className="w-5 h-5" /></button>
            <div className="w-[1px] h-4 bg-stone-200 mx-2"></div>
            <button className="text-stone-400 hover:text-primary transition-colors"><Grid className="w-5 h-5" /></button>
            <button className="text-stone-400 hover:text-primary transition-colors"><Maximize2 className="w-5 h-5" /></button>
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex items-center justify-between bg-white/50 p-5 rounded-3xl border border-stone-200/30 backdrop-blur-xl shadow-sm">
          <div className="flex gap-4">
            <button 
              onClick={() => {setParams({density: 65, thickness: 50}); setZoom(100); setPrompt("");}}
              className="px-6 py-3 bg-white border border-stone-200 text-stone-600 font-serif text-sm hover:bg-stone-50 transition-all flex items-center gap-2 rounded-xl shadow-sm"
            >
              <RotateCcw className="w-4 h-4" />
              <span>重置参数</span>
            </button>
            <button className="px-6 py-3 bg-white border border-stone-200 text-stone-600 font-serif text-sm hover:border-primary/30 hover:text-primary transition-all flex items-center gap-2 rounded-xl shadow-sm group">
              <Heart className="w-4 h-4 group-hover:fill-primary transition-all" />
              <span>存入纹库</span>
            </button>
          </div>
          <div className="flex gap-4">
            <button className="px-8 py-3 bg-stone-900 text-white font-serif text-sm hover:bg-stone-800 transition-all flex items-center gap-2 rounded-xl shadow-lg group">
              <Download className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
              <span>导出 4K 高清</span>
            </button>
            <button className="px-8 py-3 border-2 border-primary text-primary font-serif font-bold text-sm hover:bg-primary hover:text-white transition-all flex items-center gap-3 rounded-xl group shadow-lg">
              <Box className="w-5 h-5" />
              <span>3D 数字化打样</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

// --- View: COMMERCIAL ---
function CommercialView() {
  const [template, setTemplate] = useState('tshirt');
  const [isApplying, setIsApplying] = useState(false);

  const templates = [
    { id: 'tshirt', name: '民族廓形 T恤', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCW3CvB2OHC8WLcFvlU6QtzvD9j5SDsGyUdxY-IvSxBptWP4bSIX2YY-e2T48MrRh1FrzkoKQey8-ExT4mSXRtOgYT_PspDX_c97n-zFpL8JgWRGpiqXcGTv3zH5H7I-xDovazmWMoZhDwPWATWhAuzSC1XmEk79t7EUBIC44BTDbS9H0RJ4FT257XgB9n5Q9oE-E-FnmU5lrmzdmdp9Ty-0ve5yE9AWr1uLI2IYTxgqMUvty1xhW811NpaTztF8ZyiTyhucTmXMIU' },
    { id: 'tea', name: '“云雷”雅致礼盒', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDq-7V3nR8Q9RnM75rY5AfVB-U-VB6LDs6U4Cb28RPh6Hc6OY_2VNRrUp9jj3cLe_AJXq4ctnS7-T5iygK9HeS2GaerfCnAumCzCWAQklbHzanUg1wAKcEb7fvP-rVrlC0l9-IEKKqeE89JFV1FqDJnziYZzj8ItNEAczsuId0fFCfWo3sfd0ufYtrdLHAhPWZaTVCYMOjFEBV6lwPqPdRp-uXFshC5Ke37Y4XcXyM6XeO5k4PXLhI8Z8mXmtejHtDUpjTeOJrG31w' },
    { id: 'silk', name: '非遗真丝长巾', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFLE0jJEFili2fx6qHpYzcb4omKzpI1q8ro_67aHYDiIb-TJLFu7TyfjqfZgIStL9KIVGlwiYEg_aByZNBgt2kVYDMsRjm7Q_kbp0OnsybAU4T_HdepO0jG6RAyrehNsSCe2WW9FSTzVlQkPpqEqnZ9NOWTYkGNwPc1glmnqnTdDop-DotxC6j-buQVSo6xpu2OScA_GJlvZoq4hhEMe8E2cnA1482V9R4Ny6rKaiajMfEC21CdqEH8pNWi7qwM_a8BELiv4EdOiI' },
  ];

  const handleApply = () => {
    setIsApplying(true);
    setTimeout(() => setIsApplying(false), 1500);
  };

  return (
    <div className="pt-32 pb-20 px-8 lg:px-12 bg-stone-50 min-h-screen">
      <div className="max-w-[1920px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Template Selector */}
        <div className="lg:col-span-3 space-y-12">
          <div className="space-y-4">
            <span className="text-primary font-serif tracking-[0.4em] text-sm uppercase">Commercial Application</span>
            <h2 className="text-4xl font-serif">纹用：一键预览</h2>
            <p className="text-stone-500 text-sm leading-relaxed">
              将纹样基因直接映射到商业模板。支持 3D 光影自动适配与四色印刷文件导出。
            </p>
          </div>

          <div className="space-y-6">
            <span className="text-[10px] font-serif uppercase tracking-widest text-stone-400">选择应用模板</span>
            <div className="space-y-4">
              {templates.map((t) => (
                <button 
                  key={t.id}
                  onClick={() => setTemplate(t.id)}
                  className={`w-full group relative aspect-video overflow-hidden border transition-all cursor-pointer ${template === t.id ? 'border-primary ring-1 ring-primary' : 'border-stone-200'}`}
                >
                  <img src={t.img} className="w-full h-full object-cover transition-all" />
                  <div className="absolute inset-0 bg-stone-900/5 group-hover:bg-transparent" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-black/20 to-transparent" />
                  <span className="absolute bottom-4 left-4 text-xs font-serif text-white drop-shadow-md">{t.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mockup Preview */}
        <div className="lg:col-span-9 space-y-8">
          <div className="bg-white border border-stone-200 shadow-sm relative min-h-[700px] flex items-center justify-center group overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div 
                key={template}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative w-full h-full p-20 flex items-center justify-center"
              >
                <img 
                  src={templates.find(t => t.id === template)?.img} 
                  className="max-h-[600px] w-auto shadow-2xl transition-all duration-700" 
                />
                
                {/* Simulated Applied Pattern Overlay */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isApplying ? 0 : 0.6 }}
                  className="absolute inset-0 mix-blend-overlay pointer-events-none flex items-center justify-center"
                >
                  <div className="w-[300px] h-[300px] bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuCf2OTSL2u-cei3vBf95fwXQEu1jYXU0EYaIW03Di2j7mphBGOUjhPA_7q2sbXL7swCgNXUsuzsmYviiIni2RLMgt4hzFiEhFHuFFVfH6xgl_94B6lC23ql1M4baFHPnvOb6u7Yx1lJzYvwe-pqFTqawiOVRIGaxqZETOJNMhSSAIfNasBb5b7eaRnDUeYMoCQ97eq3T4niCz7M7PlI2QXEBZGN5XOLcgiZ2dPaLUd-immS8FGK61mKQav6_4vMD9hF8nq4-vldCRc')] bg-contain bg-no-repeat opacity-40 blur-[0.5px]" />
                </motion.div>

                <div className="absolute top-8 left-8 flex items-center gap-3 bg-white/90 backdrop-blur px-4 py-2 border border-stone-100 shadow-sm">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] font-serif uppercase tracking-widest text-stone-900">3D 光影适配已开启</span>
                </div>
              </motion.div>
            </AnimatePresence>

            {isApplying && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 bg-white/40 backdrop-blur-sm flex items-center justify-center">
                <span className="text-[10px] font-serif uppercase tracking-[0.4em] text-primary">正在映射拓扑结构</span>
              </motion.div>
            )}
          </div>

          <div className="flex justify-between items-center bg-white p-8 border border-stone-200">
            <div className="flex gap-8">
              <div className="space-y-1">
                <span className="text-[10px] font-serif uppercase tracking-widest text-stone-400 block">物料材质</span>
                <p className="text-sm">重磅丝光棉 (320g)</p>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-serif uppercase tracking-widest text-stone-400 block">建议工艺</span>
                <p className="text-sm">数码直喷 / 丝网补色</p>
              </div>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={handleApply}
                className="bg-stone-900 text-white px-10 py-5 font-serif text-sm tracking-widest hover:bg-primary transition-all flex items-center gap-4 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                导出生产文件 (PDF/AI)
              </button>
              <button className="border border-stone-200 px-10 py-5 font-serif text-sm tracking-widest hover:border-primary transition-all cursor-pointer">
                连接本地供应链
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- View: ECOSYSTEM ---
function EcoView() {
  const stats = [
    { label: '传承人数字化入驻', val: '1,504' },
    { label: '品牌授权成交额', val: '¥2.4M' },
    { label: 'AI 生成响应次数', val: '428K' },
    { label: '非遗版税分成', val: '¥380K' },
  ];

  return (
    <div className="pt-32 pb-20 px-8 lg:px-12 bg-[#F9F8F6] min-h-screen">
      <div className="max-w-[1920px] mx-auto space-y-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
          <div className="space-y-6">
            <span className="text-primary font-serif tracking-[0.4em] text-sm uppercase">Co-Creation Ecology</span>
            <h2 className="text-5xl lg:text-6xl font-serif leading-tight">传承：多方共赢生态</h2>
            <p className="text-stone-500 text-lg leading-relaxed liu-bai max-w-xl">
              构建“文化保护—AI设计—商业应用”的全链路闭环。我们让手艺人获得尊严，让品牌拥有灵魂，让设计师释放效率。
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8">
            {stats.map((s, i) => (
              <div key={i} className="p-8 bg-white border border-stone-100 shadow-sm relative group overflow-hidden">
                <div className="absolute -right-4 -bottom-4 text-stone-50 text-6xl font-serif group-hover:text-primary/5 transition-colors">0{i+1}</div>
                <span className="text-[10px] font-serif uppercase tracking-widest text-stone-400 mb-2 block">{s.label}</span>
                <p className="text-2xl font-serif text-stone-900">{s.val}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { title: '致传承人', icon: Pencil, desc: '我们将线下手稿转化为永恒的数字资产，通过商用授权模式，让您在每一次设计调用中获得版税分成。' },
            { title: '致品牌方', icon: Building, desc: '低成本获取正版授权的高级文化视觉。摆脱同质化竞争，在每一件包装上讲述正宗的汉羌故事。' },
            { title: '致设计师', icon: Palette, desc: '释放重复劳动。由 AI 处理排版与适配，您只需负责审美决策。缩短 80% 的工作流周期。' },
          ].map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-12 bg-white border border-stone-200 group hover:border-primary transition-all duration-500"
            >
              <div className="w-16 h-16 bg-stone-50 flex items-center justify-center mb-8 group-hover:bg-primary transition-colors">
                <item.icon className="w-6 h-6 text-stone-400 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-serif mb-6">{item.title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed mb-12">{item.desc}</p>
              <button className="flex items-center gap-3 text-[10px] font-serif uppercase tracking-widest text-primary border-b border-primary/20 pb-1 hover:border-primary transition-all cursor-pointer">
                参与合作计划 →
              </button>
            </motion.div>
          ))}
        </div>

        {/* Global Impact Map Visualization Simulation */}
        <div className="relative aspect-[21/9] bg-stone-900 rounded-sm overflow-hidden flex items-center justify-center group">
          <Globe className="absolute w-[80%] h-[80%] text-white/5 animate-pulse" />
          <div className="relative z-10 text-center space-y-6">
            <h3 className="text-3xl font-serif text-white">连接汉中与世界</h3>
            <p className="text-stone-400 text-sm italic tracking-widest">目前已覆盖全球 12 个国家的文创设计机构</p>
            <div className="flex justify-center gap-4">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <div className="w-2 h-2 rounded-full bg-primary/40" />
              <div className="w-2 h-2 rounded-full bg-primary/20" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-stone-50 border-t border-stone-200 py-20 px-8 lg:px-12">
      <div className="max-w-[1920px] mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="space-y-4 text-center md:text-left">
          <span className="text-2xl font-serif font-bold text-primary">汉羌纹语</span>
          <p className="text-[10px] tracking-widest text-stone-400 uppercase">Digital Heritage & AI Innovation</p>
          <p className="text-xs text-stone-400">© 2024 汉羌纹语. 以数字之光，映非遗之美。</p>
        </div>
        <div className="flex flex-wrap justify-center gap-8 lg:gap-12 text-stone-500 font-serif text-xs tracking-widest">
          {['文化档案馆', '商业授权', '技术文档', '隐私政策'].map(item => (
            <a key={item} className="hover:text-primary transition-colors underline decoration-stone-200 underline-offset-8" href="#">{item}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [view, setView] = useState<View>('home');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  return (
    <div className="min-h-screen selection:bg-primary/10 selection:text-primary">
      <ScrollProgress />
      <Navbar onNavigate={setView} currentView={view} />
      
      <main className="min-h-screen overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            {view === 'home' && <HomeView onNavigate={setView} />}
            {view === 'archive' && <ArchiveView />}
            {view === 'studio' && <StudioView />}
            {view === 'commercial' && <CommercialView />}
            {view === 'eco' && <EcoView />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
