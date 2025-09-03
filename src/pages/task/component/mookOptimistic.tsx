import { useOptimistic, useState, startTransition } from "react";

const LikeButton = () => {
  const [likes, setLikes] = useState(0);

  const [optimisticLikes, addOptimisticLike] = useOptimistic(
    likes,
    (current, amount: any) => {
      return current + amount;
    }
  );
  // 模拟点赞接口
  const likePost = async (): Promise<boolean> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // 随机模拟成功或失败
        const isSuccess = Math.random() > 0.5;
        resolve(isSuccess);
      }, 5000);
    });
  };
  const handleClick = async () => {
    // 开始显式过渡
    startTransition(async () => {
      // 立即触发乐观更新
      addOptimisticLike(1);
      try {
        const isSuccess = await likePost();
        if (!isSuccess) {
          addOptimisticLike(-1);
          alert("点赞失败，请重试");
        } else {
          // 如果成功，更新实际点赞数
          setLikes((prev) => {
            return prev + 1;
          });
          alert("点赞成功");
        }
      } catch (error) {
        console.error("请求失败:", error);
        addOptimisticLike(-1);
      }
    });
  };

  return (
    <div>
      <button onClick={handleClick}>
        乐观点赞 ({optimisticLikes})
        {likes !== optimisticLikes && (
          <span style={{ color: "red", marginLeft: 8 }}>更新中...</span>
        )}
      </button>
      <div style={{ marginTop: 20 }}>
        <p>实际值: {likes}</p>
      </div>
    </div>
  );
};
export default LikeButton;
