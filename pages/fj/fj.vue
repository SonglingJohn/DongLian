<template>
	<view>
		<u-tabs :list="list1" :activeStyle="{color:'#2b85e4'}" @click="change"></u-tabs>
		<view class="" v-if="loadState">

			<view class="">

				<u-skeleton style="padding: 20rpx;" v-for="item in 3" rowsWidth="90%" rows="4" title avatar
					loading></u-skeleton>
			</view>

		</view>

		<!-- 头像、昵称。发布时间 -->
		<view v-else class="" style="padding: 20rpx; margin-top: 50rpx;" v-for="item in arr">
			<view class="u-f">
				<u-avatar :src="item.user_id[0].avatar_file.url"></u-avatar>
				<view class="" style="margin-left: 20rpx;">
					<view class="u-f">
						<view class="">
							{{item.user_id[0].nickname}}
						</view>
						<view class="u-f" style="margin-left: 50rpx;">
							<u-tag size="mini" text="关注"></u-tag>
						</view>
					</view>
					<view class="" style="font-size: 25rpx; margin-top: 10rpx; color: gray;">
						<uni-dateformat :date="item.publish_date" :threshold="[0,36000000]"
							format="yy-MM-dd"></uni-dateformat>
					</view>
				</view>
			</view>
			<!-- 发布动态的简介 -->
			<view class="u-line-2 " style="margin-bottom: 20rpxr; margin-top: 20rpx;">
				<u-parse :content="item.title"></u-parse>
			</view>
			<!-- 发布的图片 -->
			<view class="" style="margin-top: 20rpx;">
				<u-grid :col="3" :border="false">
					<u-grid-item v-for="(item1,index) in item.imgList" @click="viewImg(item.imgList,index)">
						<u-image :src="item1" width="30vw" height="15vh" radius="5"></u-image>
					</u-grid-item>
				</u-grid>
			</view>
			<view class="u-f" style="margin-top: 50rpx; ">
				<u-tag :text="item.ip" type="info" size="mini" icon="map" plain></u-tag>
				<u-tag text="#中国男篮无缘亚运会" type="error" size="mini" plain style="margin-left: 20rpx;"></u-tag>

			</view>

			<!-- 评论框 -->
			<!-- <view class="" style="margin-top: 50rpx;margin-bottom: 20rpx;">
				<u--input shape="circle" border="surround" placeholder="发送一条评论吧" ></u--input>
			</view> -->
			<view class="u-f u-r-w" style=" margin-top: 20rpx;margin-bottom: 20rpx; padding: 20rpx;">
				<u-icon name="chat-fill" color="#6450e1" size="25" :label="item.comment_count"></u-icon>

				<u-icon :name="item.likeState ?'thumb-up-fill':'thumb-up' " @click="dz(item,item._id)" color="#6450e1"
					size="25" :label="item.like_count"></u-icon>

				<u-icon name="share-square" size="25" color="#6450e1" :label="item.like_count"></u-icon>
			</view>
			
		</view>
		<view class="">
			<uni-load-more :status="showLoad"></uni-load-more>
		</view>
		<view class="" style="position: fixed;right: 20rpx; bottom: 150rpx;border-radius: 50%; ">
			<u-icon size="60" @click="add" color="#6450e1" name="plus-circle-fill"></u-icon>
		</view>





	</view>
</template>

<script>
	import {
		getIp
	} from '@/utils/tools.js'
	const db = uniCloud.database()
	const utilsObj = uniCloud.importObject("utilsObj",{
		customUI:true
	})
	export default {
		onLoad() {
			this.getDt()
			// this.upDate()

		},
		data() {
			return {
				showLoad:"more",
				loadState: true,
				list1: [{
						name: '最新',
						type: "publish_date"
					},
					{
						name: '最热',
						type: "like_count"
					}
				],
				arr: [],
				navAction: 0,
				likeTime:0,
				nomore:false,

			}
		},
		onReachBottom() {

			
			if(this.nomore===true){
				this.showLoad="nomore"
			}else{
				this.getDt()
				this.showLoad="loading"
			}
			
		},
		methods: {
			count(id) {
				return db.collection('dz').where(`article_id =="${id}" && user_id ==$cloudEnv_uid`).count()
			},

			dz(item, id) {
				let time =Date.now()
				if(time -this.likeTime <2000){
					uni.showToast({
						title:"操作太频繁了，请稍后。。。。",
						icon:'none'
					})
					return;
				}
				
				item.likeState ? item.like_count-- : item.like_count++
				item.likeState=!item.likeState
				this.likeTime =time
				this.count(id).then(res => {
					let total = res.result.total
					if (total > 0) {
						db.collection('dz').where(`article_id =="${id}" && user_id ==$cloudEnv_uid`).remove()
						utilsObj.operation('dongtai', "like_count", id, -1)
						
					} else {
						db.collection('dz').add({
							article_id: id
						})
						utilsObj.operation('dongtai', "like_count", id, 1)
						
					}
				})
				
				

			},

			add() {
				uni.navigateTo({
					url: '/pagesB/add/add'
				})
			},
			getDt() {
				let blog = db.collection("Blog").field(
					"title,publish_date,user_id,ip,comment_count,like_count,imgurls").getTemp();
				let userInfo = db.collection('uni-id-users').field("_id,username,nickname,avatar_file").getTemp()
				db.collection(blog, userInfo).orderBy(this.list1[this.navAction].type, "desc").skip(this.arr.length).limit(5).get().then(res => {
					let oldArr =this.arr
					if(res.result.data.length==0){
						this.nomore=true
						return
					}
					this.arr = [...this.arr,...res.result.data]
					console.log(this.arr);
					this.loadState = false
					this.arr.forEach(item => {
						this.count(item._id).then(async res=>{
							let total =res.result.total
							if (total > 0) {
							this.$set(item, 'likeState', true)
						} else {
							this.$set(item, 'likeState', false)
						}	
						})
					
					})
					console.log(this.arr);

				})
			},
			viewImg(item, index) {
				uni.previewImage({
					urls: item,
					current: index
				})
			},
			change(e) {
				this.navAction = e.index
				this.arr=[]
				this.getDt()
				console.log(this.list1[this.navAction].type);
				
			}

		}
	}
</script>

<style>

</style>