<template>
	<view class="">

		<scroll-view scroll-x style="margin-bottom: 20rpx;">
			<view class="u-f">
				<view class="" v-for="(item,index) in cards" @click="cardEvent(index)">
					<view :class="'card'+index">
						<view class="card_mess">
							<view class="title">
								{{item.title}}
							</view>
							<view class="sub-tit">
								{{item.sub}}
							</view>
							<view class="image">
								<u-image width="50px" :src="item.img" height="50px"></u-image>
							</view>
						</view>
					</view>
				</view>
			</view>
		</scroll-view>
		<u-list @scrolltolower="scrolltolower">
			<u-list-item v-for="(item, index) in indexList" :key="index">
				<u-cell @click="goChat(item._id)" :title="item.nickname"  :label="item.last!=undefined ? item.last.body :' '" :border="false">
					<u-avatar v-if="item && item.avatar_file" slot="icon" shape="square" size="50"
						:src="item.avatar_file.url" customStyle="margin: -3px 5px -3px 0"></u-avatar>
					<text slot="value" style="color: #959ea7;" v-if="item.last !=undefined"><uni-dateformat
							:date="item.last.create_time" format="MM/dd hh:mm"></uni-dateformat></text>
					<!-- <text slot="value" style="color: #959ea7;" v-else>与他聊天</text> -->
					<u-tag   slot="value"size="mini"  text="去聊天" type="primary"></u-tag>
				</u-cell>
			</u-list-item>
		</u-list>
	</view>
</template>

<script>
	import avatar from '../../uview-ui/libs/config/props/avatar'
	const db = uniCloud.database()
	export default {
		data() {
			return {
				indexList: [],
				recordList: [],
				cards: [{
						title: 'AI智能匹配',
						sub: '在这里找打灵魂匹配的人',
						img: '/static/img/card_bg (1).png'
					},
					{
						title: '不无聊小酒馆',
						sub: '去听听大家都在聊什么',
						img: '/static/img/card_bg (2).png'
					},
					{
						title: '动联分享聚合大会',
						sub: '快乐的根源在于分享',
						img: '/static/img/card_bg (3).png'
					},
				]
			}
		},
		onLoad() {
			db.collection("uni-id-users").where(`_id!=$cloudEnv_uid && avatar_file!=null`).field("_id,username,nickname,avatar_file").get().then(res => {
					console.log(res);
				this.indexList = res.result.data
				console.log(this.indexList);
				this.indexList.forEach(item => {
					db.collection("lastRecord").where(
						`to_uid =="${item._id}" && from_uid == $cloudEnv_uid `).get().then(res => {
						this.$set(item, "last", res.result.data[0])

					})

				})





			})
		},

		methods: {
			scrolltolower() {
				this.loadmore()
			},

			goChat(id) {
				uni.navigateTo({
					url: `/pagesA/chating/chating?id=${id}`
				})
			},
			cardEvent(i) {
				if (i == 0) {
					uni.navigateTo({
						url: '/pagesD/pipei/pipei'
					})
				}
			}

		},
	}
</script>
<style lang="scss">
	.u-slot-value {
		background-color: red;
		padding: 10rpx;
		border-radius: 50%;
	}

	.card0 {
		background-image: linear-gradient(to bottom, #f7bd1b, rgba(247, 189, 27, 0.2));
		width: 38vw;
		height: 10vh;
		border-radius: 20rpx;
		padding: 20rpx;
		margin: 10rpx;
		display: flex;
		position: relative;
		justify-content: flex-start;
		align-items: flex-end;

		.card_mess {
			justify-content: end;

			.title {
				font-weight: 600;
				font-size: 32rpx;
			}

			.sub-tit {
				margin-top: 10rpx;
				font-size: 15rpx;
				color: rgb(166, 166, 166);
			}

			.image {
				position: absolute;
				top: 15px;
				right: 15px;
				opacity: 0.6;
			}
		}
	}

	.card1 {
		background-image: linear-gradient(to bottom, rgb(98, 205, 253), rgba(98, 205, 253, 0.3));
		width: 38vw;
		height: 10vh;
		border-radius: 20rpx;
		padding: 20rpx;
		margin: 10rpx;
		display: flex;
		position: relative;
		justify-content: flex-start;
		align-items: flex-end;

		.card_mess {
			justify-content: end;

			.title {
				font-weight: 600;
				font-size: 32rpx;
			}

			.sub-tit {
				margin-top: 10rpx;
				font-size: 15rpx;
				color: rgb(166, 166, 166);
			}

			.image {
				position: absolute;
				top: 15px;
				right: 15px;
				opacity: 0.6;
			}
		}
	}

	.card2 {
		background-image: linear-gradient(to bottom, rgb(76, 211, 127), rgba(76, 211, 127, 0.3));
		width: 38vw;
		height: 10vh;
		border-radius: 20rpx;
		padding: 20rpx;
		margin: 10rpx;
		display: flex;
		position: relative;
		justify-content: flex-start;
		align-items: flex-end;

		.card_mess {
			justify-content: end;

			.title {
				font-weight: 600;
				font-size: 32rpx;
			}

			.sub-tit {
				margin-top: 10rpx;
				font-size: 15rpx;
				color: rgb(166, 166, 166);
			}

			.image {
				position: absolute;
				top: 15px;
				right: 15px;
				opacity: 0.6;
			}
		}
	}
</style>