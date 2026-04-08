<template>
	<view>
		<u--form>
			<u-form-item label="详细目的地地址" label-width="130">
			  <view class="input-with-icon">
			    <u--input
			      v-model="form.address"
			      placeholder="输入详细目的地"
			      border="none"
			      class="flex-1"
			    ></u--input>
			    <uni-icons
			      type="location"
			      size="22"
			      color="#007aff"
			      @click="getCurrentAddress"
			    />
			  </view>
			</u-form-item>
			<view class="" style="padding: 20rpx;">
				<u-form-item label="标题" labelWidth="130" >
					<u--input v-model="form.actName" placeholder="请输入标题" border="none"></u--input>
				</u-form-item>
			
				<u-form-item label="活动目标人数" label-width="130" >
					<u-number-box :min="1" :max="20" v-model="form.need_count"></u-number-box>
				</u-form-item>
				<u-form-item label="选择活动分类" label-width="130"  @click="showAll=true">
					<u--input  v-model="form.category" disabled placeholder="" border="none"></u--input>
					<u-icon slot="right" name="arrow-right"></u-icon>
				</u-form-item>
			</view>
		</u--form>
		<view class="" style="padding: 20rpx;">
			<u-textarea height="200" placeholder="输入活动简介" v-model="form.info" count></u-textarea>
		</view>
		<view class="" style="padding: 20rpx; margin-top: 20rpx;">
			<uni-file-picker  file-mediatype="image" limit="5" mode="grid" title="选择图片"
				@success="success"></uni-file-picker>
		</view>
		<u-gap bg-color="#f5f5f5"></u-gap>
		<u-cell-group>
			<u-cell icon="heart-fill" :iconStyle="{'color':'red'}" title="附近推荐" :is-link="true" :value="shopName" @click="show=true"></u-cell>
			<u-cell @click="showModifyArea=true" icon="map-fill" title="所在的位置" :is-link="true"
				:value="form.map"></u-cell>
			<!-- <u-cell icon="plus-circle-fill" title="添加话题" value="心联app2.0,全新启动" :is-link="true"></u-cell> -->
		</u-cell-group>
		<view class=" " style="margin-top: 10rpx; padding: 80rpx;">
			<u-button color="#6450e1" shape="circle" @click="up" :disabled="!form.info">发布</u-button>
		</view>
		<view class="">
			<CwiycCitypicker :show="showModifyArea" @close="show=false"  :closeOnClickOverlay="true" @confirmArea="confirmArea" />

		</view>
		<u-picker @cancel="show=false" :show="show" title="推荐场地"   @close="show=false" :columns="columns" :closeOnClickOverlay="true" @confirm="qdAct">

		</u-picker>
		<u-picker @cancel="showAll=false" :show="showAll" title="活动分类"   @close="showAll=false" :columns="columns1" :closeOnClickOverlay="true" @confirm="qdkind" >
		
		</u-picker>








	</view>
</template>
<script>
	const db = uniCloud.database()
	import CwiycCitypicker from '@/components/CwiycCitypicker/CwiycCitypicker.vue';
	export default {
		onLoad(options) {
			if (options.form) {
				console.log(options);
				this.temp=JSON.parse(decodeURIComponent(options.form));
			    this.form.address=this.temp.address 
				this.form.latitude=this.temp.latitude 
				this.form.longitude=this.temp.longitude
			  }
			
			let info = uni.getStorageSync('uni-id-pages-userInfo')
			this.form.user_id = info._id
			this.form.teamList.push(info._id)
			console.log(this.form.user_id);
			db.collection('shop').get().then(res=>{
				this.shopList=res.result.data
				console.log(this.shopList);
				let arr=[]
				this.shopList.forEach(item=>
					arr.push(item.name)
				)
				
			this.columns.push(arr)
			
			})
			
			db.collection('act').get().then(res=>{
				let kind =res.result.data
				let arr=[]
				kind.forEach(item=>
					arr.push(item.name)
				)
				this.columns1.push(arr)
				
			})

		},
		data() {
			return {
				all: [],
				allNames: [],
				show: false,
				showModifyArea: false,
				temp:{},
				form: {
					user_id: "",
					category:"",
					shop_id: "fsd",
					actName: "感豆腐干豆腐干",
					need_count: 1,
					has_count: 1,
					info: "",
					imgList: [],
					teamList:[],
					latitude: 31.2304, // 默认上海
					longitude: 121.4737, 
					address: '',
					map:''
				},
				columns: [

				],
				columns1: [
				
				],
				shopList:[],
				shopName:"",
				orderForm:{
					act_id:''
				},
				showAll:false
				


			}
		},
		methods: {
			getCurrentAddress(){
				uni.navigateTo({
					url:'/pagesC/map/map'
				})
			},
			// 上传成功
			success(e) {
				console.log('上传成功')
				this.form.imgList = e.tempFilePaths
			},
			fail(e) {
				uni.showToast({
					title: '上传失败'
				})
			},
			up() {
				//审核
				
				
				// this.$u.toast('上传成功，等待审核中')
				// setTimeout(() => {
				// 	uni.navigateBack()
				// }, 800)
				
				console.log(this.form);
				
				db.collection('Activities').add({
					...this.form
				}).then(res=>{
					console.log(res);
					// this.orderForm.act_id=res.result.id
					// db.collection('order').add({
					// 	...this.orderForm
					// }).then(res=>{
					// 	console.log(res);
					// })
				})
					this.$u.toast('上传成功，等待审核中')
				setTimeout(() => {
					uni.navigateBack()
				}, 800)
				


			},
			confirmArea(e) {
				console.log(e);
				this.showModifyArea = false
				this.form.map = e[2]
			},
			qdAct(e) {
				this.show=false
				this.form.shop_id=this.shopList[e.indexs[0]]._id
				this.shopName=this.shopList[e.indexs[0]].name
				console.log(this.form.shop_id);
				
			},
			qdkind(e) {
				console.log(e);
				this.showAll=false
				this.form.category=e.value[0]
			
				
			},
			
		}
	}
</script>

<style>
.input-with-icon {
  display: flex;
  align-items: center;
}

</style>