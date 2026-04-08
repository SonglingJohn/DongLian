<template>
	<view>
		<view class="" style="padding: 20rpx;">
			<u-search :show-action="false" v-model="search" @custom="goSearch" @search="goSearch"></u-search>
		</view>
		<u-line></u-line>
		<view class=" u-r-w" style="margin-left: 20rpx;margin-right: 20rpx;">
			<u-icon name="arrow-down" :label="allLabel" @click="showAll=true" label-pos="left"></u-icon>
			<u-icon name="arrow-down" :label="distanceLabel" @click="showDistance=true" label-pos="left"></u-icon>
			<u-icon name="arrow-down" :label="priceLabel" label-pos="left" @click="showPrice=true"></u-icon>
			<view class="" style="color: lightgray;">
				|
			</view>
			<view class="">
				<u-icon name="grid-fill" size="25" label="筛选" @click="show=true"></u-icon>
			</view>
		</view>
		<!-- 活动列表 -->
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
			<view class="" v-if="empty">
				<u-empty
				        mode="list"
				        icon="http://cdn.uviewui.com/uview/empty/list.png"
								text="暂无相关活动"
				>
				</u-empty>
				<view class="u-f" style="margin-top: 80rpx;">
					<u-button  @click="gofabu" style="margin-left: 80rpx;margin-right: 80rpx;" type="primary" text="去发布" shape="circle" ></u-button>
					
				</view>
			</view>
			<u-picker :show="showAll" @close="showAll=false" :closeOnClickOverlay="true" @confirm="qdAll" :columns="All"></u-picker>
			<u-picker :show="showPrice" @close="showPrice=false" :closeOnClickOverlay="true" @confirm="qdPrice" :columns="Price"></u-picker>
			<u-picker :show="showDistance" :closeOnClickOverlay="true" @confirm="qdDistance" :columns="Distance"  @close="showDistance=false"></u-picker>
<u-popup :show="show" mode="bottom" duration="300" :overlay="false" :closeOnClickOverlay="true" :closeable="true" round="20">
	<view class="" style="height: 40vh;padding: 20rpx;background-color:#f3f4f6 ;">
		<view class="u-w" style="margin-top: 30rpx; font-size: 20rpx;">
			快速筛选
		</view>
		<view class=" ">
			<u-grid :col="3" :border="false">
			<u-grid-item v-for="(item,index) in sx" style="margin-top: 20rpx;">
				<u-tag type="info"  plain :text="sx[index]" size="mini" ></u-tag>
			</u-grid-item>
			</u-grid>
		</view>
	</view>
</u-popup>
	<view class="" style="position: fixed;right: 20rpx; bottom: 150rpx;">
		<u-icon name="plus-circle-fill" color="#2b85e4" size="70" @click="gofabu"></u-icon>
	</view>	
		
		
	</view>
</template>

<script>
	const db =uniCloud.database()
	export default {
		onLoad(e) {
			let name=e.name
			this.kind=name
			console.log(this.kind);
			uni.setNavigationBarTitle({
				title:`${name}拼场`
			})
		let act = db.collection("Activities").where({
						category:this.kind
					}).field(
					"actName,category,imgList,need_count,has_count,user_id,publish_date").getTemp();
				let userInfo = db.collection('uni-id-users').field("_id,nickname,avatar_file").getTemp()
				db.collection(act, userInfo).orderBy("publish_date",'desc').get().then(res => {
		this.act=res.result.data
		this.oldAct=this.act
		console.log(this.act);
				
				})
		},
		data() {
			return {
				search:'',
				empty:false,
				show:false,
					act:[],
					oldAct:[],
					kind:'',
					showDistance:false,
					showAll:false,
					showPrice:false,
					Distance:[[
						'<1km',
						'<5km',
						'<10km',
						'>20km',
					]],
					All:[[
						'综合',
						'最近活跃',
						'智能推荐',
					]],
					Price:[[
						"无消费",
						"场馆收费",
					]],
					distanceLabel:'距离',
					allLabel:'综合',
					priceLabel:'价格',
					sx:['个人组织','场馆发起','年轻化','推荐人群','最新发布','我发布的']
			}
		},
		methods: {
			qdAll(e){
				console.log(e);
				this.showAll=false
				this.allLabel=e.value[0]
			},
			qdPrice(e){
				console.log(e);
				this.showPrice=false
				this.priceLabel=e.value[0]
			},
			qdDistance(e){
				console.log(e);
				this.showDistance=false
				this.distanceLabel=e.value[0]
			},
		gofabu(){
				uni.navigateTo({
					url:'/pagesC/addAct/addAct'
				})
			}	,
			goSearch() {
				let arr =this.oldAct
				console.log(arr);
				this.act = arr.filter(item => item.actName.includes(this.search));

			},
			goDel(id){
				uni.navigateTo({
					url:`/pagesC/actDel/actDel?id=${id}`
				})
			}
			
		}
	}
</script>

<style>
  .actFlex{
		   display: flex;
		   flex-wrap: wrap;
		   flex-direction: row;
		   justify-content: space-between;
	   }
</style>
