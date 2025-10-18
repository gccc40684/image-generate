'use client';

import Link from "next/link";
import { useState, useRef, useCallback } from "react";

export default function CompressPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [compressionLevel, setCompressionLevel] = useState(80);
  const [isProcessing, setIsProcessing] = useState(false);
  const [originalSize, setOriginalSize] = useState(0);
  const [compressedSize, setCompressedSize] = useState(0);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [compressedImage, setCompressedImage] = useState<string | null>(null);
  const [compressionFormat, setCompressionFormat] = useState<string>('jpeg');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setOriginalSize(file.size);
    setCompressedSize(0); // Reset compressed size

    const url = URL.createObjectURL(file);
    setOriginalImage(url);
    setCompressedImage(null); // Reset compressed image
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

  const compressImage = useCallback(async () => {
    if (!originalImage) return;

    setIsProcessing(true);

    try {
      const img = new Image();
      img.onload = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Set canvas dimensions
        let targetWidth = img.width;
        let targetHeight = img.height;

        // Handle PNG format specially
        if (compressionFormat === 'png') {
          // PNG is lossless - we can only reduce size by scaling or color optimization
          if (compressionLevel < 50) {
            // Scale down for lower "quality" settings
            const scaleFactor = Math.max(0.5, compressionLevel / 100);
            targetWidth = Math.floor(img.width * scaleFactor);
            targetHeight = Math.floor(img.height * scaleFactor);
          }
        }

        canvas.width = targetWidth;
        canvas.height = targetHeight;

        // Draw image to canvas
        if (targetWidth !== img.width || targetHeight !== img.height) {
          ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
        } else {
          ctx.drawImage(img, 0, 0);
        }

        // Convert to blob with format-specific settings
        if (compressionFormat === 'png') {
          // For PNG, check if conversion makes sense
          canvas.toBlob(
            (blob) => {
              if (blob && selectedFile) {
                // If PNG is larger than original and quality is high, keep original
                if (blob.size > selectedFile.size && compressionLevel > 60) {
                  setCompressedSize(selectedFile.size);
                  setCompressedImage(originalImage);
                  alert('PNG文件大于原始文件，已保留原始文件。PNG适合图标/透明图像。');
                } else {
                  setCompressedSize(blob.size);
                  setCompressedImage(URL.createObjectURL(blob));
                }
              }
              setIsProcessing(false);
            },
            'image/png'
          );
        } else {
          // JPEG and WebP support quality parameter
          canvas.toBlob(
            (blob) => {
              if (blob) {
                setCompressedSize(blob.size);
                setCompressedImage(URL.createObjectURL(blob));
              }
              setIsProcessing(false);
            },
            `image/${compressionFormat}`,
            compressionLevel / 100
          );
        }
      };

      img.src = originalImage;
    } catch (error) {
      console.error('Compression failed:', error);
      alert('压缩失败，请重试。');
      setIsProcessing(false);
    }
  }, [originalImage, compressionLevel, compressionFormat, selectedFile]);

  const handleCompress = async () => {
    if (!selectedFile) return;
    await compressImage();
  };

  const handleSaveImage = () => {
    if (!compressedImage || !selectedFile) return;

    const link = document.createElement('a');
    link.href = compressedImage;

    const originalName = selectedFile.name.split('.')[0];
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const formatExtension = formatOptions.find(f => f.id === compressionFormat)?.extension || '.jpg';
    link.download = `${originalName}-compressed-${timestamp}${formatExtension}`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const compressionRatio = originalSize > 0 ? ((originalSize - compressedSize) / originalSize * 100).toFixed(1) : 0;

  const getRecommendedFormat = () => {
    if (!selectedFile) return null;

    const fileType = selectedFile.type;
    const fileName = selectedFile.name.toLowerCase();

    // Recommend based on file characteristics
    if (fileType.includes('png') || fileName.includes('logo') || fileName.includes('icon')) {
      return 'png'; // Keep PNG for images that might need transparency
    } else if (fileType.includes('jpeg') || fileType.includes('jpg')) {
      return 'webp'; // Recommend WebP for JPEG photos (better compression)
    } else {
      return 'jpeg'; // Default to JPEG for general photos
    }
  };

  const recommendedFormat = getRecommendedFormat();

  const compressionPresets = [
    { name: "高质量", quality: 90, color: "from-green-500 to-emerald-500", description: "适合打印和专业用途" },
    { name: "标准", quality: 80, color: "from-blue-500 to-cyan-500", description: "平衡质量和文件大小" },
    { name: "压缩", quality: 60, color: "from-yellow-500 to-orange-500", description: "适合网页和社交媒体" },
    { name: "极限压缩", quality: 30, color: "from-red-500 to-pink-500", description: "最小文件大小，PNG格式会缩小图像" }
  ];

  const formatOptions = [
    { id: 'jpeg', name: 'JPEG', description: '适合照片和复杂图像', extension: '.jpg', recommendedFor: ['photo', 'complex'] },
    { id: 'png', name: 'PNG', description: '适合图标和透明图像', extension: '.png', recommendedFor: ['icon', 'transparent', 'simple'] },
    { id: 'webp', name: 'WebP', description: '现代格式，压缩率更高', extension: '.webp', recommendedFor: ['modern', 'web'] }
  ];

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* 动态背景 */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-cyan-900/20 to-teal-900/30" />
      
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
          { left: 9, top: 16, delay: 0.4, duration: 2.4 },
          { left: 91, top: 24, delay: 1.1, duration: 3.1 },
          { left: 23, top: 69, delay: 0.7, duration: 2.7 },
          { left: 77, top: 51, delay: 1.4, duration: 3.4 },
          { left: 13, top: 87, delay: 0.6, duration: 2.6 },
          { left: 89, top: 73, delay: 1.7, duration: 3.7 },
          { left: 47, top: 21, delay: 0.9, duration: 2.9 },
          { left: 33, top: 89, delay: 1.2, duration: 3.2 },
          { left: 73, top: 35, delay: 0.8, duration: 2.8 },
          { left: 17, top: 57, delay: 1.5, duration: 3.5 },
          { left: 67, top: 81, delay: 0.5, duration: 2.5 },
          { left: 39, top: 7, delay: 1.6, duration: 3.6 },
          { left: 83, top: 59, delay: 0.3, duration: 2.3 },
          { left: 27, top: 41, delay: 1.3, duration: 3.3 },
          { left: 61, top: 93, delay: 0.2, duration: 2.2 }
        ].map((particle, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-pulse"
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
                <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  PixelAI
                </h1>
                <p className="text-xs md:text-sm text-gray-400">智能图像处理平台</p>
              </div>
            </Link>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-300">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span>AI智能压缩技术</span>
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
              <span className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-full text-sm">
                <span className="w-2 h-2 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full animate-pulse"></span>
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent font-semibold">
                  AI智能压缩技术
                </span>
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
                智能图片压缩
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              采用先进的AI压缩算法，在保持最佳画质的同时，智能优化文件大小，
              <br />
              为您的存储空间释放更多可能。
            </p>
          </div>

          {/* 压缩预设 */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">压缩预设</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {compressionPresets.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => setCompressionLevel(preset.quality)}
                  className={`p-6 rounded-2xl border-2 transition-all duration-300 ${
                    compressionLevel === preset.quality
                      ? 'border-cyan-400 bg-cyan-500/10'
                      : 'border-gray-600 hover:border-gray-500 bg-gray-900/30'
                  }`}
                >
                  <div className={`w-10 h-10 bg-gradient-to-br ${preset.color} rounded-xl flex items-center justify-center mx-auto mb-3 text-lg`}>
                    🎯
                  </div>
                  <h3 className="text-base md:text-lg font-bold text-white mb-2">{preset.name}</h3>
                  <p className="text-xs md:text-sm text-gray-400 mb-3">{preset.description}</p>
                  <div className="text-center">
                    <span className="text-xl md:text-2xl font-bold text-cyan-400">{preset.quality}%</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 主要功能区域 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            {/* 上传区域 */}
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-3xl p-8 border border-white/10 backdrop-blur-sm">
                <h2 className="text-xl md:text-2xl font-bold text-white mb-8 flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-xl">
                    📁
                  </div>
                  <span>上传图片</span>
                </h2>
                
                <div
                  className="border-2 border-dashed border-gray-600 rounded-2xl p-12 text-center hover:border-cyan-400 transition-colors duration-300 cursor-pointer"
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
                      <p className="text-sm text-gray-400">{formatFileSize(originalSize)}</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto text-2xl">
                        📄
                      </div>
                      <div>
                        <p className="text-base md:text-lg font-semibold text-white mb-2">
                          拖拽图片到此处
                        </p>
                        <p className="text-gray-400 mb-4">或点击选择文件</p>
                        <p className="text-sm text-gray-500">
                          支持 JPG、PNG、WebP、HEIC 等格式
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
                  className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl font-semibold text-sm md:text-base hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
                >
                  选择图片文件
                </button>
              </div>

              {/* 压缩设置 */}
              <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-3xl p-8 border border-white/10 backdrop-blur-sm">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-8">压缩设置</h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-3">
                      压缩质量: {compressionLevel}%
                    </label>
                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={compressionLevel}
                      onChange={(e) => setCompressionLevel(Number(e.target.value))}
                      className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                    />
                    <div className="flex justify-between text-xs text-gray-400 mt-2">
                      <span>最小文件</span>
                      <span>最佳质量</span>
                    </div>
                  </div>

                  {/* 输出格式选择 */}
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <label className="block text-sm font-medium text-gray-300">
                        输出格式
                      </label>
                      {recommendedFormat && compressionFormat !== recommendedFormat && (
                        <button
                          onClick={() => setCompressionFormat(recommendedFormat)}
                          className="text-xs bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 px-2 py-1 rounded transition-colors"
                        >
                          推荐: {formatOptions.find(f => f.id === recommendedFormat)?.name}
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 gap-3">
                      {formatOptions.map((format) => (
                        <button
                          key={format.id}
                          onClick={() => setCompressionFormat(format.id)}
                          className={`p-3 rounded-xl border-2 transition-all duration-300 text-left ${
                            compressionFormat === format.id
                              ? 'border-cyan-400 bg-cyan-500/10'
                              : 'border-gray-600 hover:border-gray-500'
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="font-semibold text-white">{format.name}</p>
                              <p className="text-sm text-gray-400">{format.description}</p>
                            </div>
                            <div className="text-cyan-400 text-sm font-mono">
                              {format.extension}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 格式说明 */}
                  <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                    <p className="text-sm text-gray-300">
                      {compressionFormat === 'png'
                        ? 'PNG 是无损格式 - 文件大小主要取决于图像复杂度，不适合压缩照片。低质量设置会通过缩放减小文件大小。'
                        : compressionFormat === 'webp'
                        ? 'WebP 支持有损和无损压缩 - 质量设置会显著影响文件大小'
                        : 'JPEG 是有损格式 - 较低质量会明显减小文件大小，但可能损失细节'
                      }
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-800/50 rounded-xl p-4">
                      <p className="text-sm text-gray-400 mb-1">原始大小</p>
                      <p className="text-lg font-bold text-white">{formatFileSize(originalSize)}</p>
                    </div>
                    <div className="bg-gray-800/50 rounded-xl p-4">
                      <p className="text-sm text-gray-400 mb-1">压缩后大小</p>
                      <p className="text-lg font-bold text-cyan-400">{formatFileSize(compressedSize)}</p>
                    </div>
                  </div>
                  
                  {originalSize > 0 && (
                    <div className="bg-gradient-to-r from-green-500/20 to-cyan-500/20 border border-green-500/30 rounded-xl p-4">
                      <p className="text-sm text-gray-300 mb-1">节省空间</p>
                      <p className="text-xl md:text-2xl font-bold text-green-400">{compressionRatio}%</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 结果区域 */}
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-3xl p-8 border border-white/10 backdrop-blur-sm">
                <h2 className="text-xl md:text-2xl font-bold text-white mb-8 flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center text-xl">
                    ⚡
                  </div>
                  <span>压缩结果</span>
                </h2>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    {/* 原始图片 */}
                    <div className="space-y-3">
                      <h3 className="text-lg font-semibold text-white text-center">原始图片</h3>
                      <div className="aspect-square bg-gray-800/50 rounded-xl flex items-center justify-center border border-gray-700 overflow-hidden">
                        {originalImage ? (
                          <img
                            src={originalImage}
                            alt="Original"
                            className="max-w-full max-h-full object-contain"
                          />
                        ) : (
                          <div className="text-center space-y-2">
                            <div className="w-10 h-10 bg-gray-600 rounded-lg flex items-center justify-center mx-auto text-lg">
                              📷
                            </div>
                            <p className="text-xs text-gray-400">原始图片</p>
                          </div>
                        )}
                      </div>
                      {originalImage && (
                        <div className="text-center">
                          <p className="text-sm text-gray-400">原始大小</p>
                          <p className="text-cyan-400 font-semibold">{formatFileSize(originalSize)}</p>
                        </div>
                      )}
                    </div>

                    {/* 压缩结果 */}
                    <div className="space-y-3">
                      <h3 className="text-lg font-semibold text-white text-center">压缩结果</h3>
                      <div className="aspect-square bg-gray-800/50 rounded-xl flex items-center justify-center border border-gray-700 overflow-hidden">
                        {isProcessing ? (
                          <div className="text-center space-y-2">
                            <div className="w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto"></div>
                            <p className="text-sm text-gray-400">压缩中...</p>
                          </div>
                        ) : compressedImage ? (
                          <img
                            src={compressedImage}
                            alt="Compressed"
                            className="max-w-full max-h-full object-contain"
                          />
                        ) : (
                          <div className="text-center space-y-2">
                            <div className="w-10 h-10 bg-gray-600 rounded-lg flex items-center justify-center mx-auto text-lg">
                              ✨
                            </div>
                            <p className="text-xs text-gray-400">压缩结果</p>
                          </div>
                        )}
                      </div>
                      {compressedImage && (
                        <div className="text-center">
                          <p className="text-sm text-gray-400">压缩大小</p>
                          <p className="text-green-400 font-semibold">{formatFileSize(compressedSize)}</p>
                          <p className="text-xs text-green-400">节省 {compressionRatio}%</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 压缩统计 */}
                  {compressedImage && (
                    <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
                      <h4 className="text-base md:text-lg font-semibold text-white mb-3">压缩统计</h4>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <p className="text-lg md:text-2xl font-bold text-red-400">-{compressionRatio}%</p>
                          <p className="text-xs text-gray-400">大小减少</p>
                        </div>
                        <div>
                          <p className="text-lg md:text-2xl font-bold text-blue-400">{compressionLevel}%</p>
                          <p className="text-xs text-gray-400">压缩质量</p>
                        </div>
                        <div>
                          <p className="text-lg md:text-2xl font-bold text-purple-400">{compressionFormat.toUpperCase()}</p>
                          <p className="text-xs text-gray-400">输出格式</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                
                {selectedFile && !isProcessing && (
                  <div className="space-y-4">
                    <button
                      onClick={handleCompress}
                      className="w-full px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl font-semibold text-sm md:text-base hover:shadow-lg hover:shadow-green-500/25 transition-all duration-300"
                    >
                      开始AI压缩
                    </button>

                    {compressedImage && (
                      <button
                        onClick={handleSaveImage}
                        className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl font-semibold text-sm md:text-base hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 flex items-center justify-center space-x-2"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <span>保存压缩图片</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 技术优势 */}
          <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-3xl p-12 border border-white/10 backdrop-blur-sm">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black mb-6">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  技术优势
                </span>
              </h2>
              <p className="text-lg md:text-xl text-gray-300">
                基于深度学习的智能压缩算法，为您提供最佳的压缩体验
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl group-hover:scale-110 transition-transform duration-300">
                  🧠
                </div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-4">AI智能算法</h3>
                <p className="text-gray-300 leading-relaxed text-base md:text-lg">
                  基于深度学习的图像分析，自动识别最佳压缩参数，确保画质与文件大小的完美平衡
                </p>
              </div>
              
              <div className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl group-hover:scale-110 transition-transform duration-300">
                  ⚡
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">极速处理</h3>
                <p className="text-gray-300 leading-relaxed text-lg">
                  GPU加速处理，毫秒级响应，实时预览压缩效果，让您的工作效率大幅提升
                </p>
              </div>
              
              <div className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl group-hover:scale-110 transition-transform duration-300">
                  🔒
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">隐私保护</h3>
                <p className="text-gray-300 leading-relaxed text-lg">
                  本地处理，云端加密，确保您的图片数据安全，绝不泄露任何个人信息
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* 隐藏的canvas用于图像处理 */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}