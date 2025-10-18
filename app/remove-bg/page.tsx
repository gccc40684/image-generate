'use client';

import Link from "next/link";
import { useState, useRef } from "react";

export default function RemoveBgPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [aiMode, setAiMode] = useState("auto");
  const [backgroundColor, setBackgroundColor] = useState("transparent");
  const [isProcessing, setIsProcessing] = useState(false);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const aiModes = [
    {
      id: "auto",
      name: "智能模式",
      description: "AI自动识别主体，适合大多数场景",
      icon: "🤖",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      id: "person",
      name: "人物模式",
      description: "专门优化人物抠图，保留细节",
      icon: "👤",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      id: "product",
      name: "商品模式",
      description: "针对商品图片优化，边缘更精准",
      icon: "📦",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      id: "car",
      name: "汽车模式",
      description: "专门处理汽车等复杂物体",
      icon: "🚗",
      gradient: "from-orange-500 to-red-500"
    }
  ];

  const backgroundColors = [
    { id: "transparent", name: "透明背景", color: "transparent", preview: "bg-gradient-to-br from-gray-600 to-gray-700" },
    { id: "white", name: "白色背景", color: "#ffffff", preview: "bg-white" },
    { id: "black", name: "黑色背景", color: "#000000", preview: "bg-black" },
    { id: "gradient", name: "渐变背景", color: "gradient", preview: "bg-gradient-to-br from-blue-400 to-purple-500" }
  ];

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    const url = URL.createObjectURL(file);
    setOriginalImage(url);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleProcess = async () => {
    if (!selectedFile) return;

    setIsProcessing(true);

    try {
      // Create FormData for API request
      const formData = new FormData();
      formData.append('image_file', selectedFile);
      formData.append('size', 'auto');

      // Add background color if not transparent
      if (backgroundColor !== 'transparent') {
        if (backgroundColor === 'gradient') {
          formData.append('bg_color', '#3b82f6,#8b5cf6'); // Blue to Purple gradient
        } else {
          formData.append('bg_color', backgroundColor);
        }
      }

      // Call remove.bg API
      const response = await fetch('https://api.remove.bg/v1.0/removebg', {
        method: 'POST',
        headers: {
          'X-API-Key': 'Ti54uMs7uzk94scbh7UaheeB',
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`);
      }

      // Convert response to blob
      const blob = await response.blob();

      // Create object URL for the processed image
      const processedImageUrl = URL.createObjectURL(blob);
      setProcessedImage(processedImageUrl);

    } catch (error) {
      console.error('Background removal failed:', error);
      alert('处理失败，请稍后重试。错误: ' + (error as Error).message);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSaveImage = () => {
    if (!processedImage) return;

    // Create a download link
    const link = document.createElement('a');
    link.href = processedImage;

    // Generate filename with timestamp
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const originalName = selectedFile?.name?.split('.')[0] || 'image';
    link.download = `${originalName}-no-bg-${timestamp}.png`;

    // Trigger download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* 动态背景 */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-900/30 via-emerald-900/20 to-teal-900/30" />
      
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
          { left: 8, top: 15, delay: 0.4, duration: 2.4 },
          { left: 92, top: 25, delay: 1.2, duration: 3.2 },
          { left: 23, top: 45, delay: 0.8, duration: 2.8 },
          { left: 77, top: 65, delay: 1.6, duration: 3.6 },
          { left: 15, top: 85, delay: 0.6, duration: 2.6 },
          { left: 89, top: 35, delay: 1.4, duration: 3.4 },
          { left: 42, top: 12, delay: 0.9, duration: 2.9 },
          { left: 58, top: 78, delay: 1.1, duration: 3.1 },
          { left: 31, top: 68, delay: 0.7, duration: 2.7 },
          { left: 73, top: 42, delay: 1.3, duration: 3.3 },
          { left: 18, top: 25, delay: 0.5, duration: 2.5 },
          { left: 85, top: 75, delay: 1.7, duration: 3.7 },
          { left: 47, top: 8, delay: 1.0, duration: 3.0 },
          { left: 65, top: 55, delay: 0.3, duration: 2.3 },
          { left: 85, top: 88, delay: 1.0, duration: 3.0 }
        ].map((particle, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-green-400 rounded-full animate-pulse"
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
                <span>神经网络AI抠图技术</span>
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
              <span className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-full text-sm">
                <span className="w-2 h-2 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full animate-pulse"></span>
                <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent font-semibold">
                  神经网络AI抠图技术
                </span>
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
              <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
                AI智能抠图
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-5xl mx-auto leading-relaxed">
              基于深度学习的图像分割技术，智能识别人物、物体边缘，一键去除背景，
              <br />
              支持多种背景替换选项。
            </p>
          </div>

          {/* 主要功能区域 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* 上传区域 */}
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-3xl p-8 border border-white/10 backdrop-blur-sm">
                <h2 className="text-3xl font-bold text-white mb-8 flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center text-xl">
                    ✂️
                  </div>
                  <span>上传图片</span>
                </h2>
                
                <div
                  className="border-2 border-dashed border-gray-600 rounded-2xl p-12 text-center hover:border-green-400 transition-colors duration-300 cursor-pointer"
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onClick={() => fileInputRef.current?.click()}
                >
                  {originalImage ? (
                    <div className="space-y-4">
                      <img
                        src={originalImage}
                        alt="Original"
                        className="max-w-full max-h-64 mx-auto rounded-xl shadow-lg"
                      />
                      <p className="text-gray-300">{selectedFile?.name}</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto text-2xl">
                        ✂️
                      </div>
                      <div>
                        <p className="text-base md:text-lg font-semibold text-white mb-2">
                          拖拽图片到此处
                        </p>
                        <p className="text-gray-400 mb-4">或点击选择文件</p>
                        <p className="text-sm text-gray-500">
                          支持JPG、PNG、WebP 等格式
                        </p>
                      </div>
                    </div>
                  )}
                </div>
                
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileInputChange}
                  className="hidden"
                />
                
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl font-semibold hover:shadow-lg hover:shadow-green-500/25 transition-all duration-300"
                >
                  选择图片文件
                </button>
              </div>

              {/* AI模式选择 */}
              <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-3xl p-8 border border-white/10 backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-white mb-8">AI识别模式</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  {aiModes.map((mode) => (
                    <button
                      key={mode.id}
                      onClick={() => setAiMode(mode.id)}
                      className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                        aiMode === mode.id
                          ? 'border-green-400 bg-green-500/10'
                          : 'border-gray-600 hover:border-gray-500'
                      }`}
                    >
                      <div className={`w-6 h-6 md:w-8 md:h-8 bg-gradient-to-br ${mode.gradient} rounded-lg flex items-center justify-center mx-auto mb-2 text-sm md:text-lg`}>
                        {mode.icon}
                      </div>
                      <p className="text-sm font-semibold text-white mb-1">{mode.name}</p>
                      <p className="text-xs text-gray-400">{mode.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* 背景设置 */}
              <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-3xl p-8 border border-white/10 backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-white mb-8">背景设置</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  {backgroundColors.map((bg) => (
                    <button
                      key={bg.id}
                      onClick={() => setBackgroundColor(bg.id)}
                      className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                        backgroundColor === bg.id
                          ? 'border-green-400 bg-green-500/10'
                          : 'border-gray-600 hover:border-gray-500'
                      }`}
                    >
                      <div className={`w-8 h-8 ${bg.preview} rounded-lg mx-auto mb-2 border border-gray-600`}></div>
                      <p className="text-sm font-semibold text-white">{bg.name}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 预览效果区域 */}
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-3xl p-8 border border-white/10 backdrop-blur-sm">
                <h2 className="text-3xl font-bold text-white mb-8 flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-xl">
                    👁️
                  </div>
                  <span>预览效果</span>
                </h2>
                
                <div className="grid grid-cols-2 gap-6">
                  {/* 原始图片 */}
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-white text-center">原始图片</h3>
                    <div className="min-h-[200px] bg-gray-800/50 rounded-xl flex items-center justify-center border border-gray-700">
                      {originalImage ? (
                        <img
                          src={originalImage}
                          alt="Original"
                          className="max-w-full max-h-48 rounded-lg"
                        />
                      ) : (
                        <div className="text-center space-y-2">
                          <div className="w-12 h-12 bg-gray-600 rounded-lg flex items-center justify-center mx-auto text-xl">
                            📷
                          </div>
                          <p className="text-sm text-gray-400">原始图片</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 处理结果 */}
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-white text-center">处理结果</h3>
                    <div className="min-h-[200px] bg-gray-800/50 rounded-xl flex items-center justify-center border border-gray-700">
                      {isProcessing ? (
                        <div className="text-center space-y-2">
                          <div className="w-8 h-8 border-2 border-green-400 border-t-transparent rounded-full animate-spin mx-auto"></div>
                          <p className="text-sm text-gray-400">AI处理中...</p>
                        </div>
                      ) : processedImage ? (
                        <div 
                          className="max-w-full max-h-48 rounded-lg"
                          style={{
                            background: backgroundColor === 'transparent' 
                              ? 'transparent' 
                              : backgroundColor === 'gradient'
                              ? 'linear-gradient(135deg, #3b82f6, #8b5cf6)'
                              : backgroundColor
                          }}
                        >
                          <img
                            src={processedImage}
                            alt="Processed"
                            className="max-w-full max-h-48 rounded-lg"
                          />
                        </div>
                      ) : (
                        <div className="text-center space-y-2">
                          <div className="w-10 h-10 md:w-12 md:h-12 bg-gray-600 rounded-lg flex items-center justify-center mx-auto text-lg md:text-xl">
                            ✨
                          </div>
                          <p className="text-sm text-gray-400">处理结果</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                {selectedFile && !isProcessing && (
                  <button
                    onClick={handleProcess}
                    className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl font-semibold hover:shadow-lg hover:shadow-green-500/25 transition-all duration-300"
                  >
                    开始AI抠图
                  </button>
                )}

                {processedImage && !isProcessing && (
                  <button
                    onClick={handleSaveImage}
                    className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span>保存图片</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* 技术优势 */}
          <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-3xl p-12 border border-white/10 backdrop-blur-sm">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-black mb-6">
                <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                  技术优势
                </span>
              </h2>
              <p className="text-lg md:text-xl text-gray-300">
                基于最先进的深度学习技术，为您提供专业级的抠图服务
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl group-hover:scale-110 transition-transform duration-300">
                  🧠
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-4">智能识别</h3>
                <p className="text-gray-300 leading-relaxed text-base md:text-lg">
                  基于深度学习的图像分割技术，自动识别主体边缘，精确到像素级别
                </p>
              </div>
              
              <div className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl group-hover:scale-110 transition-transform duration-300">
                  ⚡
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-4">极速处理</h3>
                <p className="text-gray-300 leading-relaxed text-base md:text-lg">
                  GPU加速处理，3秒内完成复杂抠图，支持批量处理，大幅提升工作效率
                </p>
              </div>
              
              <div className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl group-hover:scale-110 transition-transform duration-300">
                  🎯
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-4">专业模式</h3>
                <p className="text-gray-300 leading-relaxed text-base md:text-lg">
                  针对不同场景优化，支持人物、商品、汽车等专业模式，效果更精准
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}