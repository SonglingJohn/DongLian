<template>
  <view class="container">
    <!-- 城市选择 + 搜索 -->
    <view class="top-bar">
      <picker :range="cityList" @change="onCityChange">
        <view class="city-picker">{{ selectedCity || '选择城市' }}</view>
      </picker>
      <input
        v-model="searchKeyword"
        placeholder="请输入位置关键词"
        confirm-type="search"
        @confirm="searchLocation"
        class="search-input"
      />
    </view>

    <!-- 地图 + 中心 marker -->
    <view class="map-container">
      <map
        id="map"
        v-if="latitude && longitude"
        :latitude="latitude"
        :longitude="longitude"
        :scale="16"
        style="width: 100%; height: 60vh"
        :markers="markers"
        @regionchange="onMapRegionChange"
        show-location
      ></map>

      <!-- 中心图标 -->
      <image src="/static/marker.png" class="center-marker" />
    </view>

    <!-- 当前地址 -->
    <view class="address-info">
      <text>当前位置：{{ currentAddress }}</text>
	  <view v-if="state==1" class="u-f u-r-w u-tips-color"  style="margin-top: 20rpx;">
	  	<view class="">
	  		驾车 30分钟
	  	</view>
		<view class="">
			骑行 50分钟
		</view>
		<view class="">
			行走 2小时36分钟
		</view>
	  </view>
	  <view class=" " style="margin-top: 10rpx; padding: 80rpx;">			<u-button v-if="state==0" color="#6450e1" shape="circle" @click="qd" >确定</u-button>
			<u-button v-if="state==1" color="#6450e1" shape="circle" @click="cs" >收藏</u-button>		</view>
    </view>
  </view>
</template>

<script>
export default {

	
  data() {
    return {
      latitude: 31.2304, // 默认上海
      longitude: 121.4737,
      currentAddress: '',
      selectedCity: '',
      searchKeyword: '',
      cityList: ['北京', '上海', '广州', '深圳', '南京', '杭州'],
      markers: [],
	  form:{
		latitude: 31.2304, // 默认上海
		longitude: 121.4737, 
		address: ''
	  },
	  shop:{},
	  state:0
    };
  },
  onLoad() {
	  const data = this.$globalData.tempData;
	  if(data){
		  this.state=1
	  }
	   console.log(data); // 1
	   this.latitude=data.latitude
	   this.longitude=data.longitude
	   this.currentAddress=data.B_name
	   // 使用后建议删除，避免数据残留
	   delete this.$globalData.tempData;
    this.getCurrentLocation();
  },
  methods: {
	qd() {
	  const query = encodeURIComponent(JSON.stringify(this.form));
	  uni.redirectTo({
	    url: `/pagesC/addAct/addAct?form=${query}`
	  });
	}
,
cs(){
uni.showToast({
        title: "收藏成功！", // 提示内容
        icon: "success", // 图标（可选值：'success'/'loading'/'none'，默认 success）
        duration: 2000, // 显示时长（毫秒，默认 1500）
        position: "center" // 位置（'top'/'center'/'bottom'，默认 center）
      })
}
,    // 获取当前设备定位
    getCurrentLocation() {
      uni.getLocation({
        type: 'gcj02',
        success: (res) => {
          this.latitude = res.latitude;
          this.longitude = res.longitude;
          this.updateMarker(res.latitude, res.longitude);
          this.reverseGeocode(res.latitude, res.longitude);
        },
        fail: () => {
          uni.showToast({ title: '定位失败', icon: 'none' });
          this.latitude = 31.2304;
          this.longitude = 121.4737;
          this.updateMarker(this.latitude, this.longitude);
        },
      });
    },

    // 更新地图 marker（可选）
    updateMarker(lat, lng) {
      this.markers = [
        {
          id: 1,
          latitude: lat,
          longitude: lng,
          iconPath: '/static/marker.png',
          width: 30,
          height: 30,
        },
      ];
    },

    // 地图拖动后更新地址
    onMapRegionChange(e) {
      if (e.type === 'end') {
        const mapCtx = uni.createMapContext('map', this);
        mapCtx.getCenterLocation({
          success: (res) => {
            this.latitude = res.latitude;
            this.longitude = res.longitude;
			this.form.latitude = res.latitude;
			this.form.longitude = res.longitude;
            this.updateMarker(res.latitude, res.longitude);
            this.reverseGeocode(res.latitude, res.longitude);
          },
          fail: () => {
            console.error('获取中心坐标失败');
          },
        });
      }
    },

    // 高德地图逆地理编码获取地址
    reverseGeocode(lat, lng) {
      uni.request({
        url: `https://restapi.amap.com/v3/geocode/regeo`,
        method: 'GET',
        data: {
          key: '4cb4105125207b5ce10c72941fb0ccdb',
          location: `${lng},${lat}`,
        },
        success: (res) => {
			console.log(res);
          if (res.data.regeocode) {
            this.currentAddress = res.data.regeocode.formatted_address;
			this.form.address = res.data.regeocode.formatted_address;
          } else {
            this.currentAddress = '地址解析失败';
          }
        },
      });
    },

    // 城市下拉框选择
    onCityChange(e) {
      this.selectedCity = this.cityList[e.detail.value];
    },

    // 搜索地点关键词，并跳转地图中心
    searchLocation() {
      if (!this.searchKeyword) return;

      uni.request({
        url: 'https://restapi.amap.com/v3/place/text',
        method: 'GET',
        data: {
          key: '4cb4105125207b5ce10c72941fb0ccdb',
          keywords: this.searchKeyword,
          city: this.selectedCity,
          output: 'JSON',
        },
        success: (res) => {
          const pois = res.data.pois;
          if (pois.length > 0) {
            const location = pois[0].location.split(',');
            const lng = parseFloat(location[0]);
            const lat = parseFloat(location[1]);

            this.latitude = lat;
            this.longitude = lng;
			this.form.latitude = this.latitude ;
			this.form.longitude = this.longitude;

            // 地图中心跳转
            this.$nextTick(() => {
              const mapCtx = uni.createMapContext('map', this);
              mapCtx.moveToLocation({
                latitude: lat,
                longitude: lng,
              });
            });

            this.updateMarker(lat, lng);
            this.currentAddress = pois[0].address || pois[0].name;
			this.form.address=this.currentAddress
            this.searchKeyword = ''; // 可选清空
          } else {
            uni.showToast({ title: '未找到位置', icon: 'none' });
          }
        },
      });
    },
  },
};
</script>

<style>
.container {
  display: flex;
  flex-direction: column;
}
.top-bar {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 10rpx;
}
.city-picker {
  padding: 10rpx 20rpx;
  border: 1px solid #ccc;
  border-radius: 8rpx;
  margin-right: 20rpx;
}
.search-input {
  flex: 1;
  border: 1px solid #ccc;
  border-radius: 8rpx;
  padding: 10rpx;
}
.map-container {
  position: relative;
}
.center-marker {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 40px;
  height: 40px;
  transform: translate(-50%, -100%);
  pointer-events: none;
}
.address-info {
  padding: 20rpx;
  font-size: 28rpx;
}
</style>
