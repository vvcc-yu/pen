// 正确导入TreeSelect组件
import { TreeSelect } from "antd";
import { useState } from "react";
import { queryNodeById } from "../../../services/moke";

const StateSelect = () => {
  const [treeData, setTreeData] = useState([{
    id: 'root',
    title: '根节点',
    isLeaf: false,
  }]);
  const [value, setValue] = useState<string[]>([]);

  // 加载子节点数据
  const onLoadData = async (node: any) => {
    console.log('加载节点数据:', node);
    const response = await queryNodeById(node.id);
    if (response.success && response.data) {
      console.log('获取子节点成功:', response.data);
      // 更新树数据
      const updateTree = (nodes: any[], nodeId: string, children: any[]): any[] => {
        return nodes.map((item) => {
          if (item.id === nodeId) {
            return { ...item, children, isLeaf: false };
          }
          if (item.children) {
            return { ...item, children: updateTree(item.children, nodeId, children) };
          }
          return item;
        });
      };

      const newTreeData = updateTree([...treeData], node.id, response.data);
      setTreeData(newTreeData);
    } else {
      console.log('获取子节点失败:', response.message);
    }
  };

  const onChange = (newValue: string[]) => {
    setValue(newValue);
  };

  return (
    <TreeSelect
      treeData={treeData}
      value={value}
      onChange={onChange}
      multiple
      style={{ width: '150px' }}
      treeCheckable
      placeholder="Please select"
      loadData={onLoadData}
      // 使用fieldNames属性指定节点字段
     fieldNames={{
        value: 'id',
        label: 'title',
        children: 'children'
      }}
      // 开启调试模式
      showSearch
    />
  );
};

export default StateSelect;