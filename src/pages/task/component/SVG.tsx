import React, { useEffect, useRef } from "react";
import { animate, svg, utils } from "animejs";

const SVG: React.FC = () => {
  const path1Ref = useRef<SVGPolygonElement>(null); // 主多边形（可见）
  const path2Ref = useRef<SVGPolygonElement>(null); // 目标多边形（不可见，用于形变计算）

  useEffect(() => {
    const [$path1, $path2] = [path1Ref.current!, path2Ref.current!];
    /**
     * 生成随机多边形顶点坐标
     * @returns 格式化的SVG points属性字符串
     */
    const generatePoints = () => {
      const total = utils.random(4, 100); // 随机生成顶点数量（4-64个）
      const r1 = utils.random(4, 96); // 随机内半径（4-56px）
      const r2 = 56; // 固定外半径（56px）
      const isOdd = (n: number) => n % 2; // 判断奇偶数辅助函数
      let points = ""; // 存储顶点坐标的字符串
      // 生成顶点坐标（确保偶数个顶点以保证对称）
      for (let i = 0, l = isOdd(total) ? total + 1 : total; i < l; i++) {
        // 交替使用内外半径，创建星形效果
        const r = isOdd(i) ? r1 : r2;
        // 计算当前顶点的角度（弧度制）
        const a = (2 * Math.PI * i) / l - Math.PI / 2;
        // 计算顶点在SVG坐标系中的X、Y坐标
        const x = 152 + utils.round(r * Math.cos(a), 0);
        // 中心点X + 半径×余弦
        const y = 56 + utils.round(r * Math.sin(a), 0);
        // 中心点Y + 半径×正弦
        points += `${x},${y} `;
      }
      return points;
    };
    /**
     * 动画循环函数
     * 1. 为不可见多边形生成新的随机顶点
     * 2. 执行从当前形态到新形态的平滑过渡动画
     * 3. 动画完成后立即开始下一次循环
     */
    const loop = () => {
      utils.set($path2, { points: generatePoints() }); // 为目标多边形设置新的随机顶点
      animate($path1, {
        points: svg.morphTo($path2), // 形态插值动画
        ease: "inOutCirc", // 使用缓动函数实现平滑过渡
        duration: 500,
        onComplete: loop,
      });
    };

    loop();
  }, []);

  return (
    <svg viewBox="0 0 304 112" width={304} height={312}>
      <g strokeWidth={2} stroke="skyblue" strokeLinejoin="round" fill="none">
        {/* 主多边形：初始为八边形，通过动画不断变换形态 */}
        <polygon
          ref={path1Ref}
          points="152,4 170,38 204,56 170,74 152,108 134,74 100,56 134,38"
        />
        {/* 目标多边形：透明度为0不可见，仅用于存储目标形态 */}
        <polygon
          ref={path2Ref}
          style={{ opacity: 0 }}
          points="152,4 170,38 204,56 170,74 152,108 134,74 100,56 134,38"
        />
      </g>
    </svg>
  );
};

export default SVG;
