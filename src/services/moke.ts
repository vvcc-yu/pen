// 定义树节点接口
interface TreeNode {
  id: string;
  title: string;
  isLeaf?: boolean;
  children?: TreeNode[];
}

// 定义API响应接口
interface ApiResponse {
  success: boolean;
  data?: TreeNode[];
  message?: string;
}

// 模拟树数据
const mockTreeData: Record<string, TreeNode[]> = {
  // 根节点下的子节点
  'root': [
    { id: 'node1', title: '节点1', isLeaf: false },
    { id: 'node2', title: '节点2', isLeaf: false },
    { id: 'node3', title: '节点3', isLeaf: true },
  ],
  // 节点1下的子节点
  'node1': [
    { id: 'node1-1', title: '节点1-1', isLeaf: true },
    { id: 'node1-2', title: '节点1-2', isLeaf: false },
  ],
  // 节点2下的子节点
  'node2': [
    { id: 'node2-1', title: '节点2-1', isLeaf: true },
    { id: 'node2-2', title: '节点2-2', isLeaf: true },
    { id: 'node2-3', title: '节点2-3', isLeaf: true },
  ],
  // 节点1-2下的子节点
  'node1-2': [
    { id: 'node1-2-1', title: '节点1-2-1', isLeaf: true },
    { id: 'node1-2-2', title: '节点1-2-2', isLeaf: true },
  ],
};

/**
 * 根据节点ID查询子节点
 * @param nodeId - 节点ID，根节点使用'root'
 * @returns 包含子节点的Promise
 */
export const queryNodeById = async (nodeId: string): Promise<ApiResponse> => {
  return new Promise((resolve) => {
    // 模拟网络延迟
    setTimeout(() => {
      // 检查节点是否存在
      if (mockTreeData[nodeId]) {
        resolve({
          success: true,
          data: mockTreeData[nodeId],
        });
      } else {
        resolve({
          success: false,
          message: `节点 ${nodeId} 不存在或没有子节点`,
        });
      }
    }, 500 + Math.random() * 500); // 随机延迟500-1000ms
  });
};