'use strict';
const db = uniCloud.database();

exports.main = async (event) => {
  const { _id } = event;
  
  if (!_id) return { code: 400, message: '缺少_id' };
  
  try {
    const { data } = await db.collection('uni-id-users')
      .doc(_id)
      .field({ avatar_file: true, nickname: true }) // 只返回头像和昵称
      .get();
      
    return data.length ? 
      { code: 200, data: data[0] } : 
      { code: 404, message: '用户不存在' };
  } catch (e) {
    return { code: 500, message: '查询失败', error: e.message };
  }
};  