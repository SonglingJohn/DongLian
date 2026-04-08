<template>
	<view>
		<view @click="back" class="u-text-center"
			style="width: 55rpx;height: 55rpx; border-radius: 50%; position: fixed;top: 70rpx; left: 20rpx;z-index: 999; background-color: rgb(255,255,255);">
			<u-icon name="arrow-left" size="20"></u-icon>
		</view>
		<u-swiper :list="obj.imgList" height="500" radius="0" @change="e => currentNum = e.current" :autoplay="false"
			indicatorStyle="right: 20px">
			<view slot="indicator" class="indicator-num">
				<text class="indicator-num__text">{{ currentNum  }}/{{length }}</text>
			</view>
		</u-swiper>


		<view class="message">
			<view class="title">
				{{obj.actName}}
			</view>
			<view class="info">
				{{obj.info}}
			</view>
			<view style="margin-top: 20rpx;">
				<u-line></u-line>
			</view>
			<view class="date u-f" style="">
				<uni-dateformat format="MM/dd" :threshold="[0,3600]" :date="obj.publish_date"></uni-dateformat>
				<view class="ip">
					发布于:{{obj.map}}
				</view>
			</view>
		</view>

		<view class="" style="margin-top: 30px;" v-if="obj.shop_id">
			<view class="" style="margin: 10px;font-weight: 600;">
				门店信息
			</view>
			<uni-group>
				<view class="u-f"   @click="godingwei(shop)">
					<u-image :src="shop.imgUrl" radius="10" width="20vw" height="20vw"></u-image>
					<view class="" style="margin-left: 15px;">
						<view class="" style="font-weight: 500;">
							{{shop.B_name}}
						</view>
						<view class="" style="margin-top: 10px;">
							<u-icon name="map-fill" color="#3c9cff" size="20" :label="shop.address"></u-icon>
							<u-icon name="phone-fill" color="#c4584b" size="20" :label="shop.phonenumber"></u-icon>
						</view>
					</view>
				</view>
			</uni-group>
		</view>

		<!-- 		<view class="" style="margin-top: 20rpx;">
	
			<uni-group>
				<view class="u-w " style="font-size: 32rpx;">
					<view class="">
						团队成员
					</view>
				</view>
				<u-line margin="20rpx 0rpx  "></u-line>
				<view class="u-r-w">

					<view class="u-f">
						<view class="" style="padding: 10rpx;" v-for="item in 4">
							<u-avatar class=""
								src="https://mp-39e2d3c0-e2f4-4ad7-a5e6-5daeb941a7a7.cdn.bspapp.com/avatar.png"
								sex-icon="man" bg-color="#fff"></u-avatar>
						</view>
					</view>
					<view class="u-text-center">
						<u-button size="mini" type="primary" text="加入队伍"></u-button>
					</view>
				</view>
			</uni-group>
			
		</view> -->

		<view class="" style="height: 12vh;">

		</view>

		<view class="u-r-w"
			style="position: fixed;bottom: 0rpx;left: 0rpx;right: 0rpx;height: 10vh; background-color: #fff; padding-left: 30rpx; padding-right: 30rpx;">
			<view class="u-f">
				<u-icon name="chat-fill" size="32" label-size="12rpx" label="留言" label-pos="bottom"></u-icon>
				<u-icon style="margin-left: 30rpx;" name="file-text-fill" size="32" label-size="12rpx" label="组队信息"
					label-pos="bottom" @click="teamInfo"></u-icon>
			</view>

			<view class="u-text-center" v-if="user_id==obj.user_id">
				<u-button type="primary" v-if="obj.state==1" shape="circle" disabled>{{obj.has_count}}/{{obj.need_count}} 已结束
				</u-button>
				<u-button type="primary" v-else shape="circle" @click="jieshu">{{obj.has_count}}/{{obj.need_count}} 结束拼场</u-button>
			</view>
			<view class="u-text-center" v-else>
				<u-button v-if="state==true" type="primary" shape="circle" disabled>{{obj.has_count}}/{{obj.need_count}}  等待拼场结果</u-button>
				<u-button v-else type="primary" shape="circle" @click="show=true">参与拼场</u-button>
			</view>


		</view>
		<u-modal :show="show" content="小主,你确定要参与此次拼场嘛？" @confirm="join" @cancel="show=false" cancel-text="算了"
			confirm-text="参与" showCancelButton :closeOnClickOverlay="true" @close="show=false"></u-modal>
	</view>
</template>

<script>
	const db = uniCloud.database()
	const utilsObj = uniCloud.importObject("utilsObj",{
		customUI:true
	})
	export default {
		onLoad(e) {
			
			let info = uni.getStorageSync('uni-id-pages-userInfo')
			this.user_id = info._id
			let id = e.id
			this.id = id
			uniCloud.callFunction({
				name: 'actDel',
				data: {
					id: id
				}
			}).then(res => {
				console.log(res);
				this.obj = res.result.data
				console.log(this.obj);
				let list = this.obj.teamList
				this.state = list.includes(this.user_id)
				this.length = this.obj.imgList.length
				
				db.collection('shop').where(`_id=="${this.obj.shop_id}"`).get().then(res => {
					console.log(res);
					this.shop = res.result.data[0]
				})
			})


		},
		data() {
			return {
				id: '',
				obj: {},
				show: false,
				recommend: [],
				currentNum: 1,
				length: null,
				shop: {},
				user_id: '',
				show: false,
				state: false,
				orderForm:{
					act_id:''
				}






			}
		},
		methods: {
			godingwei(shop){
				this.$globalData.tempData = shop;
				uni.navigateTo({
					url: `/pagesC/map/map`
				})
			},
			back() {
				uni.navigateBack({

				})
			},
			teamInfo() {
				if(this.state==false){
					this.$u.toast('加入拼场队伍后查看信息')
				}else{
				uni.navigateTo({
					url: `/pagesC/actDel/teamInfo?id=${this.id}`
				})	
				}
				
			},
			join() {
				let token =uni.getStorageSync("uni_id_token")
				if(token == null){
					setTimeout(()=>{
						uni.navigateTo({
							url:"/uni_modules/uni-id-pages/pages/login/login-withpwd"
						})
					})
				}
				if(this.obj.has_count<20){
					this.obj.teamList.push(this.user_id)
					console.log(this.obj);
					db.collection('act').doc(this.id).update({
						teamList: this.obj.teamList
					}).then(res => {
						console.log(res);
						this.show = false
						
					})
					db.collection('order').add({
						...this.orderForm
					}).then(res=>{
						console.log(res);
					})
					utilsObj.operation('act', "has_count", this.id, 1)
					uni.showToast({
						title:'正在锁定拼场名额'
					})
					setTimeout(()=>{
					uni.navigateTo({
						url:'/pagesB/oder/oder'
					})	
					},800)
					this.orderForm.act_id=this.id
				
					
				}else{
					this.$u.toast('人数已满')
				}
			
				
				
			},
			jieshu(){
				uni.showToast({
					title:'正在关闭拼场活动入口，请稍后。。。'
				})
			
				db.collection('act').doc(this.id).update({state:1}).then(res=>{
					
					db.collection('order').where({
						act_id:this.id
					}).update({
						state:1
					}).then(res=>{
						console.log(res);
					})
				})
				setTimeout(()=>{
					uni.navigateTo({
						url:'/pagesB/oder/oder'
					})
				},800)
				
			}

		}
	}
</script>


<style lang="scss">
	.indicator {
		@include flex(row);
		justify-content: center;

		&__dot {
			height: 6px;
			width: 6px;
			border-radius: 100px;
			background-color: rgba(255, 255, 255, 0.35);
			margin: 0 5px;
			transition: background-color 0.3s;

			&--active {
				background-color: #ffffff;
			}
		}
	}

	.indicator-num {
		padding: 2px 0;
		background-color: rgba(0, 0, 0, 0.35);
		border-radius: 100px;
		width: 35px;
		@include flex;
		justify-content: center;

		&__text {
			color: #FFFFFF;
			font-size: 12px;
		}
	}

	.message {
		padding: 20rpx;
		margin-top: 10rpx;

		.title {
			font-size: 32rpx;
		}

		.info {
			margin-top: 20rpx;
			font-size: 26rpx;
			color: gray;

		}

		.date {
			color: lightgray;
			font-size: 20rpx;
			margin-top: 20rpx;

			.ip {
				margin-left: 3vw;
			}

		}
	}
</style>