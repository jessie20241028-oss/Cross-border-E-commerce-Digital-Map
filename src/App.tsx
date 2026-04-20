
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, TrendingUp, Anchor, ShieldCheck, Box, Calculator, Users, FileText, ChevronRight, X, Globe } from 'lucide-react';
import { provinceData, ProvinceData, IndustrialBelt } from './data/industrialBelts';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Simple simplified SVG paths for China Provinces (for demo purposes)
// In a real app we'd use TopoJSON/GeoJSON but this ensures it works offline/instantly.
const CHINA_SVG_PATHS = [
  { id: "guangdong", name: "广东", d: "M750,450 L770,450 L780,470 L760,480 L740,475 Z", color: "#FF6B6B" },
  { id: "zhejiang", name: "浙江", d: "M820,380 L840,390 L835,410 L815,405 Z", color: "#4D96FF" },
  { id: "jiangsu", name: "江苏", d: "M810,340 L830,350 L835,375 L815,385 L805,360 Z", color: "#6BCB77" },
  { id: "fujian", name: "福建", d: "M790,410 L815,415 L820,440 L795,445 Z", color: "#FFD93D" },
  { id: "shandong", name: "山东", d: "M780,310 L810,315 L820,345 L775,340 Z", color: "#9575CD" },
  { id: "hebei", name: "河北", d: "M760,260 L785,270 L780,310 L750,305 L745,280 Z", color: "#FF9F43" },
  { id: "beijing", name: "北京", d: "M765,280 L775,282 L774,292 L764,290 Z", color: "#E91E63" },
  { id: "shanghai", name: "上海", d: "M825,370 L832,372 L831,378 L824,376 Z", color: "#00BCD4" },
  { id: "henan", name: "河南", d: "M730,310 L770,315 L765,360 L725,355 Z", color: "#81C784" },
  { id: "hunan", name: "湖南", d: "M715,410 L745,415 L740,460 L710,455 Z", color: "#AED581" },
  { id: "sichuan", name: "四川", d: "M620,350 L680,355 L670,420 L610,410 Z", color: "#FFB74D" },
  { id: "others", name: "中西部", d: "M300,200 L610,200 L600,450 L300,450 Z", color: "#ECEFF1" }
];

export default function App() {
  const [activeView, setActiveView] = useState<'map' | 'data' | 'resources' | 'trends'>('map');
  const [selectedProvinceId, setSelectedProvinceId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredProvinceId, setHoveredProvinceId] = useState<string | null>(null);
  const [showCalculator, setShowCalculator] = useState(false);

  // Calculator State
  const [calcData, setCalcData] = useState({
    category: "智能穿戴 (推荐: 深圳/东莞)",
    price: 50,
    quantity: 500,
    shippingFee: 5,
    vat: 0.2
  });
  const [calcResult, setCalcResult] = useState<any>(null);

  const handleCalculate = () => {
    const totalCost = (calcData.price + calcData.shippingFee) * calcData.quantity;
    const estimatedSalePrice = calcData.price * 3.5; // Average markup
    const totalRevenue = estimatedSalePrice * calcData.quantity;
    const profit = totalRevenue - totalCost - (totalRevenue * calcData.vat);
    
    setCalcResult({
      totalCost,
      totalRevenue,
      profit,
      margin: ((profit / totalRevenue) * 100).toFixed(1)
    });
  };

  const selectedProvince = useMemo(() => 
    provinceData.find(p => p.id === selectedProvinceId),
    [selectedProvinceId]
  );

  const filteredBelts = useMemo(() => {
    if (!searchQuery) return [];
    return provinceData.flatMap(p => 
      p.belts.filter(b => 
        b.name.includes(searchQuery) || 
        b.category.includes(searchQuery) ||
        b.keyProducts.some(kp => kp.includes(searchQuery))
      ).map(b => ({ ...b, provinceName: p.name }))
    );
  }, [searchQuery]);

  const getProvinceStatusColor = (provinceId: string) => {
    const province = provinceData.find(p => p.id === provinceId);
    if (!province || province.belts.length === 0) return "#ECEFF1"; // Default for others
    
    // Simple logic: if any belt is Mature, the province is 'Mature' (high priority)
    // If no mature but some growth, it's 'Growth'
    const levels = province.belts.map(b => b.level);
    if (levels.includes('Mature')) return "#F87171"; // red-400
    if (levels.includes('Growth')) return "#60A5FA"; // blue-400
    return "#E5E7EB"; // gray-200
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans selection:bg-orange-100 selection:text-orange-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-200">
            <Globe className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">中国跨境电商产业带地图</h1>
            <p className="text-xs text-gray-400 font-medium uppercase tracking-widest">Cross-border E-commerce Digital Map</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setShowCalculator(!showCalculator)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-full text-sm font-medium transition-all"
          >
            <Calculator className="w-4 h-4 text-orange-500" />
            <span>选品计算器</span>
          </button>
          <div className="h-6 w-px bg-gray-200" />
          <nav className="flex items-center gap-6">
            <button 
              onClick={() => setActiveView('map')}
              className={cn("text-sm font-semibold transition-colors", activeView === 'map' ? "text-orange-500" : "hover:text-orange-500")}
            >
              互动地图
            </button>
            <button 
              onClick={() => setActiveView('data')}
              className={cn("text-sm font-semibold transition-colors", activeView === 'data' ? "text-orange-500" : "hover:text-orange-500")}
            >
              数据中心
            </button>
            <button 
              onClick={() => setActiveView('resources')}
              className={cn("text-sm font-semibold transition-colors", activeView === 'resources' ? "text-orange-500" : "hover:text-orange-500")}
            >
              资源对接
            </button>
            <button 
              onClick={() => setActiveView('trends')}
              className={cn("text-sm font-semibold transition-colors", activeView === 'trends' ? "text-orange-500" : "hover:text-orange-500")}
            >
              趋势简报
            </button>
          </nav>
        </div>
      </header>

  <main className="flex h-[calc(100vh-73px)] relative overflow-hidden">
    {activeView === 'map' ? (
      <div className="flex flex-row w-full h-full relative overflow-hidden">
        {/* Sidebar */}
        <aside className="w-80 border-r border-gray-100 bg-white flex flex-col z-20">
          <div className="p-6">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
              <input 
                type="text" 
                placeholder="搜索产业带/品类/货源地..." 
                className="w-full bg-gray-50 border-none rounded-xl py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-orange-500 transition-all outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-6">
            {searchQuery ? (
              <section>
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">搜索结果</h3>
                <div className="space-y-3">
                  {filteredBelts.map((belt, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-gray-50 rounded-xl hover:bg-orange-50 cursor-pointer border border-transparent hover:border-orange-100 transition-all group"
                      onClick={() => {
                        const p = provinceData.find(item => item.belts.some(b => b.name === belt.name));
                        if (p) setSelectedProvinceId(p.id);
                      }}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-sm font-bold group-hover:text-orange-600">{belt.name}</span>
                        <span className="text-[10px] bg-white px-2 py-0.5 rounded-full border border-gray-100 font-bold">{belt.provinceName}</span>
                      </div>
                      <p className="text-xs text-gray-500 line-clamp-1">{belt.description}</p>
                    </motion.div>
                  ))}
                  {filteredBelts.length === 0 && (
                    <div className="text-center py-10">
                      <p className="text-sm text-gray-400">未找到相关产业带</p>
                    </div>
                  )}
                </div>
              </section>
            ) : (
              <>
                <section>
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">热门推荐</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {["深圳电子", "义乌小商品", "晋江鞋履", "威海渔具"].map(item => (
                      <button key={item} className="p-3 bg-gray-50 hover:bg-orange-50 rounded-xl text-xs font-bold text-center transition-colors">
                        {item}
                      </button>
                    ))}
                  </div>
                </section>

                <section>
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">重点省份概览</h3>
                  <div className="space-y-2">
                    {provinceData.map(p => (
                      <button 
                        key={p.id}
                        onClick={() => setSelectedProvinceId(p.id)}
                        onMouseEnter={() => setHoveredProvinceId(p.id)}
                        onMouseLeave={() => setHoveredProvinceId(null)}
                        className={cn(
                          "w-full flex items-center justify-between p-4 rounded-xl text-left transition-all group",
                          selectedProvinceId === p.id ? "bg-orange-600 text-white shadow-lg" : "hover:bg-gray-100"
                        )}
                      >
                        <div>
                          <p className="text-sm font-bold">{p.name}</p>
                          <p className={cn("text-[10px]", selectedProvinceId === p.id ? "text-orange-100" : "text-gray-400 font-medium")}>
                            {p.belts.length} 个核心产业带
                          </p>
                        </div>
                        <ChevronRight className={cn("w-4 h-4 opacity-0 group-hover:opacity-100 transition-all", selectedProvinceId === p.id && "opacity-100")} />
                      </button>
                    ))}
                  </div>
                </section>
              </>
            )}
          </div>
        </aside>

        {/* Map Area */}
        <section className="flex-1 bg-white relative">
          <div className="absolute inset-0 pattern-grid-slate-100 [mask-image:radial-gradient(ellipse_at_center,white,transparent)] pointer-events-none" />
          
          {/* Legend */}
          <div className="absolute bottom-10 left-10 p-4 bg-white/80 backdrop-blur rounded-2xl border border-gray-100 shadow-sm space-y-3 z-10">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <span className="text-xs font-bold text-gray-600">成熟型 (热度 {">"} 90)</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-blue-400" />
              <span className="text-xs font-bold text-gray-600">成长型 (热度 80-90)</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-gray-200" />
              <span className="text-xs font-bold text-gray-600">潜力型 (中西部地区)</span>
            </div>
          </div>

          <div className="w-full h-full flex items-center justify-center p-12">
            <svg 
              viewBox="0 0 1000 600" 
              className="w-full max-w-4xl h-auto drop-shadow-2xl"
            >
              {CHINA_SVG_PATHS.map((prov) => (
                <motion.path
                  key={prov.id}
                  d={prov.d}
                  fill={
                    selectedProvinceId === prov.id ? "#F97316" : 
                    hoveredProvinceId === prov.id ? "#FB923C" : 
                    getProvinceStatusColor(prov.id)
                  }
                  stroke={selectedProvinceId === prov.id ? "#FFF" : "rgba(255,255,255,0.5)"}
                  strokeWidth={selectedProvinceId === prov.id ? 2 : 1}
                  className="cursor-pointer transition-all transition-duration-300"
                  whileHover={{ scale: 1.02, filter: "brightness(1.1)" }}
                  onClick={() => setSelectedProvinceId(prov.id)}
                  onMouseEnter={() => setHoveredProvinceId(prov.id)}
                  onMouseLeave={() => setHoveredProvinceId(null)}
                />
              ))}
              
              {/* Labels for major provinces */}
              {CHINA_SVG_PATHS.map((prov) => (
                <text
                  key={`text-${prov.id}`}
                  x={(() => {
                    // Rough logic for label positioning based on path centers
                    if (prov.id === "guangdong") return 760;
                    if (prov.id === "zhejiang") return 825;
                    if (prov.id === "jiangsu") return 820;
                    if (prov.id === "fujian") return 805;
                    if (prov.id === "shandong") return 795;
                    if (prov.id === "hebei") return 765;
                    if (prov.id === "beijing") return 755;
                    if (prov.id === "shanghai") return 845;
                    if (prov.id === "henan") return 750;
                    if (prov.id === "hunan") return 730;
                    if (prov.id === "sichuan") return 645;
                    return 450;
                  })()}
                  y={(() => {
                    if (prov.id === "guangdong") return 465;
                    if (prov.id === "zhejiang") return 395;
                    if (prov.id === "jiangsu") return 355;
                    if (prov.id === "fujian") return 430;
                    if (prov.id === "shandong") return 330;
                    if (prov.id === "hebei") return 285;
                    if (prov.id === "beijing") return 275;
                    if (prov.id === "shanghai") return 375;
                    if (prov.id === "henan") return 335;
                    if (prov.id === "hunan") return 435;
                    if (prov.id === "sichuan") return 385;
                    return 320;
                  })()}
                  fill={selectedProvinceId === prov.id ? "#FFF" : "#4A5568"}
                  fontSize="12"
                  fontWeight="bold"
                  textAnchor="middle"
                  className="pointer-events-none select-none"
                >
                  {prov.name}
                </text>
              ))}
            </svg>
          </div>

          {/* Drill-down Detail Panel Logic... */}
          <AnimatePresence>
            {selectedProvince && activeView === 'map' && (
              <motion.div 
                initial={{ x: 400 }}
                animate={{ x: 0 }}
                exit={{ x: 400 }}
                className="absolute right-0 top-0 bottom-0 w-[420px] bg-white shadow-2xl border-l border-gray-100 z-30 flex flex-col"
              >
                <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-orange-50/30">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center border border-orange-100">
                      <MapPin className="text-orange-500 w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-gray-900">{selectedProvince.name}</h2>
                      <p className="text-xs text-gray-500 font-medium">跨境电商深度扫描</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedProvinceId(null)}
                    className="p-2 hover:bg-white rounded-full transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-400" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-8">
                  {/* Summary */}
                  <section>
                    <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-3">区域优势概览</h4>
                    <p className="text-sm leading-relaxed text-gray-600 font-medium italic">
                      “{selectedProvince.description}”
                    </p>
                  </section>

                  {/* Infrastructure */}
                  <section className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-2xl">
                      <div className="flex items-center gap-2 mb-2">
                        <Anchor className="w-3 h-3 text-blue-500" />
                        <span className="text-[10px] font-bold text-gray-400 uppercase">主要港口</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {selectedProvince.ports.map(port => (
                          <span key={port} className="text-xs font-bold text-gray-700">{port}</span>
                        ))}
                      </div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-2xl">
                      <div className="flex items-center gap-2 mb-2">
                        <ShieldCheck className="w-3 h-3 text-green-500" />
                        <span className="text-[10px] font-bold text-gray-400 uppercase">综试区中心</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {selectedProvince.zones.map(zone => (
                          <span key={zone} className="text-xs font-bold text-gray-700">{zone}</span>
                        ))}
                      </div>
                    </div>
                  </section>

                  {/* Industrial Belts List */}
                  <section>
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">核心产业带 (Database)</h4>
                      <span className="text-[10px] bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-bold">
                        {selectedProvince.belts.length} 产业带
                      </span>
                    </div>
                    <div className="space-y-4">
                      {selectedProvince.belts.map((belt, idx) => (
                        <div key={idx} className="group relative bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-xl hover:shadow-gray-200/50 transition-all">
                          <div className="flex justify-between items-start mb-2">
                            <div className="flex flex-col gap-1">
                              <h5 className="text-base font-black text-gray-900 group-hover:text-orange-600 transition-colors">{belt.name}</h5>
                              <span className={cn(
                                "text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full w-fit border",
                                belt.level === 'Mature' ? "bg-red-50 text-red-600 border-red-100" :
                                belt.level === 'Growth' ? "bg-blue-50 text-blue-600 border-blue-100" :
                                "bg-gray-50 text-gray-600 border-gray-100"
                              )}>
                                {belt.level === 'Mature' ? '成熟型' : belt.level === 'Growth' ? '成长型' : '潜力型'}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <TrendingUp className="w-3 h-3 text-orange-500" />
                              <span className="text-[10px] font-black text-orange-500">{belt.hotScore}</span>
                            </div>
                          </div>
                          <p className="text-xs text-gray-500 mb-4">{belt.description}</p>
                          <div className="flex flex-wrap gap-2">
                            {belt.keyProducts.map(prod => (
                              <span key={prod} className="px-3 py-1 bg-gray-50 rounded-full text-[10px] font-bold text-gray-600 border border-gray-100 group-hover:border-orange-100 transition-colors">
                                {prod}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* SellerSprite Data Mock */}
                  <section className="p-6 bg-gradient-to-br from-indigo-900 to-indigo-800 rounded-3xl text-white">
                    <div className="flex items-center gap-2 mb-4">
                      <TrendingUp className="w-4 h-4 text-cyan-300" />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-200">卖家精灵·大数据指数</span>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center text-sm font-medium">
                        <span>近期热销指数</span>
                        <span className="text-cyan-300">↑ 24%</span>
                      </div>
                      <div className="flex justify-between items-center text-sm font-medium">
                        <span>均品类毛利率</span>
                        <span className="text-cyan-300">32.5%</span>
                      </div>
                      <div className="mt-4 pt-4 border-t border-indigo-700/50 flex items-center justify-between">
                        <span className="text-[10px] text-indigo-300">数据最后同步: 2小时前</span>
                        <button className="text-[10px] font-bold underline underline-offset-4">查看完整报告</button>
                      </div>
                    </div>
                  </section>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </div>
    ) : activeView === 'data' ? (
          <div className="flex-1 overflow-y-auto p-12 bg-white">
            <div className="max-w-6xl mx-auto space-y-12">
              <header>
                <h2 className="text-4xl font-black mb-2">产业带大数据中心</h2>
                <p className="text-gray-500">实时扫描全国跨境供应链宏观指标</p>
              </header>
              
              <div className="grid grid-cols-4 gap-6">
                {[
                  { label: "活跃产业带", value: "852", unit: "个", trend: "+12%" },
                  { label: "核心工厂数", value: "4.2", unit: "万", trend: "+8.4%" },
                  { label: "年出口总值", value: "2.1", unit: "万亿", trend: "+15.6%" },
                  { label: "物流吞吐量", value: "9.8", unit: "M TEU", trend: "+5.1%" },
                ].map((stat, i) => (
                  <div key={i} className="bg-gray-50 p-6 rounded-3xl border border-gray-100">
                    <p className="text-xs font-bold text-gray-400 uppercase mb-4 tracking-widest">{stat.label}</p>
                    <div className="flex items-end gap-1">
                      <span className="text-4xl font-black">{stat.value}</span>
                      <span className="text-sm font-bold text-gray-400 pb-1">{stat.unit}</span>
                    </div>
                    <p className="text-xs font-bold text-green-500 mt-2">{stat.trend} 同比增长</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div className="bg-white border border-gray-100 p-8 rounded-3xl shadow-sm">
                  <h4 className="text-lg font-black mb-6">品类分布饼图 (Top 6)</h4>
                  <div className="space-y-4">
                    {[
                      { cat: "电子通讯", val: 35, color: "bg-orange-500" },
                      { cat: "服装服饰", val: 28, color: "bg-blue-500" },
                      { cat: "家居家装", val: 15, color: "bg-indigo-500" },
                      { cat: "汽配机械", val: 12, color: "bg-emerald-500" },
                      { cat: "美妆个护", val: 6, color: "bg-pink-500" },
                      { cat: "其他", val: 4, color: "bg-gray-300" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-4">
                        <div className={cn("w-3 h-3 rounded-full", item.color)} />
                        <span className="text-sm font-bold flex-1">{item.cat}</span>
                        <div className="w-48 bg-gray-100 h-2 rounded-full overflow-hidden">
                          <div className={cn("h-full", item.color)} style={{ width: `${item.val}%` }} />
                        </div>
                        <span className="text-sm font-black w-8 text-right">{item.val}%</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-indigo-900 p-8 rounded-3xl text-white">
                  <h4 className="text-lg font-black mb-6">物流时效监测点</h4>
                  <div className="space-y-6">
                    {[
                      { route: "深圳 -> 洛杉矶", days: "14-18 Days", status: "稳定" },
                      { route: "宁波 -> 鹿特丹", days: "28-32 Days", status: "拥堵" },
                      { route: "广州 -> 新加坡", days: "5-7 Days", status: "极速" },
                    ].map((route, i) => (
                      <div key={i} className="bg-indigo-800/50 p-4 rounded-xl flex justify-between items-center">
                        <div>
                          <p className="text-xs font-bold text-indigo-300 uppercase">{route.route}</p>
                          <p className="text-xl font-black">{route.days}</p>
                        </div>
                        <span className={cn(
                          "px-2 py-1 rounded-md text-[10px] font-black",
                          route.status === '拥堵' ? "bg-red-500" : "bg-cyan-500"
                        )}>{route.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : activeView === 'resources' ? (
          <div className="flex-1 overflow-y-auto p-12 bg-white">
            <div className="max-w-6xl mx-auto space-y-12">
              <header className="flex justify-between items-end">
                <div>
                  <h2 className="text-4xl font-black mb-2">优质工厂对接墙</h2>
                  <p className="text-gray-500">已入驻 14,203 家通过核验的潜力供应链企业</p>
                </div>
                <div className="flex gap-2">
                  <button className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold">我要入驻</button>
                  <button className="px-6 py-3 bg-gray-50 rounded-xl font-bold">申请代找工厂</button>
                </div>
              </header>

              <div className="grid grid-cols-3 gap-6">
                {[
                  { name: "极客声学科技", province: "广东", tags: ["智能音箱", "高新技术"], rating: 4.9, active: "5分钟前" },
                  { name: "海宁丝路针织", province: "浙江", tags: ["真丝", "定制加工"], rating: 4.8, active: "1小时前" },
                  { name: "威海浪尖钓具", province: "山东", tags: ["碳纤维", "专利产品"], rating: 4.7, active: "3小时前" },
                  { name: "佛山意美家私", province: "广东", tags: ["办公椅", "欧洲标准"], rating: 4.9, active: "刚更新" },
                  { name: "泉州动感体育", province: "福建", tags: ["瑜伽服", "柔性生产"], rating: 4.8, active: "2小时前" },
                  { name: "苏州霓裳阁", province: "江苏", tags: ["高端婚纱", "支持一件代发"], rating: 4.9, active: "10分钟前" },
                ].map((factory, i) => (
                  <div key={i} className="group p-6 bg-white border border-gray-100 rounded-3xl hover:shadow-2xl hover:shadow-indigo-100 transition-all">
                    <div className="flex justify-between mb-4">
                      <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 font-black">
                        {factory.name[0]}
                      </div>
                      <span className="text-[10px] text-gray-400 font-bold">{factory.active}活跃</span>
                    </div>
                    <h5 className="font-black text-lg mb-1">{factory.name}</h5>
                    <p className="text-xs text-gray-500 font-bold mb-4">{factory.province} · 生产型商号</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {factory.tags.map(t => <span key={t} className="px-2 py-0.5 bg-gray-50 rounded-md text-[10px] font-bold text-gray-600">{t}</span>)}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <TrendingUp className="w-3 h-3 text-orange-500" />
                        <span className="text-sm font-black text-gray-900">{factory.rating}</span>
                      </div>
                      <button className="px-4 py-2 bg-orange-500 text-white rounded-lg text-xs font-black shadow-lg shadow-orange-100 transition-all active:scale-95">
                        立即联系
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-12 bg-white">
            <div className="max-w-5xl mx-auto space-y-12">
              <header>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-xs font-black mb-4">
                  <TrendingUp className="w-3 h-3" />
                  HOT TRENDS
                </div>
                <h2 className="text-4xl font-black mb-2">全球跨境趋势简报</h2>
                <p className="text-gray-500">结合 TikTok, Amazon 及产业带生产波动的深度洞见</p>
              </header>

              <div className="space-y-8">
                {[
                  {
                    title: "2024 春季家具趋势：极简户外风正在席卷北美市场",
                    desc: "佛山及安吉产业带近期订单量激增，铝合金支架类家具搜索热度上升 450%...",
                    date: "2024-04-20",
                    category: "家居家装",
                    region: "北美/欧洲"
                  },
                  {
                    title: "宠物智能用品：从‘自动喂食’转向‘情感交互’",
                    desc: "深圳及东莞供应链在尝试集成多模态大模型进入宠物摄像头，客单价预估提升 25%...",
                    date: "2024-04-19",
                    category: "电子产品",
                    region: "全球"
                  },
                  {
                    title: "汉服及其变体：TikTok 上的‘中国东方美学’新机遇",
                    desc: "山东菏泽产业带成功转型跨境，不仅是汉服，改良版的中式日常服饰在东南亚市场表现强劲...",
                    date: "2024-04-18",
                    category: "服装服饰",
                    region: "东南亚"
                  }
                ].map((news, i) => (
                  <div key={i} className="group flex gap-8 p-8 bg-gray-50 rounded-[40px] hover:bg-white border border-transparent hover:border-gray-100 hover:shadow-xl transition-all cursor-pointer">
                    <div className="w-32 h-32 bg-white rounded-3xl flex-shrink-0 flex items-center justify-center font-black text-2xl text-gray-200">
                      IMG
                    </div>
                    <div className="flex-1">
                      <div className="flex gap-4 mb-4">
                        <span className="text-[10px] font-black text-orange-500">{news.category}</span>
                        <span className="text-[10px] font-black text-gray-400">{news.region}</span>
                      </div>
                      <h4 className="text-xl font-black mb-2 group-hover:text-orange-600 transition-colors">{news.title}</h4>
                      <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed mb-4">{news.desc}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-400 font-bold">{news.date}</span>
                        <button className="flex items-center gap-2 text-xs font-black text-gray-900">
                          阅读深度报告 <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Floating Calculator Overlay */}
      <AnimatePresence>
        {showCalculator && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm"
          >
            <div className="bg-white rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden">
              <div className="p-8 border-b border-gray-100 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-black">选品成本计算器</h2>
                  <p className="text-sm text-gray-400">一键预估采购成本与拿货策略</p>
                </div>
                <button onClick={() => setShowCalculator(false)} className="p-2 hover:bg-gray-100 rounded-full">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase">目标品类</label>
                  <select 
                    value={calcData.category}
                    onChange={(e) => setCalcData({...calcData, category: e.target.value})}
                    className="w-full p-4 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-orange-500 font-bold"
                  >
                    <option>智能穿戴 (推荐: 深圳/东莞)</option>
                    <option>快时尚服饰 (推荐: 广州/泉州)</option>
                    <option>渔具户外 (推荐: 威海/临沂)</option>
                    <option>家居家具 (推荐: 佛山/安吉)</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">单件采购价 (CNY)</label>
                    <input 
                      type="number" 
                      value={calcData.price}
                      onChange={(e) => setCalcData({...calcData, price: Number(e.target.value)})}
                      className="w-full p-4 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-orange-500 font-bold" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">采购数量</label>
                    <input 
                      type="number" 
                      value={calcData.quantity}
                      onChange={(e) => setCalcData({...calcData, quantity: Number(e.target.value)})}
                      className="w-full p-4 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-orange-500 font-bold" 
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">头程运费/件 (CNY)</label>
                    <input 
                      type="number" 
                      value={calcData.shippingFee}
                      onChange={(e) => setCalcData({...calcData, shippingFee: Number(e.target.value)})}
                      className="w-full p-4 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-orange-500 font-bold" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">预估税率 (%)</label>
                    <input 
                      type="number" 
                      value={calcData.vat * 100}
                      onChange={(e) => setCalcData({...calcData, vat: Number(e.target.value) / 100})}
                      className="w-full p-4 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-orange-500 font-bold" 
                    />
                  </div>
                </div>

                {calcResult && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    className="p-6 bg-orange-50 rounded-2xl border border-orange-100 overflow-hidden"
                  >
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <p className="text-[10px] font-bold text-orange-500 mb-1">总投入成本</p>
                        <p className="text-xl font-black">¥{calcResult.totalCost.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-orange-500 mb-1">预估纯利润</p>
                        <p className="text-xl font-black text-green-600">¥{calcResult.profit.toLocaleString()}</p>
                      </div>
                      <div className="col-span-2">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-[10px] font-bold text-orange-500 uppercase">预估回报率 (ROI)</span>
                          <span className="text-sm font-black">{calcResult.margin}%</span>
                        </div>
                        <div className="w-full bg-orange-200 h-1.5 rounded-full">
                          <div className="bg-orange-500 h-full rounded-full" style={{ width: `${Math.min(calcResult.margin, 100)}%` }} />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                <button 
                  onClick={handleCalculate}
                  className="w-full py-5 bg-orange-500 text-white rounded-2xl font-black text-lg shadow-xl shadow-orange-200 hover:bg-orange-600 transition-all active:scale-[0.98]"
                >
                  {calcResult ? '重新估算' : '生成利润模型'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Info */}
      <footer className="fixed bottom-6 right-6 flex items-center gap-4">
        <div className="px-4 py-2 bg-white/80 backdrop-blur border border-gray-100 rounded-full shadow-lg flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] font-black text-gray-500 tracking-wider">实时在线: 12,042 位跨境卖家</span>
        </div>
      </footer>
    </div>
  );
}
