'use client';

interface SensorData {
  label: string;
  value: string;
  unit: string;
}

const sensorData: SensorData[] = [
  { label: '七路网压力', value: '0.0', unit: 'Mpa' },
  { label: '油温', value: '0', unit: '°C' },
  { label: '油位', value: '0', unit: 'cm' },
  { label: '粉尘', value: '0.0', unit: 'mg/m³' },
  { label: '拉斜深度', value: '0.00', unit: '%' },
  { label: 'X倾角', value: '0.0', unit: '°' },
  { label: 'Y倾角', value: '0.0', unit: '°' },
  { label: '激光偏位', value: '0.0', unit: 'm' },
  { label: '开挖油缸', value: '0', unit: 'mm' },
  { label: '回转油缸', value: '0', unit: 'mm' },
  { label: '伸缩油缸', value: '0', unit: 'mm' },
  { label: '铲板油缸', value: '0', unit: 'mm' },
  { label: '后支撑油缸', value: '0', unit: 'mm' },
];

export default function SensorDataPanel() {
  return (
    <div className="sensor-panel">
      <h3 className="panel-title">传感器参数实时显示</h3>
      <div className="sensor-list">
        {sensorData.map((sensor, index) => (
          <div key={index} className="sensor-item">
            <span className="sensor-label">{sensor.label}:</span>
            <span className="sensor-value">
              {sensor.value} <span className="sensor-unit">{sensor.unit}</span>
            </span>
          </div>
        ))}
      </div>
      
      <div className="progress-section">
        <h4 className="progress-title">掘进机任务进度0%</h4>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: '0%' }}></div>
        </div>
      </div>
    </div>
  );
}
