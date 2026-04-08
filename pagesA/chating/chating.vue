<template>
	<view>
		<view>

			<view class="chat-content" style="margin-top: 20rpx;">
				<view v-for="item in recordList">
					<view class="" v-if="item.from== 'me'" style="display: flex; justify-content: flex-end;">
						<view v-on:longtap="copyText(item.body)" style="max-width: 500rpx; margin-right: 15rpx;"
							:class="['message', item.from === 'me' ? 'self' : 'other']">
							<text selectable="true">{{item.body}}</text>
						</view>
						<image :src="avatar" class="avatar"></image>
					</view>
					<!-- 推荐名片 -->
					<view class="" v-else>
						<view class="" style="display: flex; justify-content: flex-start;">
							<image :src='other_avatar' class="avatar"></image>

							<view class="" v-on:longtap="copyText(item.body)" style="max-width: 500rpx;"
								:class="['message', item.from === 'me' ? 'self' : 'other']">
								<text selectable="true">{{item.body}}</text>
							</view>
						</view>
					</view>
				</view>

			</view>
		</view>
		<view class="" style="height: 150rpx;">

		</view>
		<!-- 底部输入框 -->
		<view class="  "
			style="position: fixed;bottom: 0rpx;right: 0;left: 0; padding: 10rpx;  background-color: #fff;">
			<view class="u-f">
				<u--input v-model="TEXT" @confirm="sendToSpark()" style="border-radius: 30rpx;"></u--input>
				<view class="u-text-center" style="padding: 10rpx;">
					<button type="primary" size="mini" @click="sendToSpark()" :disabled="disabled">{{send}}</button>
					<!-- <u-button type="primary" shape="circle" size="mini" @click="sendToSpark()"
						></u-button> -->
				</view>
			</view>


		</view>
	</view>
</template>

<script>
	const db = uniCloud.database()
	export default {
		onLoad(e) {

			let myid = uni.getStorageSync("uni-id-pages-userInfo")._id
			

			this.other_id = e.id
			const id =e.id
			
			//获取别人的头像
			uniCloud.callFunction({
				name: "userInfo",
				data: {
					_id: id
				}
			}).then(res => {
				
				console.log(res);
				
				uni.setNavigationBarTitle({
					title:res.result.data.nickname
				})
				this.other_avatar = res.result.data.avatar_file.url
			})
			//获取我的头像
			
			uniCloud.callFunction({
				name: "userInfo",
				data: {
					_id: myid
				}
			}).then(res => {
				console.log(res);
				if (!res.result.data.avatar_file) {
					this.avatar = '/static/tabbar/fw (3).png'
				} else {
					this.avatar = res.result.data.avatar_file.url
				}

			})


			//拉出聊天记录
			setInterval(this.getRecord(), 60 * 1000)


		},
		onUnload() {
			db.collection("lastRecord").where(`to_uid =="${this.other_id}" && from_uid ==$cloudEnv_uid`).get().then(
				res => {

					let arr = []
					arr = res.result.data
					console.log(arr.length);
					if (arr.length > 0) {
						db.collection("lastRecord").where(`to_uid =="${this.other_id}" && from_uid ==$cloudEnv_uid`)
							.remove()
						let obj = {}
						obj.body = this.recordList.slice(-1)[0].body
						obj.to_uid = this.other_id
						obj.create_time = this.recordList.slice(-1)[0].create_time
						db.collection('lastRecord').add({
							...obj
						})
					} else {
						let obj = {}
						obj.body = this.recordList.slice(-1)[0].body
						obj.to_uid = this.other_id
						obj.create_time = this.recordList.slice(-1)[0].create_time
						db.collection('lastRecord').add({
							...obj
						})

					}
				})


		},
		data() {
			return {
				recordList: [],
				other_id: null,
				other_avatar: '',
				avatar: '',
				send: '发送',
				disabled: false,
				background: {
					backgroundImage: 'linear-gradient(45deg, rgb(28, 187, 180), rgb(3, 124, 213))'
				},
				messages: [{
					from: 'other',
					content: '有什么需要帮助的吗',
					sep: false
				}],
				inputContent: '',
				answer: '',
				TEXT: '',

			}
		},
		methods: {
			getRecord() {
				this.recordList = []
				db.collection('uni-im-msg').where(`to_uid =="${this.other_id}" && from_uid ==$cloudEnv_uid`).get().then(
					res => {
						let arr = res.result.data
						arr.forEach(item => {
							this.$set(item, "from", "me")
						})
						this.recordList.push(...arr)
						db.collection('uni-im-msg').where(`to_uid ==$cloudEnv_uid && from_uid =="${this.other_id}"`)
							.get().then(res => {
								let arr = res.result.data
								arr.forEach(item => {
									this.$set(item, "from", "other")
								})
								this.recordList.push(...arr)
								this.recordList = JSON.parse(JSON.stringify(this.recordList))
								this.recordList.sort((a, b) => a.create_time - b.create_time);
								console.log(this.recordList);





							})
					})



			},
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

			sendToSpark() {
				let message = {}
				message.to_uid = this.other_id
				message.body = this.TEXT

				db.collection('uni-im-msg').add({
					...message
				}).then(res => {

				})
				let time = new Date().getTime()

				this.recordList.push({
					from: 'me',
					body: this.TEXT,
					sep: false,
					create_time: time
				})
				this.TEXT = ""
			}


		}
	}
</script>

<style>
	.chat {
		height: 100%;
		display: flex;
		flex-direction: column;
	}

	.chat-header {
		height: 100rpx;
		display: flex;
		align-items: center;
	}

	.avatar {
		width: 80rpx;
		height: 80rpx;
		border-radius: 50%;
		margin-right: 20rpx;
	}

	.name {
		font-size: 36rpx;
	}

	.chat-content {
		flex: 1;
		overflow-y: scroll;
	}

	.message {
		padding: 20rpx;
		margin: 10rpx 0;
		border-radius: 10rpx;
	}

	.self {
		background-color: #ececec;
		align-self: flex-end;
	}

	.other {
		background-color: #dddddd;
	}

	.chat-input {
		height: 100rpx;
		display: flex;
		align-items: center;
	}
</style>