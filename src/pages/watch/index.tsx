import { Button, Rate } from "antd";
import { useNavigate } from "react-router-dom";
import StarRating from "./component/Start";
import StateSelect from "./component/TreeSelect";
const Watch = () => {
   const navigate = useNavigate();
  return (
     <div className="grid-container">
      <Button onClick={() => navigate("/task")}>切换任务页面</Button>
      <div className="grid-item">
        <StarRating size="medium" defaultValue={3.5}  allowHalf />
        <Rate defaultValue={3.5} allowHalf  />
        <br/>
        <StateSelect />
      </div>
      <div className="grid-item">

      </div>
      <div className="grid-item">
      </div>
      <div className="grid-item">
      </div>
      <div className="grid-item">
      </div>
      <div className="grid-item">
      </div>
      <div className="grid-item">
      </div>
    </div>
  )
}
export default Watch;  // 添加这一行