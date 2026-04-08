// functions/food/getFoodList/index.js
const db = uniCloud.database();

exports.main = async (event, context) => {
  try {

   
    // 执行数据库查询
    const res = await db.collection('act')
      .get();
    
    // 获取总记录数（用于分页）
    const countData = await db.collection('act').count();
    
    return {
      code: 200,
      message: '成功',
      data: res.data,
      pagination: {
        total: countData.total
      }
    };
  } catch (err) {
    console.error('获取食品列表失败:', err);
    return {
      code: 500,
      message: '服务器内部错误',
      error: err.message
    };
  }
};