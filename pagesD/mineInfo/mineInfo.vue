<template>
	<view>
		<view class="u-flex u-row-center u-m-t-60">
			<u-image src="/static/img/mine/dlam.jpg" height="180rpx" width="180rpx" border-radius="50%"></u-image>
		</view>
		
		<view class="u-p-l-30 u-p-r-30 u-m-t-80" style="background-color: #fff;">
			<view class="u-m-b-30">
				<u-line></u-line>
			</view>
			<!-- 账号 -->
			<view class="" @click="zhanghao1">
				<u-row>
					<u-col span="3">
						<text>账号</text>
					</u-col>
					<u-col span="1"></u-col>
					<u-col span="5">
						<text style="color: #7A7B78;" v-on:longtap="copyText(zhanghao)">{{zhanghao}}</text>
					</u-col>
					<u-col span="2"></u-col>
					<u-col span="1">
						<u-icon name="arrow-right" color=" #7A7B78" size="30"></u-icon>
					</u-col>
				</u-row>
				<view class="u-m-t-30 u-m-b-30">
					<u-line></u-line>
				</view>
			</view>
			<!-- 昵称 -->
			<view class="">
				<u-row>
					<u-col span="3">
						<text>昵称</text>
					</u-col>
					<u-col span="1"></u-col>
					<u-col span="5">
						<text style="color: #7A7B78;">张头头</text>
					</u-col>
					<u-col span="2"></u-col>
					<u-col span="1">
						<u-icon name="arrow-right" color=" #7A7B78" size="30"></u-icon>
					</u-col>
				</u-row>
				<view class="u-m-t-30 u-m-b-30">
					<u-line></u-line>
				</view>
			</view>
			<!-- 自我介绍 -->
			<view class="">
				<u-row>
					<u-col span="3">
						<text>自我介绍</text>
					</u-col>
					<u-col span="1"></u-col>
					<u-col span="5">
						<text style="color: #7A7B78;">遥遥领先！</text>
					</u-col>
					<u-col span="2"></u-col>
					<u-col span="1">
						<u-icon name="arrow-right" color=" #7A7B78" size="30"></u-icon>
					</u-col>
				</u-row>
				<view class="u-m-t-30 u-m-b-30">
					<u-line></u-line>
				</view>
			</view>
			<!-- 性别 -->
			<view class="">
				<u-row>
					<u-col span="3">
						<text>性别</text>
					</u-col>
					<u-col span="1"></u-col>
					<u-col span="5">
						<text style="color: #7A7B78;">保密</text>
					</u-col>
					<u-col span="2"></u-col>
					<u-col span="1">
						<u-icon name="arrow-right" color=" #7A7B78" size="30"></u-icon>
					</u-col>
				</u-row>
				<view class="u-m-t-30 u-m-b-30">
					<u-line></u-line>
				</view>
			</view>
			<!-- 个性签名 -->
			<view class="">
				<u-row>
					<u-col span="3">
						<text>个性签名</text>
					</u-col>
					<u-col span="1"></u-col>
					<u-col span="5">
						<text style="color: #7A7B78;"></text>
					</u-col>
					<u-col span="2"></u-col>
					<u-col span="1">
						<u-icon name="arrow-right" color=" #7A7B78" size="30"></u-icon>
					</u-col>
				</u-row>
				<view class="u-m-t-30 u-m-b-30">
					<u-line></u-line>
				</view>
			</view>
			<!-- 我的二维码 -->
			<view class="" @click="ewm">
				<u-row>
					<u-col span="3">
						<text>我的二维码</text>
					</u-col>
					<u-col span="1"></u-col>
					<u-col span="5">
						<text style="color: #7A7B78;"></text>
					</u-col>
					<u-col span="2"></u-col>
					<u-col span="1">
						<u-icon name="arrow-right" color=" #7A7B78" size="30"></u-icon>
					</u-col>
				</u-row>
				<view class="u-m-t-30">
					<u-line></u-line>
				</view>
			</view>
		</view>
		

	</view>
</template>

<script>
	export default {
		data() {
			return {
				show1:false,
				zhanghao:'njcit',
				
				
			}
		},
		methods: {
			copyText: function(content) {
				uni.setClipboardData({
					data: content,
					success: function() {
						uni.showToast({
							title: '复制成功'
						})
					}
				})
			},
			ewm(){
				uni.navigateTo({
					url:'wdewm/wdewm'
				})
			}
		}
	}
</script>

<style>
page{
	background-color: #fafafa;
}
</style>
