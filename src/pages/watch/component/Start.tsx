// 要求：
// 1. 接收size(small/medium/large)控制星星大小
// 2. 允许点击交互（半星功能可选）
// 3. 支持受控/非受控两种模式
// 示例代码框架：
import React, { useState, useEffect } from "react";
import "./start.css";
import { StarOutlined } from "@ant-design/icons";

type Size = "small" | "medium" | "large";

interface Props {
  value?: number; // 受控值（不传则非受控）
  defaultValue?: number; // 非受控时的默认值
  onChange?: (v: number) => void;
  size?: Size;
  allowHalf?: boolean; // 是否允许半星
  max?: number; // 星星数量，默认 5
}
const StarRating = ({
  value: propValue,
  defaultValue = 0,
  size,
  allowHalf = true,
  max = 5,
  onChange,
}: Props) => {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [hoverValue, setHoverValue] = useState<number | null>(null);
  const isControlled = propValue !== undefined;
    const currentValue = isControlled ? propValue : internalValue;
  useEffect(() => {
    if (isControlled) {
      setInternalValue(propValue);
    }
  }, [propValue, , isControlled]);
  // 处理点击事件
  const handleClick = (e: React.MouseEvent, starIndex: number) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const halfWidth = rect.width / 2;
    const isLeftHalf = clickX < halfWidth;

    let rating = starIndex;
    if (allowHalf && isLeftHalf) {
      rating = starIndex - 0.5;
    }

    if (!isControlled) {
      setInternalValue(rating);
    }
    onChange?.(rating);
  };

  // 生成星星数组
  const stars = Array.from({ length: max }, (_, index) => {
    const starIndex = index + 1;
    const halfStarIndex = starIndex - 0.5;
    let starType = 'empty';

    // 确定星星类型（实心、半星或空心）
    const displayValue = hoverValue !== null ? hoverValue : currentValue;
    if (displayValue >= starIndex) {
      starType = 'full';
    } else if (allowHalf && displayValue >= halfStarIndex) {
      starType = 'half';
    }

    return (
      <div
        key={starIndex}
        className={`star ${starType} ${size}`}
        onClick={(e) => handleClick(e, starIndex)}
        onMouseEnter={(e) => {
          // 模拟悬停时的半星/全星效果
          const rect = e.currentTarget.getBoundingClientRect();
          const mouseX = e.clientX - rect.left;
          const halfWidth = rect.width / 2;
          const isLeftHalf = mouseX < halfWidth;

          if (allowHalf && isLeftHalf) {
            setHoverValue(starIndex - 0.5);
          } else {
            setHoverValue(starIndex);
          }
        }}
        onMouseLeave={() => setHoverValue(null)}
        role="button"
        aria-label={`Rate ${starIndex} stars`}
      >
        <StarOutlined />
      </div>
    );
  });
  return (
    // 如果没有 `aria-live` 属性，当星级评分组件的内容动态更新时（例如用户点击选择新的评分），
    // 屏幕阅读器等辅助技术不会自动播报这些变化。这会导致视障用户无法及时得知评分的更新，
    // 降低了组件的可访问性。添加 `aria-live="polite"` 可以让屏幕阅读器在当前任务完成后播报更新内容。
    <div className="star-rating" aria-live="polite">
      {stars}
    </div>
  );
};
export default StarRating;
