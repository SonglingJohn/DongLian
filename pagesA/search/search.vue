<template>
	<view>
		<view style="padding: 10rpx;">
			<u-search bg-color="white" @custom="goSearch" v-model="search" @search="goSearch" placeholder="搜你想搜" indicator
				:show-action="false"></u-search>
		</view>

		<view class="m-t" style="font-size: 25rpx;color: gray;">
			搜索记录
		</view>
		<view class="m-t" style="display: flex; flex-flow:row wrap; width: 100%;">
				<u-tag type="info" style="margin:10rpx;" plain text="羽毛球" size="mini" shape="circle"></u-tag>
				<u-tag type="info" plain style="margin:10rpx;" text="南京篮球" size="mini" shape="circle"></u-tag>
				<u-tag type="info" plain style="margin:10rpx;" text="一起去西藏" size="mini" shape="circle"></u-tag>
				<u-tag type="info" plain style="margin:10rpx;" text="散步" size="mini" shape="circle"></u-tag>
				<u-tag type="info" plain style="margin:10rpx;" text="有没有兄弟一起去稻城亚丁" size="mini" shape="circle"></u-tag>
				<u-tag type="info" plain style="margin:10rpx;" text="那些年的兄弟" size="mini" shape="circle"></u-tag>
				<u-tag type="info" plain style="margin:10rpx;" text="户外运动" size="mini" shape="circle"></u-tag>
				<u-tag type="info" plain style="margin:10rpx;" text="心联官方通知 " size="mini" shape="circle"></u-tag>
		</view>
		<u-line margin="20rpx 20rpx 0rpx 0rpx"></u-line>
		<view class="m-t u-w" style="font-size: 34rpx;color:#fc5f5c;">
			热门话题
		</view>
		
			<uni-group class="" style="border-radius: 20rpx;">
				<view class="" v-for="(item,index) in hot" style="margin-bottom: 20rpx;">
					<view class="u-r-w">
						<view class="u-f">
							<view class="">
								<u-tag shape="circle" type="error" :text="index"></u-tag>
							</view>
							<view class="" style="margin-left: 30rpx;">
								{{item.name}}
							</view>
						</view>
						<view class="">
							{{item. eye}}
						</view>
					</view>
					<u-line margin="30rpx 20rpx 0rpx 0 rpx"></u-line>
				</view>
			</uni-group>
		
		<u-line margin="30rpx 20rpx 0rpx 0rpx"></u-line>
		<view class="m-t u-w u-r-w" style="font-size: 34rpx;color:#fc5f5c; width: 95%;">
			<view class="">
				猜你想搜
			</view>
			<u-icon name="reload" size="28" color="#fc5f5c"></u-icon>
		</view>
		
			<uni-group class="" style="margin-top: 20rpx;border-radius: 20rpx;">
				<view class="u-f " style="flex-flow: row wrap; ">
					<view class="u-tips-color" v-for="(item,index) in want" style="margin-bottom: 20rpx;width: 50%;">
						<view class="" style="">
							{{item.name}}
						</view>
					</view>
				</view>
			</uni-group>
		
	</view>
</template>

<script>
	export default {
		data() {
			return {
				search: '',
				hot: [{
						name: '上海羽联开放报名',
						eye: '678W'
					},
					{
						name: '武功山又火了',
						eye: '611W'
					},
					{
						name: '一起去东北看雪',
						eye: '598W'
					},
					{
						name: '篮球春晚？雏鹰计划开练！',
						eye: '568W'
					},
					{
						name: '心联与开通南京各场馆合作',
						eye: '551W'
					},
				],
				want: [{
						name: "羽毛球"
					},
					{
						name: "找个一起看电影的人"
					},
					{
						name: "于文亮精神？"
					},
					{
						name: "篮球春晚？直接开练"
					},
					{
						name: "去看一场演唱会吧"
					},
					{
						name: "老君山"
					},



				]


			}
		},
		methods: {
			goSearch() {
				uni.navigateTo({
					url: `/pagesC/act/act?name=${this.search}`
				})
			},
		}
	}
</script>

<style>
	page {
		padding: 20rpx;
		background-color: #f3f4f6
	}

	,
	.m-t {
		margin-top: 20rpx;
	}
</style>