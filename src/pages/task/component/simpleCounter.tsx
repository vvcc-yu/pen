import React from "react";

// 1. 定义自定义元素类型
declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "simple-counter": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          ref?: React.Ref<HTMLElement> & React.RefObject<SimpleCounterElement>;
          onCountChanged?: (event: CustomEvent<{ count: number }>) => void;
        },
        HTMLElement
      >;
    }
  }
}

interface SimpleCounterElement extends HTMLElement {
  reset: () => void;
}

// 2. 定义自定义元素（原生JS）
class SimpleCounter extends HTMLElement {
  count: number = 0;

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot!.innerHTML = `
      <style>
        :host {
          display: block;
          padding: 15px;
          background: #f0f8ff;
          border-radius: 8px;
          margin: 10px 0;
          text-align: center;
          border: 1px solid #3498db;
        }
        button {
          background: #3498db;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 16px;
          transition: background 0.3s;
        }
        button:hover {
          background: #2980b9;
        }
      </style>
      <button>点击计数: 0</button>
    `;

    this.shadowRoot!.querySelector("button")!.onclick = () => {
      this.count++;
      this.shadowRoot!.querySelector(
        "button"
      )!.textContent = `点击计数: ${this.count}`;
      this.dispatchEvent(
        new CustomEvent("count-changed", {
          detail: { count: this.count },
        })
      );
    };
  }

  // 自定义方法
  reset() {
    this.count = 0;
    this.shadowRoot!.querySelector("button")!.textContent = `点击计数: 0`;
  }
}

// 注册自定义元素
if (!customElements.get("simple-counter")) {
  customElements.define("simple-counter", SimpleCounter);
}

// 3. React 组件 (TypeScript)
const CounterDemo: React.FC = () => {
  // 处理自定义事件
  const handleCountChanged = (e: CustomEvent<{ count: number }>) => {
    console.log(`当前计数: ${e.detail.count}`);
  };

  return (
    <div>
      <div>
        <p style={{ marginTop: 0 }}>
          这个示例展示了 React 19 如何与自定义元素无缝集成
        </p>

        {/* 使用自定义元素 */}
        <simple-counter
          // ref={counterRef} //格式错误
          onCountChanged={(e: CustomEvent<{ count: number }>) =>
            handleCountChanged(e)
          }
        />
      </div>
    </div>
  );
};

export default CounterDemo;
