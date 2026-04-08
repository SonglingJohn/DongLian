<template>
	<view>
		<view class="" style="padding: 20rpx;">
			<u-textarea autoHeight v-model="form.title" placeholder="发布自己的所想吧 ✈" border="none"></u-textarea>
		</view>
			<view class="" style="padding: 20rpx; margin-top: 50rpx;">
			
			<uni-file-picker file-mediatype="image" mode="grid" limit="9" title="选择图片"  @success="success"></uni-file-picker>
		</view>
		<u-gap bg-color="#f5f5f5"></u-gap>
	<u-cell-group>
			<u-cell  title="开启定位" arrow-direction="down">
				<u-icon slot="icon" size="25"  name="map"></u-icon>
				<view class="" slot="right-icon">
					<u-switch  size="15" v-model="checked"></u-switch>
				</view>
					
			</u-cell>
		<u-cell icon="plus-circle-fill" title="添加话题" value="#寻找未来之星" :is-link="true"  size="large" ></u-cell>
	</u-cell-group>
<view class=" " style="position: fixed; bottom: 5%; right: 5%;left: 5%;">
	<u-button color="#6450e1"  shape="circle" @click="up" :disabled="!form.title">发布</u-button>
</view>




	</view>
</template>
<script>
	import {getIp} from '@/utils/tools.js'
import form from '../../uview-ui/libs/config/props/form'
	const db =uniCloud.database()
	export default {
		data() {
			return {
				form: {
					imgurls: [],
					title: '',
					
				},
				checked:true
			}
		},
		methods: {
					// 上传成功
					success(e){
						console.log('上传成功')
						this.form.imgurls=e.tempFilePaths
						console.log(this.form.imgurls);
					},
					fail(e){
						uni.showToast({
							title:'上传失败'
						})
					},
					up(){
						// this.$u.toast('发布成功，等待超级管理员admin审核')
						// setTimeout(()=>{
						// 	uni.navigateBack()
						// },500)
						if(this.checked==true){
							getIp().then(res=>{
								this.$set(this.form,'ip',res)
								this.fabu()
							})
							
						}else{
							this.fabu()
						}
					
					
					
		
					},
					fabu(){
						db.collection("Blog").add({
							...this.form
						}).then(res=>{
							if(res.result.code==0){
								uni.showToast({
									title:'发布成功',
									icon:"success"
								})
								setTimeout(()=>{
									uni.reLaunch({
										url:'/pages/fj/fj'
									})
								},800)
							}
							
						})
					}
				
		}
	}
</script>

<style>
	

</style>