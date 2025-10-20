'use client';

import React from 'react';
import Image from 'next/image';

interface StatusItem {
  id: string;
  label: string;
  status: 'blue' | 'green' | 'red';
}

const allStatus: StatusItem[] = [
  { id: 'comm', label: '通讯状态', status: 'blue' },
  { id: 'pump', label: '油泵运行', status: 'blue' },
  { id: 'cut', label: '截割运行', status: 'blue' },
  { id: 'conv1', label: '一运运行', status: 'blue' },
  { id: 'conv2', label: '二运运行', status: 'blue' },
  { id: 'spray', label: '喷雾按钮', status: 'blue' },
  { id: 'output', label: '割煤输出', status: 'blue' },
  { id: 'estop', label: '急停', status: 'red' },
  { id: 'start', label: '一键启动', status: 'blue' },
  { id: 'stop', label: '一键停止', status: 'blue' },
  { id: 'demo', label: '示范截割', status: 'blue' },
  { id: 'memory', label: '记忆截割', status: 'blue' },
  { id: 'adaptive', label: '自适应', status: 'blue' },
  { id: 'auto', label: '自动截割', status: 'blue' },
  { id: 'begin', label: '开始', status: 'blue' },
  { id: 'pause', label: '暂停', status: 'blue' },
  { id: 'end', label: '停止', status: 'blue' },
  { id: 'local', label: '本地模式', status: 'green' },
];

export default function ControlPanel() {
  const getStatusClass = (status: 'blue' | 'green' | 'red') => {
    return `status-indicator status-indicator--${status}`;
  };

  return (
    <div className="status-panel">
      <div className="status-row">
        {allStatus.map((item, index) => (
          <React.Fragment key={item.id}>
            <div className={getStatusClass(item.status)}>
              {item.label}
            </div>
            {index < allStatus.length - 1 && (
                <Image
                  src="/images/icons/icon-sep-normal.png"
                  alt="separator"
                  width={12}
                  height={32}
                  className="status-separator"
                  style={{ width: 'auto', height: 'auto' }}
                />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
