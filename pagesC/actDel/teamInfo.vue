<template>
	<view class="" style="padding: 10px;">
		<view class="u-f">
			<u-tag size="mini" text="发起人" type="error"></u-tag>
		</view>
		<view class="" v-if="list[0]" style="margin-top: 10px;">
			<u-avatar  size="60" :src="list[0].avatar_file.url"></u-avatar>
		</view>
		<view class="u-f" style="margin-top: 50px;">
			<u-tag size="mini" text="拼场成员" type="primary"></u-tag>
		</view>
		   <uni-icons type="plus" color="#3c9cff" size="60" @click="yaoqing" ></uni-icons>
		<view class="u-f" v-for="item in list.slice(1)"  v-if="item" style="margin-top: 10px;">
			<u-avatar  size="60" :src="item.avatar_file.url"></u-avatar>
			<view class="circle-plus">
			    <!-- uni-icons 加号图标 -->
			    <uni-icons type="plus" color="#3c9cff" size="60" @click="yaoqing()"></uni-icons>
			  </view>
		</view>
		
	</view>
	
</template>

<script>
	const db =uniCloud.database()
	export default {
		
		onLoad(e){
			let id =e.id
			uniCloud.callFunction({
				name: 'actDel',
				data: {
					id: id
				}
			}).then(res => {
				this.teamList=res.result.data.teamList
				this.teamList.forEach(item=>{
				db.collection('uni-id-users').where(`_id=="${item}"`).field('_id,avatar_file,nickname').get().then(res=>{
					this.list.push(res.result.data[0])
				})
				})
				console.log(this.list);
				 
				 
				
			
			})
		},
		data() {
			return {
				teamList:[],
				list:[],
				
				
			}
		},
		methods: {
			yaoqing(){
				uni.navigateTo({
					url:'/pagesC/yaoqing/yaoqing'
				})
				
			}
			
		}
	}
</script>

<style>
.circle-plus {
  /* 圆形容器样式 */
  display: flex;
  justify-content: center;
  align-items: center;
  width: 120rpx; /* 圆形直径 */
  height: 120rpx;
  border-radius: 50%; /* 圆形 */
  background-color: #007AFF; /* 背景色 */
  color: white; /* 图标颜色 */
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1); /* 阴影 */
}
</style>
