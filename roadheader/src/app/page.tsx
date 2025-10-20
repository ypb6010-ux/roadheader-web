import Header from './components/layout/Header';
import ControlPanel from './components/layout/ControlPanel';
import SensorDataPanel from './components/panels/SensorDataPanel';
import TrajectoryPanel from './components/panels/TrajectoryPanel';
import './styles/variables.css';
import './styles/main.css';

export default function Home() {
  return (
    <div className="app-container">
      <div className="app-container-mask">     
      {/* 顶部导航 */}
      <Header />
      
      {/* 主内容区 */}
      <div className="main-content-wrapper">
        {/* 控制面板 */}
        <ControlPanel />
        
        {/* 左侧面板 */}
        <aside className="left-panel">
          <SensorDataPanel />
        </aside>

        {/* 中央3D视图区 */}
        <main className="center-view">
          <div className="view-3d">
            <div className="view-placeholder">
              <h2>3D场景视图</h2>
              <p>等待3D模型加载...</p>
            </div>
          </div>
        </main>

        {/* 右侧面板 */}
        <aside className="right-panel">
          <div className="monitor-panel">
            <h3 className="panel-title">传感器实时监测</h3>
            <select className="sensor-select">
              <option>油泵电流</option>
              <option>截割电流</option>
              <option>二运电流</option>
            </select>
            <div className="chart-placeholder">
              <p>图表区域</p>
            </div>
          </div>

          <div className="current-cards">
            <div className="current-card">
              <h4>截割电流</h4>
              <div className="current-values">
                <span>A相:0.0</span>
                <span>B相:0.0</span>
                <span>C相:0.0</span>
              </div>
            </div>
            <div className="current-card">
              <h4>二运电流</h4>
              <div className="current-values">
                <span>A相:0.0</span>
                <span>B相:0.0</span>
                <span>C相:0.0</span>
              </div>
            </div>
            <div className="current-card">
              <h4>风机电流</h4>
              <div className="current-values">
                <span>A相:0.0</span>
                <span>B相:0.0</span>
                <span>C相:0.0</span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* 底部面板 */}
      <footer className="bottom-panel">
        <div className="bottom-section">
          <h4>截割轨迹</h4>
          <div className="section-content">
            <TrajectoryPanel />
          </div>
        </div>
        <div className="bottom-section">
          <h4>雷达导航图</h4>
          <div className="section-content radar-view"></div>
        </div>
        <div className="bottom-section">
          <h4>电子围栏</h4>
          <div className="section-content fence-view"></div>
        </div>
        <div className="bottom-section">
          <h4>工作日志</h4>
          <div className="section-content log-view">
            <div className="log-item">2025-10-16 15:54:28 系统启动</div>
            <div className="log-item">2025-10-16 14:50:40 进入本地模式</div>
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
}
