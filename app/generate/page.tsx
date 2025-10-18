'use client';

import Link from "next/link";
import { useState } from "react";

export default function GeneratePage() {
  const [prompt, setPrompt] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("realistic");
  const [selectedSize, setSelectedSize] = useState("1024x1024");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [generationInfo, setGenerationInfo] = useState<any>(null);

  const artStyles = [
    { id: "realistic", name: "写实风格", description: "逼真的照片效果", icon: "📸", gradient: "from-orange-500 to-red-500" },
    { id: "anime", name: "动漫风格", description: "日式动漫画风", icon: "🎌", gradient: "from-pink-500 to-purple-500" },
    { id: "oil_painting", name: "油画风格", description: "经典油画艺术", icon: "🎨", gradient: "from-yellow-500 to-orange-500" },
    { id: "watercolor", name: "水彩风格", description: "清新水彩画", icon: "💧", gradient: "from-blue-500 to-cyan-500" },
    { id: "sketch", name: "素描风格", description: "黑白素描画", icon: "✏️", gradient: "from-gray-500 to-gray-700" },
    { id: "cyberpunk", name: "赛博朋克", description: "未来科技感", icon: "🤖", gradient: "from-purple-500 to-pink-500" }
  ];

  const imageSizes = [
    { id: "1024x1024", name: "正方形 (1:1)", description: "1024×1024" },
    { id: "1024x1792", name: "竖版 (9:16)", description: "1024×1792" },
    { id: "1792x1024", name: "横版 (16:9)", description: "1792×1024" }
  ];

  const inspirationCategories = {
    characters: [
      "未来科幻风格的女性肖像",
      "古风汉服美女",
      "商务精英男士",
      "可爱卡通角色",
      "神秘魔法师",
      "现代都市女性"
    ],
    scenery: [
      "日落时分的海滩",
      "雪山湖泊倒影",
      "繁华都市夜景",
      "森林中的小木屋",
      "太空中的星球",
      "雨后的彩虹"
    ],
    art: [
      "抽象几何图案",
      "印象派花园",
      "超现实主义梦境",
      "极简主义设计",
      "波普艺术风格",
      "立体主义构图"
    ],
    space: [
      "星际穿越，黑洞，黑洞里冲出一辆快支离破碎的复古列车",
      "宇宙星空，银河系，星云，科幻太空站",
      "外星世界，奇异的星球表面，双恒星系统",
      "太空飞船，未来科技，星际旅行",
      "月球表面，地球升起，宇航员",
      "火星殖民地，红色星球，未来城市"
    ]
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setError(null);
    setGenerationInfo(null);

    try {
      // 添加风格提示词
      const stylePrompts = {
        realistic: "realistic, photorealistic, high quality",
        anime: "anime style, manga style, Japanese animation",
        oil_painting: "oil painting style, classical art, artistic",
        watercolor: "watercolor style, soft colors, artistic",
        sketch: "pencil sketch style, black and white, drawing",
        cyberpunk: "cyberpunk style, neon lights, futuristic, sci-fi"
      };

      const enhancedPrompt = `${prompt}, ${stylePrompts[selectedStyle as keyof typeof stylePrompts] || ""}`;

      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: enhancedPrompt,
          size: selectedSize,
          model: 'ep-20251017181412-xl6b2'
        })
      });

      if (!response.ok) {
        throw new Error(`API请求失败: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();

      if (data.data && data.data[0] && data.data[0].b64_json) {
        const base64Image = `data:image/png;base64,${data.data[0].b64_json}`;
        setGeneratedImage(base64Image);
        setGenerationInfo({
          created: data.created,
          revised_prompt: data.data[0].revised_prompt
        });
      } else {
        throw new Error('API返回数据格式错误');
      }
    } catch (error) {
      console.error('AI生成失败:', error);
      setError(error instanceof Error ? error.message : '生成失败，请重试');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleInspirationClick = (text: string) => {
    setPrompt(prev => prev ? `${prev}, ${text}` : text);
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* 动态背景 */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-900/30 via-red-900/20 to-pink-900/30" />
      
      {/* 网格背景 */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />
      
      {/* 浮动粒子 */}
      <div className="absolute inset-0">
        {[
          { left: 12, top: 18, delay: 0.3, duration: 2.3 },
          { left: 87, top: 22, delay: 1.1, duration: 3.1 },
          { left: 25, top: 45, delay: 0.7, duration: 2.7 },
          { left: 75, top: 68, delay: 1.4, duration: 3.4 },
          { left: 15, top: 82, delay: 0.6, duration: 2.6 },
          { left: 88, top: 35, delay: 1.7, duration: 3.7 },
          { left: 42, top: 12, delay: 0.9, duration: 2.9 },
          { left: 33, top: 78, delay: 1.2, duration: 3.2 },
          { left: 68, top: 25, delay: 0.8, duration: 2.8 },
          { left: 18, top: 55, delay: 1.5, duration: 3.5 },
          { left: 72, top: 85, delay: 0.5, duration: 2.5 },
          { left: 38, top: 8, delay: 1.6, duration: 3.6 },
          { left: 85, top: 62, delay: 0.3, duration: 2.3 },
          { left: 28, top: 38, delay: 1.3, duration: 3.3 },
          { left: 25, top: 45, delay: 0.7, duration: 2.7 }
        ].map((particle, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-orange-400 rounded-full animate-pulse"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`
            }}
          />
        ))}
      </div>

      {/* 导航栏 */}
      <nav className="relative z-50 backdrop-blur-2xl bg-black/40 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-4 group">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <span className="text-white font-bold text-xl">P</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-300" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  PixelAI
                </h1>
                <p className="text-sm text-gray-400">智能图像处理平台</p>
              </div>
            </Link>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-300">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span>生成式AI创作引擎</span>
              </div>
              <Link href="/" className="px-4 py-2 border border-white/20 rounded-lg hover:bg-white/10 transition-colors duration-300">
                ← 返回
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* 主要内容 */}
      <main className="relative z-10 pt-16 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* 页面标题 */}
          <div className="text-center mb-16">
            <div className="mb-6">
              <span className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30 rounded-full text-sm">
                <span className="w-2 h-2 bg-gradient-to-r from-orange-400 to-red-400 rounded-full animate-pulse"></span>
                <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent font-semibold">
                  生成式AI创作引擎
                </span>
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
              <span className="bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 bg-clip-text text-transparent">
                AI智能生图
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-5xl mx-auto leading-relaxed">
              将文字描述转化为视觉作品，基于先进的生成式AI模型，
              <br />
              支持多种艺术风格，让创意无限可能。
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* 左侧控制面板 */}
            <div className="lg:col-span-1 space-y-8">
              {/* 创意描述 */}
              <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-3xl p-8 border border-white/10 backdrop-blur-sm">
                <h2 className="text-3xl font-bold text-white mb-8 flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center text-xl">
                    ✨
                  </div>
                  <span>创意描述</span>
                </h2>
                
                <div className="space-y-4">
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="描述您想要生成的图像，例如：'未来科幻城市，霓虹灯光，赛博朋克风格，夜晚场景，高楼大厦，飞行汽车'"
                    className="w-full h-32 px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-orange-400 focus:outline-none resize-none"
                  />
                  <div className="flex justify-between items-center text-sm text-gray-400">
                    <span>字数: {prompt.length}/200</span>
                    <button
                      onClick={() => setPrompt("")}
                      className="text-orange-400 hover:text-orange-300 transition-colors duration-300"
                    >
                      清空
                    </button>
                  </div>
                </div>
              </div>

              {/* 创意灵感 */}
              <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-3xl p-8 border border-white/10 backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-white mb-8">创意灵感</h3>
                
                <div className="space-y-6">
                  {Object.entries(inspirationCategories).map(([category, items]) => (
                    <div key={category}>
                      <h4 className="text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wide">
                        {category === 'characters' ? '人物' : category === 'scenery' ? '风景' : category === 'space' ? '太空' : '艺术'}
                      </h4>
                      <div className="space-y-2">
                        {items.map((item, index) => (
                          <button
                            key={index}
                            onClick={() => handleInspirationClick(item)}
                            className="w-full text-left px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-700/50 rounded-lg transition-all duration-300"
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 艺术风格 */}
              <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-3xl p-8 border border-white/10 backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-white mb-8">艺术风格</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  {artStyles.map((style) => (
                    <button
                      key={style.id}
                      onClick={() => setSelectedStyle(style.id)}
                      className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                        selectedStyle === style.id
                          ? 'border-orange-400 bg-orange-500/10'
                          : 'border-gray-600 hover:border-gray-500'
                      }`}
                    >
                      <div className={`w-6 h-6 md:w-8 md:h-8 bg-gradient-to-br ${style.gradient} rounded-lg flex items-center justify-center mx-auto mb-2 text-sm md:text-lg`}>
                        {style.icon}
                      </div>
                      <p className="text-sm font-semibold text-white mb-1">{style.name}</p>
                      <p className="text-xs text-gray-400">{style.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* 图片尺寸 */}
              <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-3xl p-8 border border-white/10 backdrop-blur-sm">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-8">图片尺寸</h3>
                
                <div className="space-y-3">
                  {imageSizes.map((size) => (
                    <button
                      key={size.id}
                      onClick={() => setSelectedSize(size.id)}
                      className={`w-full p-4 rounded-xl border-2 transition-all duration-300 ${
                        selectedSize === size.id
                          ? 'border-orange-400 bg-orange-500/10'
                          : 'border-gray-600 hover:border-gray-500'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-semibold text-white">{size.name}</p>
                          <p className="text-sm text-gray-400">{size.description}</p>
                        </div>
                        {selectedSize === size.id && (
                          <div className="w-5 h-5 bg-orange-400 rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 生成按钮 */}
              <button
                onClick={handleGenerate}
                disabled={!prompt.trim() || isGenerating}
                className="w-full px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl font-bold text-base md:text-lg hover:shadow-lg hover:shadow-orange-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGenerating ? (
                  <div className="flex items-center justify-center space-x-3">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>AI正在创作中...</span>
                  </div>
                ) : (
                  "生成"
                )}
              </button>
            </div>

            {/* 右侧结果区域 */}
            <div className="lg:col-span-2">
              <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-3xl p-8 border border-white/10 backdrop-blur-sm h-full">
                <h2 className="text-3xl font-bold text-white mb-8 flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center text-xl">
                    🎨
                  </div>
                  <span>生成作品</span>
                </h2>
                
                <div className="min-h-[600px] flex items-center justify-center">
                  {error ? (
                    <div className="text-center space-y-6">
                      <div className="w-24 h-24 bg-gradient-to-br from-red-500 to-red-700 rounded-3xl flex items-center justify-center mx-auto text-4xl">
                        ❌
                      </div>
                      <div>
                        <p className="text-xl md:text-2xl font-bold text-white mb-2">生成失败</p>
                        <p className="text-red-400 mb-4">{error}</p>
                        <button
                          onClick={() => setError(null)}
                          className="px-6 py-2 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
                        >
                          重试
                        </button>
                      </div>
                    </div>
                  ) : isGenerating ? (
                    <div className="text-center space-y-6">
                      <div className="w-20 h-20 border-4 border-orange-400 border-t-transparent rounded-full animate-spin mx-auto"></div>
                      <div>
                        <p className="text-xl md:text-2xl font-bold text-white mb-2">AI正在创作中...</p>
                        <p className="text-gray-400">请稍候，这通常需要几秒钟</p>
                      </div>
                      <div className="w-full max-w-md mx-auto">
                        <div className="bg-gray-700 rounded-full h-2">
                          <div className="bg-gradient-to-r from-orange-400 to-red-400 h-2 rounded-full animate-pulse" style={{width: '60%'}}></div>
                        </div>
                      </div>
                    </div>
                  ) : generatedImage ? (
                    <div className="space-y-6">
                      <img
                        src={generatedImage}
                        alt="Generated"
                        className="max-w-full max-h-96 mx-auto rounded-2xl shadow-2xl"
                      />
                      {generationInfo && (
                        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-600">
                          <p className="text-sm text-gray-300">
                            <span className="font-semibold">生成时间:</span> {new Date(generationInfo.created * 1000).toLocaleString('zh-CN')}
                          </p>
                          {generationInfo.revised_prompt && (
                            <p className="text-sm text-gray-300 mt-2">
                              <span className="font-semibold">优化后的提示词:</span> {generationInfo.revised_prompt}
                            </p>
                          )}
                        </div>
                      )}
                      <div className="text-center space-y-4">
                        <div>
                          <p className="text-xl md:text-2xl font-bold text-white mb-2">创作完成！</p>
                          <p className="text-gray-400">您的AI艺术作品已生成</p>
                        </div>
                        <div className="flex justify-center space-x-4">
                          <button
                            onClick={() => {
                              const link = document.createElement('a');
                              link.download = `ai-generated-${Date.now()}.png`;
                              link.href = generatedImage;
                              link.click();
                            }}
                            className="px-6 py-2 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
                          >
                            下载图片
                          </button>
                          <button
                            onClick={() => {
                              setGeneratedImage(null);
                              setGenerationInfo(null);
                            }}
                            className="px-6 py-2 border border-gray-600 rounded-lg font-semibold hover:bg-gray-700 transition-all duration-300"
                          >
                            重新生成
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center space-y-6">
                      <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-gray-600 to-gray-700 rounded-3xl flex items-center justify-center mx-auto text-3xl md:text-4xl">
                        🎨
                      </div>
                      <div>
                        <p className="text-xl md:text-2xl font-bold text-white mb-2">生成的图片将在此处显示</p>
                        <p className="text-gray-400">请输入描述并点击生成按钮</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* 创作技巧 */}
          <div className="mt-16 bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-3xl p-8 border border-white/10 backdrop-blur-sm">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-xl">
                💡
              </div>
              <span>创作技巧</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <h4 className="text-lg md:text-xl font-bold text-white">详细描述</h4>
                <p className="text-gray-300 leading-relaxed text-base md:text-lg">
                  描述要具体详细，包含主体、场景、光线、色彩等要素，越详细越能生成理想的作品
                </p>
              </div>
              <div className="space-y-3">
                <h4 className="text-lg md:text-xl font-bold text-white">风格选择</h4>
                <p className="text-gray-300 leading-relaxed text-base md:text-lg">
                  尝试不同的艺术风格，可以获得完全不同的视觉效果，每种风格都有独特的魅力
                </p>
              </div>
              <div className="space-y-3">
                <h4 className="text-lg md:text-xl font-bold text-white">质量优化</h4>
                <p className="text-gray-300 leading-relaxed text-base md:text-lg">
                  高质量的描述有助于生成更精美的图片作品，建议使用专业术语和艺术词汇
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}