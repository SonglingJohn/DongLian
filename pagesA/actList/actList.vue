<template>
	<view  style="width: 100vw; height: 100vh; overflow-y: auto;">
		<view class="" style="padding: 20rpx;"> 
			<u-search   :show-action="false" v-model="search" @custom="goSearch" @search="goSearch"></u-search>
		</view>
<!-- 		<view class="u-p-10 u-p-l-20 u-p-r-20 u-m-t-30" style="background-color: #f3f4f6; margin: 20rpx; border-radius: 20rpx; box-shadow: lightgray 2rpx 5rpx;">
			<scroll-view scroll-x  >
				<view class="u-f">
					<view style="padding: 20rpx;" v-for="item in all" @click="goIcon(item.name)">
						<u-icon :name="item.img" size="50" :label="item.name"  label-pos="bottom" margin-top="10"></u-icon>
					</view>
				</view>
			</scroll-view>
		</view> -->
		<view style="display: flex; justify-content: space-around">
			<view class="" v-for="(item,index) in gn" @click="gogn(index)" style="position: relative;" >
				<u-image :src="item.img" width="240rpx"  height="240rpx"></u-image>
				<view class="" style="position: absolute; top: 50rpx; right: 10%;left: 10%;">
					<view class=""style="color:#FFFFFF; font-weight: bold; font-size: 32rpx;">
						<view class="u-text-center">
							{{item.name}}
						</view>
						<view class="u-text-center" style="margin-top: 30rpx;">
							<u-image :src="item.iimg" width="80rpx"  height="80rpx"></u-image>
						</view>
						
					</view>
				</view>
			</view>
		</view>
	
		<view class="" style="height: 10rpx;">
			
		</view>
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
			<view class="" style="position: fixed;right: 20rpx; bottom: 150rpx;">
				<u-icon name="plus-circle-fill" color="#2b85e4" size="70" @click="gofabu"></u-icon>
			</view>
	</view>
</template>

<script>
	const db =uniCloud.database()
	export default {
		onLoad() {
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
				search:'',
				gn:[
					{img:'https://mp-7bd23d8e-000f-40fb-b26d-3db461453416.cdn.bspapp.com/pic/gn/gnn (1).png',iimg:'https://mp-7bd23d8e-000f-40fb-b26d-3db461453416.cdn.bspapp.com/pic/gn/gn (3).png' ,name:'遇见'},
					{img:'https://mp-7bd23d8e-000f-40fb-b26d-3db461453416.cdn.bspapp.com/pic/gn/gnn (2).png',iimg:'https://mp-7bd23d8e-000f-40fb-b26d-3db461453416.cdn.bspapp.com/pic/gn/gn (2).png' ,name:'群聊'},
					{img:'https://mp-7bd23d8e-000f-40fb-b26d-3db461453416.cdn.bspapp.com/pic/gn/gnn (3).png',iimg:'https://mp-7bd23d8e-000f-40fb-b26d-3db461453416.cdn.bspapp.com/pic/gn/gn (1).png' ,name:'一起玩'},
				],
				all:[],
				act:[]
			}
		},
		methods: {
  gofabu(){
		uni.navigateTo({
			url:'/pagesC/addAct/addAct'
		})
	}	,
	goSearch(){
	this.goIcon(this.search)
	},
	goIcon(name){
		uni.navigateTo({
			url:`/pagesC/act/act?name=${name}`
		})
	},
	goDel(id){
		uni.navigateTo({
			url:`/pagesC/actDel/actDel?id=${id}`
		})
	},
	gogn(index){
		if(index==0){
			uni.navigateTo({
				url:'/pagesD/pipei/pipei'
			})
		}
		else if(index==1){
			uni.reLaunch({
				url:'/pages/xx/xx'
			})
			
		}else if(index==2){
			this.gofabu()
			
		}
	},
	getAct(){
			let act = db.collection("Activities").field(
				"actName,imgList,need_count,has_count,user_id,publish_date").getTemp();
			let userInfo = db.collection('uni-id-users').field("_id,nickname,avatar_file").getTemp()
			db.collection(act, userInfo).orderBy("publish_date",'desc').get().then(res => {
	this.act=res.result.data
	console.log(this.act);
			
			})
		},
		}
	}
</script>

<style>
	/* .p{
	 height: 100%;
	 width: 100%;
	 background-color: #FFFFFF;
		background-image: linear-gradient(to bottom ,rgba(28, 187, 180,0.3), rgba(3, 124, 213,0.7));
		background-size: cover;
	} */
	
	.actFlex{
			   display: flex;
			   flex-wrap: wrap;
			   flex-direction: row;
			   justify-content: space-between;
	}

</style>

