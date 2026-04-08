<template>
	<view>
		<view>
			<view class="chat-content" style="margin-top: 20rpx;">
				<view v-for="item in messages">
					<view class="" v-if="item.from== 'me'" style="display: flex; justify-content: flex-end;">
						<view v-on:longtap="copyText(item.content)" style="max-width: 500rpx; margin-right: 15rpx;"
							:class="['message', item.from === 'me' ? 'self' : 'other']">
							<text selectable="true">{{item.content}}</text>
						</view>
						<image :src="avatar" class="avatar"></image>
					</view>
					<!-- 推荐名片 -->
					<view class="" v-else>
						<view class="" style="display: flex; justify-content: flex-start;">
							<image src='/static/tabbar/ai (2).png' class="avatar"></image>

							<view class="" v-on:longtap="copyText(item.content)" style="max-width: 500rpx;"
								:class="['message', item.from === 'me' ? 'self' : 'other']">
								<text selectable="true">{{item.content}}</text>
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

					<button type="primary" :disabled="disabled" size="mini" @click="sendToSpark()">{{send}}</button>
				</view>
			</view>


		</view>
	</view>
</template>

<script>
	import * as base64 from "base-64"
	import CryptoJS from '../../common/crypto-js/crypto-js.js'
	import parser from '../../common/fast-xml-parser/src/parser'
	import * as utf8 from "utf8"
	export default {
		onLoad() {
			let info = uni.getStorageSync('uni-id-pages-userInfo')
			let id =info._id
			
			
			uniCloud.callFunction({
				name: "userInfo",
				data: {
					_id: id
				}
			}).then(res => {
				console.log(res);
				this.avatar = res.result.data[0].avatar_file.url
				console.log(this.avatar);

			})
		},
		data() {
			return {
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
				APPID: 'b3b86ff8',
				APISecret: 'MzA4NmZjODBlOWZhMWZlMTVjYjE5Mzdm',
				APIKey: 'ba04227ee83d7cdc8c9be503072c10b5',
				sparkResult: '',
				historyTextList: [],
				tempRes: '' // 临时答复保存
			}
		},
		methods: {
			del(item) {
				uni.navigateTo({
					url: `/pages/Mypage/persondel/persondel?item=` + JSON.stringify(item)
				})
			},
			// tuijian(text) {
			// 	this.send = '正在生成中'
			// 	this.disabled = true
			// 	if (text != '帮我推荐一个伙伴') {
			// 		this.TEXT = text
			// 		this.sendToSpark()
			// 	} else {
			// 		this.messages.push({
			// 			from: 'me',
			// 			content: text
			// 		})

			// 		this.$u.toast('正在为推荐。。。')
			// 		setTimeout(() => {
			// 			this.send = '发送'
			// 			this.disabled = false
			// 			this.messages.push({
			// 				from: 'other',
			// 				sep: true,
			// 				nickName: '剑吼西风',
			// 			})
			// 		}, 1000)
			// 	}
			// },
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
			async sendToSpark() {
				if (this.TEXT == '') {
					uni.showToast({
						title: '请输入你的问题',
						icon: 'none'

					})
				} else {
					this.disabled = true
					uni.showToast({
						title: '如果生成的文字过多，生成时间相应较长',
						icon: 'loading'
					})
					let myUrl = await this.getWebSocketUrl();
					this.tempRes = "";
					// this.sparkResult = "";
					let realThis = this;
					this.socketTask = uni.connectSocket({
						url: myUrl,
						method: 'GET',
						success: res => {
							console.log(res, "ws成功连接...", myUrl)
							realThis.wsLiveFlag = true;
						}
					})
					realThis.socketTask.onError((res) => {
						console.log("连接发生错误，请检查appid是否填写", res)
					})
					realThis.socketTask.onOpen((res) => {
						this.historyTextList.push({
							"role": "user",
							"content": this.TEXT
						})
						let params = {
							"header": {
								"app_id": this.APPID,
								"uid": "aef9f963-7"
							},
							"parameter": {
								"chat": {
									"domain": "generalv2",
									"temperature": 0.5,
									"max_tokens": 1024
								}
							},
							"payload": {
								"message": {
									"text": this.historyTextList
								}
							}
						};
						console.log("请求的params：" + JSON.stringify(params))
						this.send = "正在生成中"
						this.messages.push({
							from: 'me',
							content: this.TEXT
						})
						this.TEXT = ""
						console.log("发送第一帧...", params)
						this.messages.push({
							from: 'other',
							content: '',
							sep: false
						})
						realThis.socketTask.send({ // 发送消息，，都用uni的官方版本
							data: JSON.stringify(params),
							success() {
								console.log('第一帧发送成功')
							}
						});
					});

					realThis.socketTask.onMessage((res) => {
						console.log('收到API返回的内容：', res.data);

						let index = this.messages.length - 1
						let obj = JSON.parse(res.data)
						let dataArray = obj.payload.choices.text;

						for (let i = 0; i < dataArray.length; i++) {
							this.messages[index].content = this.messages[index].content + dataArray[i].content
							realThis.tempRes = realThis.tempRes + dataArray[i].content
						}

						let temp = JSON.parse(res.data)
						if (temp.header.code !== 0) {
							console.log(`${temp.header.code}:${temp.message}`);
							realThis.socketTask.close({
								success(res) {

									console.log('关闭成功', res)
									realThis.wsLiveFlag = false;

								},
								fail(err) {
									console.log('关闭失败', err)
								}
							})
						}
						if (temp.header.code === 0) {
							if (res.data && temp.header.status === 2) {

								this.disabled = false
								this.send = "发送"

								realThis.sparkResult = ''
								this.historyTextList.push({
									"role": "assistant",
									"content": this.tempRes
								})

								setTimeout(() => {
									realThis.socketTask.close({
										success(res) {
											console.log('关闭成功', res)


										},
										fail(err) {}
									})
								}, 1000)
							}
						}
					})
				}

			},
			getWebSocketUrl() {
				return new Promise((resolve, reject) => {

					var url = "wss://spark-api.xf-yun.com/v2.1/chat";
					var host = "spark-api.xf-yun.com";
					var apiKeyName = "api_key";
					var date = new Date().toGMTString();
					var algorithm = "hmac-sha256";
					var headers = "host date request-line";
					var signatureOrigin = `host: ${host}\ndate: ${date}\nGET /v2.1/chat HTTP/1.1`;
					var signatureSha = CryptoJS.HmacSHA256(signatureOrigin, this.APISecret);
					var signature = CryptoJS.enc.Base64.stringify(signatureSha);
					var authorizationOrigin =
						`${apiKeyName}="${this.APIKey}", algorithm="${algorithm}", headers="${headers}", signature="${signature}"`;
					var authorization = base64.encode(authorizationOrigin);
					url = `${url}?authorization=${authorization}&date=${encodeURI(date)}&host=${host}`;

					resolve(url);
				});
			},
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