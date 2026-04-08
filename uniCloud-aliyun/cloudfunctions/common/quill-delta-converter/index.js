// uniCloud/common/quill-delta-converter/index.js
module.exports = {
  // Quill Delta 转换器实现
  toJson: (delta) => {
    try {
      return JSON.stringify(delta);
    } catch (err) {
      console.error('转换 Delta 到 JSON 失败:', err);
      return delta;
    }
  },
  fromJson: (jsonStr) => {
    try {
      return JSON.parse(jsonStr);
    } catch (err) {
      console.error('解析 JSON 到 Delta 失败:', err);
      return jsonStr;
    }
  }
};