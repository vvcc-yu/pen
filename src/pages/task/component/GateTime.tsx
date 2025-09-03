import { useState, useEffect } from 'react';
// 从 animejs 库引入创建定时器的函数
import { createTimer } from 'animejs';

const GateTime: React.FC = () => {
  // 定义 time 状态，用于记录当前计时的秒数，初始值为 0
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  // 定义 timer 状态，用于存储定时器实例，初始值为 null
  const [timer, setTimer] = useState<any>(null);

  useEffect(() => {
    if (isRunning) {
      // 创建一个定时器实例
      const timerInstance = createTimer({
        duration: 1000, // 每次计时周期为 1000 毫秒（即 1 秒）
        loop: true, // 开启循环计时
        autoplay: true, // 自动开始计时
        frameRate: 130, // 设置帧率为 30
        // 每次更新时，将计时秒数加 1
        onUpdate: () => {
          setTime(prev => prev + 1);
        },
        // 每次循环结束时，将计时秒数重置为 0
        onLoop: () => { 
          setTime(0);
        }
      });
      setTimer(timerInstance);
    } else {
      // 当定时器未运行时，暂停当前的定时器实例
      timer?.pause();
    }
    return () => {
      timer?.pause();
    };
  }, [isRunning]);

  // 定义格式化时间的函数，将秒数转换为 "MM:SS" 格式
  const formatTime = (seconds: number) => {
    // 计算分钟数
    const mins = Math.floor(seconds / 60);
    // 计算剩余的秒数
    const secs = seconds % 60;
    // 将分钟数和秒数格式化为两位数，并用冒号连接后返回
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div style={{ padding: '16px', textAlign: 'center' }}>
      <h2>定时器</h2>
      <div style={{ fontSize: '24px', margin: '16px 0' }}>
        {formatTime(time)}
      </div>
      <div>
        <button onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? '暂停' : '开始'}
        </button>
        <button 
          onClick={() => {
            setTime(0);
            setIsRunning(false);
          }}
          style={{ marginLeft: '8px' }}
        >
          重置
        </button>
      </div>
    </div>
  );
};

// 导出 Gate 组件
export default GateTime;
