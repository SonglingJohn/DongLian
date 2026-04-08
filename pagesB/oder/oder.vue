<template>
  <view class="container">
    <!-- 顶部标签栏 -->
    <view class="tabs">
      <view
        v-for="(tab, index) in tabList"
        :key="index"
        :class="['tab', activeTab === index ? 'active' : '']"
        @click="activeTab = index"
      >
        {{ tab }}
      </view>
    </view>

    <!-- 订单卡片列表 -->
    <view class="order-list">
      <view
        v-for="(order, index) in orders"
        :key="index"
        class="order-card"
      >
        <!-- 标题和拼团进度 -->
        <view class="order-title">
          {{ order.title }}
          <text class="progress">({{ order.current }}/{{ order.total }})</text>
        </view>
        <!-- 地址 -->
        <view class="order-location">{{ order.location }}</view>

        <!-- 图片展示 -->
        <view class="order-images">
          <image
            v-for="(img, imgIndex) in order.images"
            :key="imgIndex"
            :src="img"
            mode="aspectFill"
            class="order-img"
          />
        </view>

        <!-- 操作按钮 -->
        <view class="order-footer">
          <button class="cancel-btn">取消订单</button>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      tabList: ['发布中', '待支付', '待评价', '已完成'],
      activeTab: 0,
      orders: [
        {
          title: '南京玄武湖地方约会',
          current: 5,
          total: 20,
          location: '南京市区4A级景点',
          images: [
            'https://mp-7bd23d8e-000f-40fb-b26d-3db461453416.cdn.bspapp.com/pic/swp/swp (1).jpg',
            'https://mp-7bd23d8e-000f-40fb-b26d-3db461453416.cdn.bspapp.com/pic/swp/swp (3).jpg',
            'https://mp-7bd23d8e-000f-40fb-b26d-3db461453416.cdn.bspapp.com/pic/swp/swp (2).jpg'
          ]
        },
        {
          title: '关于面友双见面会',
          current: 3,
          total: 100,
          location: '南京市区4A级景点',
          images: [
            'https://mp-7bd23d8e-000f-40fb-b26d-3db461453416.cdn.bspapp.com/pic/swp/swp (5).jpg',
            'https://mp-7bd23d8e-000f-40fb-b26d-3db461453416.cdn.bspapp.com/pic/swp/swp (3).jpg',
            'https://mp-7bd23d8e-000f-40fb-b26d-3db461453416.cdn.bspapp.com/pic/swp/swp (4).jpg'
          ]
        }
      ]
    };
  }
};
</script>

<style scoped>
.container {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.tabs {
  display: flex;
  background-color: #fff;
  border-bottom: 1px solid #e0e0e0;
}

.tab {
  flex: 1;
  text-align: center;
  padding: 24rpx 0;
  font-size: 30rpx;
  color: #888;
}

.tab.active {
  color: #007aff;
  border-bottom: 4rpx solid #007aff;
}

.order-list {
  padding: 20rpx;
}

.order-card {
  background-color: #fff;
  margin-bottom: 20rpx;
  padding: 24rpx;
  border-radius: 16rpx;
  box-shadow: 0 2rpx 6rpx rgba(0, 0, 0, 0.05);
}

.order-title {
  font-size: 32rpx;
  font-weight: bold;
  margin-bottom: 8rpx;
}

.progress {
  font-size: 28rpx;
  color: #ff9900;
  margin-left: 12rpx;
}

.order-location {
  font-size: 26rpx;
  color: #666;
  margin-bottom: 12rpx;
}

.order-images {
  display: flex;
  gap: 12rpx;
  margin-bottom: 16rpx;
}

.order-img {
  width: 200rpx;
  height: 140rpx;
  border-radius: 8rpx;
  object-fit: cover;
}

.order-footer {
  text-align: right;
}

.cancel-btn {
  background-color: #fff;
  border: 1rpx solid #ccc;
  padding: 10rpx 20rpx;
  font-size: 26rpx;
  color: #333;
  border-radius: 8rpx;
}
</style>
