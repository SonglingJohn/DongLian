const db = uniCloud.database();

exports.main = async (event, context) => {
  try {
    // 查询轮播图表，按 index 字段升序排列
    const res = await db.collection('swp')
      .orderBy('index', 'asc')
      .get();
    
    return {
      code: 200,
      message: '获取轮播图列表成功',
      data: res.data
    };
  } catch (err) {
    console.error('获取轮播图失败:', err);
    return {
      code: 500,
      message: '服务器内部错误',
      error: err.message
    };
  }
};