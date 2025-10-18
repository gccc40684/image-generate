'use client';

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const features = [
    {
      title: "AI智能压缩",
      description: "基于深度学习的图像分析，自动识别最佳压缩参数，在保持画质的同时大幅减少文件大小",
      icon: "🗜️",
      href: "/compress",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      title: "AI智能抠图",
      description: "神经网络驱动的背景移除技术，一键精准分离主体，支持复杂场景和细节保护",
      icon: "✂️",
      href: "/remove-bg",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      title: "AI图像识别",
      description: "多模态AI识别引擎，支持物体检测、文字识别、人脸分析，准确率高达99%以上",
      icon: "👁️",
      href: "/recognize",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "AI创意生图",
      description: "生成式AI创作引擎，将文字描述转化为视觉作品，支持多种艺术风格和创意表达",
      icon: "🎨",
      href: "/generate",
      gradient: "from-orange-500 to-red-500"
    }
  ];

  const stats = [
    { number: "1M+", label: "处理图片数", description: "累计处理超过100万张图片" },
    { number: "50K+", label: "活跃用户", description: "全球用户信赖的选择" },
    { number: "99%", label: "服务可用性", description: "7x24小时稳定服务" },
    { number: "98%", label: "用户满意度", description: "领先同行" }
  ];

  return (
    <div className="min-h-screen bg-[#0b1220] text-white overflow-hidden relative">
      {/* 动态背景 */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a2440]/60 via-[#0f1a33]/40 to-[#0b1220]/20" />
      
      {/* 网格背景 */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          opacity: 0.6
        }}
      />
      
      {/* 鼠标跟踪光效 */}
      <div 
        className="absolute w-[600px] h-[600px] rounded-full pointer-events-none transition-all duration-500 ease-out"
        style={{
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.15) 0%, rgba(139, 92, 246, 0.1) 30%, transparent 70%)',
          left: mousePosition.x - 300,
          top: mousePosition.y - 300,
          filter: 'blur(60px)'
        }}
      />

      {/* 浮动粒子 */}
      <div className="absolute inset-0">
        {[
          { left: 10, top: 20, delay: 0.5, duration: 3.5, size: 2 },
          { left: 85, top: 15, delay: 1.2, duration: 4.2, size: 1 },
          { left: 25, top: 60, delay: 0.8, duration: 3.8, size: 3 },
          { left: 70, top: 80, delay: 1.5, duration: 4.5, size: 1 },
          { left: 15, top: 85, delay: 0.3, duration: 3.3, size: 2 },
          { left: 90, top: 45, delay: 1.8, duration: 4.8, size: 1 },
          { left: 50, top: 25, delay: 0.7, duration: 3.7, size: 2 },
          { left: 35, top: 90, delay: 1.1, duration: 4.1, size: 1 },
          { left: 75, top: 30, delay: 0.9, duration: 3.9, size: 3 },
          { left: 20, top: 50, delay: 1.4, duration: 4.4, size: 1 },
          { left: 60, top: 75, delay: 0.6, duration: 3.6, size: 2 },
          { left: 40, top: 10, delay: 1.7, duration: 4.7, size: 1 },
          { left: 80, top: 55, delay: 0.4, duration: 3.4, size: 2 },
          { left: 30, top: 35, delay: 1.3, duration: 4.3, size: 1 },
          { left: 65, top: 90, delay: 0.2, duration: 3.2, size: 3 },
          { left: 45, top: 65, delay: 1.6, duration: 4.6, size: 1 },
          { left: 95, top: 40, delay: 0.1, duration: 3.1, size: 2 },
          { left: 55, top: 5, delay: 1.9, duration: 4.9, size: 1 },
          { left: 5, top: 95, delay: 0.5, duration: 3.5, size: 2 },
          { left: 88, top: 88, delay: 1.0, duration: 4.0, size: 1 }
        ].map((particle, i) => (
          <div
            key={i}
            className="absolute bg-cyan-400/40 rounded-full animate-pulse"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              width: `${particle.size * 4}px`,
              height: `${particle.size * 4}px`,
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
                <div className="w-14 h-14 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-lg shadow-cyan-500/25">
                  <span className="text-white font-bold text-2xl">P</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  PixelAI
                </h1>
                <p className="text-sm text-gray-400 font-medium">次世代AI图像处理平台</p>
              </div>
            </Link>
            
            <div className="hidden md:flex items-center space-x-8">
              <div className="flex items-center space-x-2 text-sm text-gray-300">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="font-medium">系统在线</span>
              </div>
              <button className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-semibold hover:shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 transform hover:scale-105">
                开始创作
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* 主要内容 */}
      <main className="relative z-10">
        {/* Hero Section */}
        <section className="pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <div className={`transform transition-all duration-1000 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              {/* 技术标签 */}
              <div className="mb-8">
                <span className="inline-flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 rounded-2xl text-sm font-medium backdrop-blur-sm">
                  <span className="w-3 h-3 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full animate-pulse"></span>
                  <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent font-semibold">
                    次世代AI图像处理技术
                  </span>
                </span>
              </div>
              
              {/* 主标题 */}
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-12 leading-[1.1] tracking-wide">
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                  重塑你的
                </span>
                <br className="mb-4" />
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                  视觉世界
                </span>
              </h1>
              
              {/* 副标题 */}
              <p className="text-xl md:text-2xl text-gray-300 mb-16 max-w-5xl mx-auto leading-relaxed font-light">
                基于先进AI技术的一站式图像处理平台。
                <br />
                智能压缩、精准抠图、深度识别、创意生图，让每一张图片都焕发独特魅力。
              </p>
              
              {/* CTA按钮 */}
              <div className="flex flex-col sm:flex-row gap-8 justify-center items-center mb-24">
                <Link 
                  href="/generate"
                  className="group relative px-16 py-6 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-3xl font-black text-xl md:text-2xl hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105"
                >
                  <span className="relative z-10 flex items-center space-x-4">
                    <span className="text-2xl md:text-3xl">✨</span>
                    <span>立即创作</span>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Link>
                
                <Link 
                  href="#features"
                  className="px-16 py-6 border-2 border-white/20 rounded-3xl font-black text-xl md:text-2xl hover:bg-white/10 hover:border-white/40 transition-all duration-300 backdrop-blur-sm"
                >
                  探索功能
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 统计数据 */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              {stats.map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="mb-6">
                    <div className="text-5xl md:text-7xl font-black bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                      {stat.number}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{stat.label}</h3>
                  <p className="text-gray-400 text-lg">{stat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 功能特性 */}
        <section id="features" className="py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
                <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  AI驱动的
                </span>
                <br />
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  强大功能
                </span>
              </h2>
              <p className="text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                采用最先进的AI技术，为您提供专业级的图像处理解决方案
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {features.map((feature, index) => (
                <Link
                  key={index}
                  href={feature.href}
                  className="group relative p-10 bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-3xl border border-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-sm hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/10"
                >
                  <div className="flex items-start space-x-8">
                    <div className={`w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br ${feature.gradient} rounded-3xl flex items-center justify-center text-2xl md:text-3xl group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      {feature.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors duration-300">
                        {feature.title}
                      </h3>
                      <p className="text-gray-300 leading-relaxed mb-6 text-base md:text-lg">
                        {feature.description}
                      </p>
                      <div className="flex items-center text-cyan-400 font-bold text-base md:text-lg group-hover:text-cyan-300 transition-colors duration-300">
                        <span>立即体验</span>
                        <svg className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-3xl p-20 border border-white/10 backdrop-blur-sm">
              <h2 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
                <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  准备好开始了吗？
                </span>
              </h2>
              <p className="text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
                加入数千名创作者的行列，体验AI驱动的图像处理技术。
                <br />
                无需注册，立即开始使用。
              </p>
              <Link 
                href="/generate"
                className="inline-flex items-center space-x-4 px-16 py-6 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-3xl font-black text-xl md:text-2xl hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105"
              >
                <span className="text-3xl">✨</span>
                <span>免费开始创作</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* 页脚 */}
      <footer className="relative z-10 border-t border-white/10 bg-black/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-xl">P</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                    PixelAI
                  </h3>
                  <p className="text-sm text-gray-400">次世代AI图像处理平台</p>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed max-w-md">
                我们致力于通过先进的AI技术，为全球用户提供最优质的图像处理服务，
                让创意无界限，让技术更简单。
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-bold text-white mb-4">功能服务</h4>
              <ul className="space-y-3">
                {features.map((feature, index) => (
                  <li key={index}>
                    <Link href={feature.href} className="text-gray-400 hover:text-cyan-400 transition-colors duration-300">
                      {feature.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-bold text-white mb-4">联系我们</h4>
              <div className="space-y-3">
                <p className="text-gray-400">hello@pixelai.com</p>
                <p className="text-gray-400">www.pixelai.com</p>
                <div className="flex space-x-4">
                  <div className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center hover:bg-cyan-500 transition-colors duration-300 cursor-pointer">
                    <span className="text-sm">💬</span>
                  </div>
                  <div className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center hover:bg-cyan-500 transition-colors duration-300 cursor-pointer">
                    <span className="text-sm">📧</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 PixelAI. 保留所有权利 | 隐私政策 | 服务条款
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}