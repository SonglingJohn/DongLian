<template>
	<view>
		<u-sticky >
			<u-row class="top" >
			<u-col span="3">
				<view class="">
					<u-icon name="/static/tabbar/ai (2).png" size="30" label="智能AI" @click="goAI()">  </u-icon>
				</view>
			</u-col>
			<u-col span="8">
				<view class="">
					<u-search  placeholder="点击搜索"  indicator  :show-action="false" disabled @click="goSearch"></u-search>
				</view>
			</u-col>
		</u-row>
		</u-sticky>
		
		<u-swiper style="margin: 15rpx;"   :list="swp"  previousMargin="30" nextMargin="30" keyName="imgUrl" height="250rpx" circular ></u-swiper>
		
		<view class="" style="margin-top: 30rpx;">
			<u-grid :col="4" :border="false">
				<u-grid-item  v-for="item in all.slice(0,7)" @click="goIcon(item.name)" > 
				<view class="" style="margin: 10rpx;">
					<u-icon  :name="item.imgUrl" size="35" ></u-icon>
				</view>
					<text class="grid-text">{{item.name}}</text>	
				</u-grid-item>
				<u-grid-item @click="goAll">
					<view class="" style="margin: 10rpx;" >
						<u-icon  name="more-circle-fill" size="35" ></u-icon>
					</view>
					<text class="grid-text">更多服务</text>	
				</u-grid-item>
			</u-grid>
		</view>
		
		<view class="u-r-w" style="padding-left: 20rpx;padding-right: 20rpx; margin-top: 30rpx; margin-bottom: 30rpx;">
			<view class="u-w" style="font-size: 30rpx;">
				附近拼场
			</view>
			<view class="u-tips-color"  @click="goAct">
				 <u-icon name="arrow-right" labelSize="15" color="#a39c9c" label-color="#a39c9c" label-pos="left" label="更多"></u-icon>
			</view>
			<!-- <view class="u-tips-color" @click="goAct">
				更多 >
			</view> -->
		</view>
		<!-- 活动 -->
		<view class="actFlex" style="padding: 10rpx;">
			<view class="" v-for="item in act" style="width: 48vw; margin-bottom: 20px; " @click="goDel(item._id)">
				<view class="u-text-center" style="width: 48vw; ">
				<u-image :src="item.imgList[0]" width="47vw" radius="3px" ></u-image>	
				</view>
				<view class="" style="width: 46vw;margin: 15rpx; font-size: 30rpx;">
					{{item.actName}}
				</view>
				<view class="u-r-w" v-if="item.user_id[0].avatar_file" style="width: 46vw;margin: 15rpx; font-size: 30rpx;">
					<view class="u-f">
						<u-avatar :src="item.user_id[0].avatar_file.url" size="20"></u-avatar>
						<view class="" style="font-size: 20rpx; margin-left: 2vw;color: gray;">
							{{item.user_id[0].nickname}}
						</view>
					</view>
					<view class="u-f" style="font-size: 20rpx; color: gray;">
						<u-icon size="20" name="account-fill" ></u-icon>
						<view class="" style="margin-left: 2vw;">
							{{item.has_count}}/{{item.need_count}}
						</view>
					</view>
					
				</view>
				
			</view>
		</view>

	</view>
</template>

<script>
	const db =uniCloud.database()
	export default {
		onLoad() {
			console.log(uni.getStorageSync('uni_id_token'));
			uniCloud.callFunction({
				name:"swp",
				data:{}
			}).then(res=>{
				this.swp=res.result.data
				console.log(this.swp);
			})
			
			uniCloud.callFunction({
				name:'all'
			}).then(res=>{
				this.all=res.result.data
				console.log(this.all);
			})
			
			this.getAct()
			
		
			
		},
		data() {
			return {
				swp:[],
				all:[],
				act:[],
				
				
				
				
			}
		},
		methods: {
			getAct(){
				let act = db.collection("Activities").field(
					"actName,imgList,need_count,has_count,user_id,publish_date").getTemp();
				let userInfo = db.collection('uni-id-users').field("_id,nickname,avatar_file").getTemp()
				db.collection(act, userInfo).orderBy("publish_date",'desc').get().then(res => {
		this.act=res.result.data
		console.log(this.act);
				
				})
			},
			goAct(){
				uni.navigateTo({
					url:'/pagesA/actList/actList'
				})
			},
			goSearch(){
				uni.navigateTo({
					url:'/pagesA/search/search'
				})
			},
			goIcon(name){
				uni.navigateTo({
					url:`/pagesC/act/act?name=${name}`
				})
			},
			goAll(){
				uni.switchTab({
					url:'/pages/all/all'
				})
			},
			goDel(id){
				uni.navigateTo({
					url:`/pagesC/actDel/actDel?id=${id}`
				})
			},
			goAI(){
				uni.navigateTo({
					url:'AIchat/ai'
				})
			}
		}
	}
</script>

<style>
	.top{
		width: 100%;
		height: 40px;
		padding: 20rpx;
		z-index: 99;
		background-color: #fff;
		
		
	}
	.grid-text {
	       font-size: 14px;
	       color: #909399;
	       padding: 0rpx 0 30rpx 0rpx;
	       /* #ifndef APP-PLUS */
	       box-sizing: border-box;
	       /* #endif */
	   }
	   .actFlex{
		   display: flex;
		   flex-wrap: wrap;
		   flex-direction: row;
		   justify-content: space-between;
	   }

</style>
