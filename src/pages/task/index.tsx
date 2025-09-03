import Animation from "./component/Animation";
import GateTime from "./component/GateTime";
import LikeButton from "./component/mookOptimistic";
import Pen from "./component/Pen";
import CounterDemo from "./component/simpleCounter";
import Speed from "./component/Speed";
import SVG from "./component/SVG";
import Timeline from "./component/Timeline";
import "./index.css";
import { Button } from "antd";
import { useNavigate } from "react-router-dom";
const Task = () => {
  const navigate = useNavigate();
  return (
    <div className="grid-container">
      <Button onClick={() => navigate("/watch")}>切换watch页面</Button>
      <div className="grid-item">
        <GateTime />
      </div>
      <div className="grid-item">
        <Animation />
      </div>
      <div className="grid-item">
        <Timeline />
      </div>
      <div className="grid-item">
        <SVG />
      </div>
      <div className="grid-item">
        <Speed />
      </div>
      <div className="grid-item">
        <CounterDemo />
      </div>
      <div className="grid-item">
        <LikeButton />
      </div>
       <div className="grid-item">
        <Pen />
      </div>
    </div>
  );
};
export default Task;
