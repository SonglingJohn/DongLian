'use strict';
const db = uniCloud.database();
const dbCmd = db.command;

exports.main = async (event, context) => {
    const { id } = event;
    
    // 参数验证
    if (!id) {
        return {
            code: 400,
            message: '缺少必要的ID参数'
        };
    }
    
    try {
        // 执行查询操作，这里假设操作的表名为 'activities'，你可以根据实际情况修改
        const res = await db.collection('Activities')
            .doc(id)
            .get();
            
        if (res.data && res.data.length > 0) {
            return {
                code: 200,
                message: '获取成功',
                data: res.data[0]
            };
        } else {
            return {
                code: 404,
                message: '未找到对应记录'
            };
        }
    } catch (err) {
        console.error('查询失败：', err);
        return {
            code: 500,
            message: '服务器内部错误',
            error: err.message
        };
    }
};    