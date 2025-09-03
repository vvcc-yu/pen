import  { useEffect } from "react";
import { animate } from "animejs";

const Animation = () => {
  useEffect(() => {
    // 定义第一个动画（Hello World 的跳动和翻转）
    const animation = animate(".char", {
      y: [
        { to: "-2.75rem", ease: "outExpo", duration: 600 }, // 向上跳
        { to: 0, ease: "outBounce", duration: 800, delay: 100 }, // 跳回原位
      ],
      rotate: {
        from: "-1turn", // 从 -1 圈开始翻转
        to: 0, // 翻转回原位
        duration: 800, // 翻转持续时间
        delay: 0, // 翻转延迟
      },
      delay: (_, i) => i * 50, // 每个字符的延迟
      ease: "inOutCirc", // 缓动函数
      loopDelay: 1000, // 循环延迟
      loop: true, // 循环动画
    });

    // 定义第二个动画（Why 的水平移动）
    const animationTwo = animate(".rachs", {
      x: [
        { to: "100%", duration: 1000 }, // 从左向右移动
        { to: "-100%", duration: 1000 }, // 从右向左移动
      ],
      scale: [
        { to: 1.5, duration: 500, easing: "easeOutQuad" }, // 放大
        { to: 0.8, duration: 500, easing: "easeInQuad" }, // 缩小
      ],
      color: [
        { to: "#ff6347", duration: 500 }, // 变为红色
        { to: "#4681b4", duration: 500 }, // 变为蓝色
      ],
      delay: (_, i) => i * 70, // 每个字符的延迟
      loop: true, // 循环动画
    });

    // 合并清理函数
    return () => {
      animation.pause();
      animationTwo.pause();
    };
  }, []);

  return (
    <div style={{ overflow: "hidden" }}>
      <span
        style={{
          display: "flex",
          fontSize: 35,
          fontWeight: 600,
          marginTop: 30,
          color: "skyblue",
        }}
      >
        {Array.from("Hello World! AAAAA").map((char, index) => (
          <span
            key={index}
            className="char"
            style={{ display: "inline-block" }} // 关键修复
          >
            {char}
          </span>
        ))}
      </span>
      <div style={{ margin: 20,fontSize:20,fontWeight:600}}>
        {Array.from("SolarCorona && VVCCaa").map((char, index) => (
          <span key={index} className="rachs" style={{ display: "inline-block" }}>
            {char}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Animation;