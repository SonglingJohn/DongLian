<template>
	<view>
		
		<view class="" style="margin-top: 20vh;">
			
		</view>
		<view class="u-text-center">
			<u-icon name="checkmark-circle-fill" color="#2b85e4" size="80"></u-icon>
			
		</view>
		<view class="u-text-center" style="margin-top: 10px;">
			提交成功
		</view>
		<view class="" style="margin: 40px;">
			<u-button type="primary" shape="circle" plain @click="back">返回</u-button>
		</view>
		<view class="" style="position: fixed; bottom: 20px;width: 100%; font-size: 25rpx;color: gray;">
	<view class="u-text-center" style="">
		工作人员将在三日之内完成审核	
	</view>	
		</view>
		
	</view>
</template>

<script>
	export default {
		data() {
			return {
				
			}
		},
		methods: {
			back(){
				uni.navigateBack()
			}
			
		}
	}
</script>

<style>

</style>
