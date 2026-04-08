<template>
	<view>
		<view class="header" style="">
			<view class="">
				店铺信息填写
			</view>
			<view class="tips" style="margin-left: 20px; color: #c42b1c;">
				请仔细填写
			</view>
		</view>
		<uni-group>
			<u-form>
				<u-form-item required label="店铺名称" label-width="160rpx">
					<u-input v-model="form.name" border="none" placeholder="请输入店铺名称" selection-start="0"></u-input>
				</u-form-item>
				<u-form-item required label="店铺类型" @click=" show =true" label-width="160rpx">
					<u-input v-model="type" border="none" placeholder="请输入店铺类型" selection-start="0"></u-input>
					<u-icon slot="right" name="arrow-right"></u-icon>
				</u-form-item>
			</u-form>


		</uni-group>
		<uni-group>
			<u-form>
				<u-form-item required label="联系人" label-width="160rpx">
					<u-input border="none" v-model="form.person" placeholder="请输入联系人" selection-start="0"></u-input>
				</u-form-item>
				<u-form-item required label="手机号码" label-width="160rpx">
					<u-input border="none" v-model="form.phoneNumber" placeholder="请输入手机号码"
						selection-start="0"></u-input>
				</u-form-item>
				<u-form-item required label="店铺地址" label-width="160rpx">
					<u-input border="none" v-model="form.address" placeholder="请输入店铺地址" selection-start="0"></u-input>
				</u-form-item>

			</u-form>
		</uni-group>
		<uni-group>
			<view class="" style="color: lightgray;">
				店铺logo
			</view>
			<uni-file-picker file-mediatype="image" mode="grid" limit='1' @success="success"
				style="margin-top: 20px;"></uni-file-picker>
		</uni-group>
		<u-action-sheet :show="show" :actions="actions" title="选择店铺类型" description="请谨慎选择,避免后续推流限制" @click="show =false"
			@select="sexSelect" @close="show =false" closeOnClickOverlay></u-action-sheet>


		<view class="u-f">
			<u-button type="primary" shape="circle"
				:disabled="form.name=='' || form.person==''  || form.phoneNumber=='' || form.address==''"
				style="margin: 30rpx;" @click="tz">下一步</u-button>
		</view>
	</view>
</template>

<script>
import form from '../../uview-ui/libs/config/props/form'
	const db = uniCloud.database()
	export default {
		onLoad() {
			
		},
		data() {
			return {
				form: {
					name: "",
					person: "",
					phoneNumber: "",
					address: "",
					imgUrl: ""

				},
				show: false,
				actions: [{
						name: '运动',
					},
					{
						name: '休闲',
					},
					{
						name: '饮食',
					},
					{
						name: '娱乐',
					},
				],
				type:""

			}
		},
		methods: {
			tz() {
				db.collection('shop').add({
					...this.form
				}).then(res=>{
					console.log(res);
				})
			


				uni.navigateTo({
					url: '/pagesA/finish'
				})
			},
			success(e) {
				console.log('上传成功')
				this.form.imgUrl = e.tempFilePaths[0]
				console.log(this.form.imgUrl);
			},
			sexSelect(e){
				this.type=e.name
				this.show=false
			}
			

		}
	}
</script>

<style lang="scss">
	page {
		background-color: #f3f4f5;

		.header {
			background-color: #fff;
			width: 100vw;
			height: 6vh;
			border-top: #f5f5f5 1rpx solid;
			display: flex;
			justify-content: start;
			align-items: center;
			padding: 10rpx;
		}
	}
</style>