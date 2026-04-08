<template>
	<view>
		
		<view class="">
		    <u-cell-group>
		        <u-cell title="我的地址"></u-cell>
		        <u-cell title="我的档案"></u-cell>
		    </u-cell-group>
		</view>
		<view class="">
			<u-gap height="20" bg-color="#EEEEEB"></u-gap>
		</view>
		<view class="">
		    <u-cell-group>
		        <u-cell title="账号与安全"></u-cell>
		        <u-cell title="支付"></u-cell>
		    </u-cell-group>
		</view>
		<view class="">
			<u-gap height="20" bg-color="#EEEEEB"></u-gap>
		</view>
		<view class="">
		    <u-cell-group>
		        <u-cell title="消息通知"></u-cell>
		        <u-cell title="主题换肤"></u-cell>
		        <u-cell title="模式切换"></u-cell>
		        <u-cell title="通用"></u-cell>
		        <u-cell title="隐私"></u-cell>
		    </u-cell-group>
		</view>
		<view class="">
			<u-gap height="20" bg-color="#EEEEEB"></u-gap>
		</view>
		<view class="">
		    <u-cell-group>
		        <u-cell title="商家入驻"></u-cell>
		    </u-cell-group>
		</view>
		<view class="">
			<u-gap height="20" bg-color="#EEEEEB"></u-gap>
		</view>
		
		
		<view class="">
			<u-gap height="20" bg-color="#EEEEEB"></u-gap>
		</view>
		<view class="u-text-center " style="padding: 20rpx;" @click="exit()">
			<text>切换账号</text>
		</view>
		<view class="">
			<u-gap height="20" bg-color="#EEEEEB"></u-gap>
		</view>
		<view class="u-text-center " style="padding: 20rpx;" @click="exit()">
			<text>退出登录</text>
		</view>
		<u-gap height="20" bg-color="#EEEEEB"></u-gap>
		
		
	</view>
</template>

<script>
	export default {
		data() {
			return {
				
			}
		},
		methods: {
			exit(){
			this.$u.toast('正在退出')
				setTimeout(()=>{
					uni.reLaunch({
						url:'/uni_modules/uni-id-pages/pages/login/login-withpwd'
					})
				},1000)
			}
		}
	}
</script>

<style>

</style>
