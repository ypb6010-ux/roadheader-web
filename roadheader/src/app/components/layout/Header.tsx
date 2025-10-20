'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Header() {
  const [currentTime, setCurrentTime] = useState('');
  const [settingsHover, setSettingsHover] = useState(false);
  const [lockHover, setLockHover] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const time = new Date().toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      setCurrentTime(time);
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <header className="header">
      <div className="header-content">
        {/* 左侧时间 */}
        <div className="header-time">
          {currentTime || '加载中...'}
        </div>

        {/* 中间Logo和标题 */}
        <div className="header-title">
            <Image
              src="/images/logos/logo-system-without-title.png"
              alt="Logo"              
              width={40}
              height={40}
              className="header-logo"
              style={{ width: 'auto', height: 'auto' }}
            />
          <h1 className="header-title-text">掘进机导航控制系统</h1>
        </div>

        {/* 右侧控制按钮 */}
        <div className="header-controls">
          <button className="header-btn" onMouseEnter={() => setSettingsHover(true)} onMouseLeave={() => setSettingsHover(false)}>
            <Image src={settingsHover ? "/images/icons/icon-settings-hover.png" : "/images/icons/icon-settings-normal.png"} alt="设置" width={20} height={20} />
          </button>
          <button className="header-btn" onMouseEnter={() => setLockHover(true)} onMouseLeave={() => setLockHover(false)}>
            <Image src={lockHover ? "/images/icons/icon-lock-hover.png" : "/images/icons/icon-lock-normal.png"} alt="锁定" width={20} height={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
