import { createTimeline } from "animejs";
import { useEffect, useRef } from "react";

const Timeline = () => {
  const squareRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const triangleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (squareRef.current && circleRef.current && triangleRef.current) {
      const tl = createTimeline({
        defaults: {
          duration: 700,
        },
        // 设置循环选项
        loop: true,
      });

      tl.label("start")
        .add(".square", { x: "9rem" }, 500) // 使其在水平方向上向右移动 9rem 的距离。动画在时间轴开始后的 500 毫秒时启动。
        .add(".circle", { x: "9rem" }, "start") // 动画在 start 标记的时间点启动，也就是和 .square 动画的起始时间点对齐。
        .add(".triangle", { x: "9rem", rotate: "1turn" }, "<-=500"); // 使其在水平方向上向右移动 9rem 的距离，同时旋转一圈（ 1turn ）

      // 返回一个清理函数，用于在组件卸载时停止动画
      return () => {
        tl.pause();
      };
    }
  }, []);

  return (
    <div className="animation-container">
      <div
        className="square"
        ref={squareRef}
        style={{ width: "50px", height: "50px", backgroundColor: "red" }}
      ></div>
      <div
        className="circle"
        ref={circleRef}
        style={{
          width: "50px",
          height: "50px",
          backgroundColor: "blue",
          borderRadius: "50%",
          marginTop: "20px",
        }}
      ></div>
      <div
        className="triangle"
        ref={triangleRef}
        style={{
          width: "0",
          height: "0",
          borderLeft: "25px solid transparent",
          borderRight: "25px solid transparent",
          borderBottom: "50px solid green",
          marginTop: "20px",
        }}
      ></div>
      <div>
        {/* <button onClick={() => tl.reverse()}>reverse</button> */}
      </div>
    </div>
  );
};

export default Timeline;
