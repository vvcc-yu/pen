// 基于 animejs 的粒子动画 + 速度滑块
// ‑ 150 个粒子无限循环
// ‑ <input type="range"> 实时控制 engine.speed
import React, { useEffect, useRef } from "react";
import { engine, animate, utils } from "animejs";
import "./Speed.css";

const Speed: React.FC = () => {
  // 容器 ref，用来挂粒子
  const containerRef = useRef<HTMLDivElement>(null);
  // 滑块 ref，用来绑定事件
  const rangeRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // 只有挂载后才有 DOM
    const $container = containerRef.current;
    const $range = rangeRef.current;
    if (!$container || !$range) return;

    // ---------- 1. 创建 150 个粒子 ----------
    const particles: HTMLElement[] = [];
    for (let i = 0; i < 150; i++) {
      const p = document.createElement("div");
      p.classList.add("particle");
      $container.appendChild(p);
      particles.push(p);
    }

    // ---------- 2. 为每个粒子施加动画 ----------
    particles.forEach((p) => {
      animate(p, {
        // 随机位移
        x: utils.random(-10, 10, 2) + "rem",
        y: utils.random(-3, 3, 2) + "rem",
        // 先放大再缩小
        scale: [{ from: 0, to: 1 }, { to: 0 }],
        // 随机延迟，制造“散开”感
        delay: utils.random(0, 1000),
        // 无限循环
        loop: true,
        // 关键帧：透明度
        opacity: [
          { to: 0, duration: 400 }, // 变为透明
          { to: 1, duration: 400 }, // 恢复不透明
        ],
      });
    });

    // ---------- 3. 滑块联动 engine.speed ----------
    const onInput = () => {
      // 用 animejs 的工具包做同步，避免频繁 setState
      utils.sync(() => {
        engine.speed = Number($range.value);
      });
    };
    $range.addEventListener("input", onInput);

    // ---------- 4. 清理 ----------
    return () => {
      // 卸载时移除事件监听
      $range.removeEventListener("input", onInput);
      // 移除所有粒子节点（防止内存泄漏）
      particles.forEach((p) => p.remove());
      // 如果还有 animejs 实例需要手动销毁，可放这里
    };
  }, []);

  return (
    <>
      {/* 粒子容器 */}
      <div ref={containerRef} className="large row container" />
      {/* 控制区 */}
      <div className="medium row">
        <fieldset className="controls">
          <input
            ref={rangeRef}
            type="range"
            min={0.1}
            max={2}
            step={0.01}
            defaultValue={1}
            className="range"
            aria-label="Animation speed"
          />
        </fieldset>
      </div>
    </>
  );
};

export default Speed;
