'use client';

import { timeStamp } from 'console';
import React, { useEffect, useRef, useState} from 'react';

interface CutData {
  x: number;
  y: number;
}

export default function TrajectoryPanel() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const offscreenCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const cutDataRef = useRef<CutData[]>([]);
  const lastDrawnIndexRef = useRef<number>(0);
  const animationRef = useRef<number | null>(null);
  const headImagesRef = useRef<HTMLImageElement[]>([]);
  const currentHeadIndexRef = useRef<number>(0);

  // 坐标转换：从(0,0)-(1,1)到canvas像素坐标
  // 注意：canvas的y轴向下，需要翻转
  const transformCoords = (x: number, y: number, width: number, height: number) => {
    return {
      px: x * width,
      py: (1 - y) * height  // 翻转y轴，使左下角为(0,0)
    };
  };

  useEffect(()=>{
    const loadHeadImages = async () => {
      const images = await Promise.all(
        Array.from({ length: 5 }, (_, i) =>
          new Promise<HTMLImageElement>((resolve) => {
            const img = new Image();
            img.src = `/images/icons/icon-header-0${i + 1}.png`;
            img.onload = () => resolve(img);
          })
        )
      );
      headImagesRef.current = images;
    };
    loadHeadImages();
  },[]);

  // 加载截割数据
  useEffect(() => {
    const connectWS = () => {
      const ws = new WebSocket('ws://localhost:8080/simCutting');
      ws.onopen = () => {
        console.log("WebSocket connected");
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          cutDataRef.current.push({ x: data[0], y: data[1] });
        } catch (err) {
          console.error("JSON parse error:", err);
        }
      };

      ws.onclose = () => {
        console.log("WebSocket closed");
        setTimeout(connectWS, 2000); // 2秒后重连
      };

      ws.onerror = (err) => {
        console.error("WebSocket error:", err);
      };

      // cleanup when component unmounts
      return () => {
        ws.close();
      };
    };
    const result = connectWS();
    return result;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 设置canvas尺寸
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;

      // 创建离屏canvas用于保持轨迹历史
      if (!offscreenCanvasRef.current) {
        offscreenCanvasRef.current = document.createElement('canvas');
      }
      offscreenCanvasRef.current.width = canvas.width;
      offscreenCanvasRef.current.height = canvas.height;

      // 重置绘制索引，重新绘制所有数据
      lastDrawnIndexRef.current = 0;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const draw = () => {
      if (!ctx || !offscreenCanvasRef.current) return;

      const offscreenCtx = offscreenCanvasRef.current.getContext('2d');
      if (!offscreenCtx) return;

      // 只绘制新增的点
      if (lastDrawnIndexRef.current < cutDataRef.current.length) {
        for (let i = lastDrawnIndexRef.current; i < cutDataRef.current.length; i++) {
          const point = cutDataRef.current[i];
          const { px, py } = transformCoords(point.x, point.y, canvas.width, canvas.height);

          // 在离屏canvas上绘制，使用半透明颜色实现叠加效果
          offscreenCtx.fillStyle = 'rgba(0, 255, 255, 0.005)';  // 半透明青色
          offscreenCtx.beginPath();
          offscreenCtx.arc(px, py, 15, 0, Math.PI * 2);
          offscreenCtx.fill();          
        }

        lastDrawnIndexRef.current = cutDataRef.current.length;
      }

      // 将离屏canvas内容绘制到主canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(offscreenCanvasRef.current, 0, 0);
      
      // 绘制掘进机头部图标
      if (headImagesRef.current.length > 0 && cutDataRef.current.length > 0) {
        const { px, py } = transformCoords(cutDataRef.current[cutDataRef.current.length - 1].x, cutDataRef.current[cutDataRef.current.length - 1].y, canvas.width, canvas.height);
        const headImg = headImagesRef.current[currentHeadIndexRef.current];
        const imgWidth = 40;
        const imgHeight = 40;
        ctx.drawImage(headImg, px - imgWidth / 2, py - imgHeight / 2, imgWidth, imgHeight);
        // 更新头部图标索引，实现动画效果
        currentHeadIndexRef.current = (currentHeadIndexRef.current + 1) % headImagesRef.current.length;
      }
    };
 
    const animate = () => {      
      draw();
      animationRef.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', resizeCanvas);
    };
  });

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          backgroundImage: 'url(/images/backgrounds/bg-track-grid.png)',
          backgroundSize: 'contain',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />     
    </div>
  );
}
