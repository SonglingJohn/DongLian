<!-- 用户资料页 -->
<template>
	
	<view class="main" style="background-color: #e4ecf7;min-height: 100vh">
		 
		<view class="" style="height: 5vh;">
			
		</view>
		<view class="user_header_box">
			<view class="u-f" style="align-items: center;">
					<view class="avatar_box">
				<uni-id-pages-avatar  width="120rpx" height="120rpx" style="border-radius: 50%;"></uni-id-pages-avatar>
			</view>
				<view class="user_info ">
					<view class="name u-w" @click="setNickname('')">
						{{userInfo.nickname ||  '去登录'}}
					</view>
					<view class="nextInfo" >
						<view class="uid">
							ID:184 8888 8888
						</view>
						<view class="u-f tag" v-if="!uniIDHasRole('test')">
							<u-button  type="primary" plain size="mini">LV 1</u-button>
						</view>
						<view class="u-f tag" v-else>
							<u-button  type="primary" plain size="mini" @click="test">参加会员测试</u-button>
						</view>
						
					</view>
					
				</view>
			</view>
		<view class="" style="margin-right: 20rpx;">
			<u-icon name="setting-fill" size="30" @click="setting"></u-icon>
		</view>
		</view>
		<view class="u-r-a" style="color: #000; font-size: 36rpx;margin-top: 50rpx;">
						<view class="" v-for="item in shejiao">
		<view class="u-w u-text-center" >
			{{item.showNumber}}
		</view>					
		<view class="" style="color: gray; font-size: 28rpx;" >
			{{item.name}}
		</view>
						</view>
					</view>
<!-- 		<view class="user_amount_box">
			<view class="user_level u-r-w">
				<view class="u-f">
					<u-icon name="integral-fill" size="80rpx" color="#0d569f"></u-icon>
					<view class="level_desc_box">
						<view class="title">
							升级心联会员
						</view>
						<view class="desc">
							心联会员曝光更高，匹配算力更精准
						</view>
					</view>
				</view>
				
				<u-icon name="arrow-right" size="15" color="#0d569f"></u-icon>
			</view>
			<view class="amount_box">
				<view class="amount">
					<text style="font-size: 26rpx;">当前曝光度</text>420
				</view>
				<view class="now_with" @click="goBg">
					获取曝光
				</view>
			</view>
		</view> -->
		
		
		
		<view class="user_tab_box">
			<view class="tab_title">
				常用服务
			</view>
			<view class="tab_list_box">
				<view class="list_item">
					<image class="icon" src="https://mp-7bd23d8e-000f-40fb-b26d-3db461453416.cdn.bspapp.com/pic/fff/icon (8).png" mode=""></image>
					<view class="text">我的钱包</view>
				</view>
				<view class="list_item">
					<image class="icon" @click="order" src="https://mp-7bd23d8e-000f-40fb-b26d-3db461453416.cdn.bspapp.com/pic/fff/icon (7).png" mode=""></image>
					<view class="text">拼场订单</view>
				</view>
				<view class="list_item">
					<image class="icon" src="https://mp-7bd23d8e-000f-40fb-b26d-3db461453416.cdn.bspapp.com/pic/fff/icon (6).png" mode=""></image>
					<view class="text">我的资料</view>
				</view>
				<view class="list_item">
					<image class="icon" @click="sug" src="https://mp-7bd23d8e-000f-40fb-b26d-3db461453416.cdn.bspapp.com/pic/fff/icon (5).png" mode=""></image>
					<view class="text">意见反馈</view>
				</view>
				<view class="list_item">
					<image class="icon" src="https://mp-7bd23d8e-000f-40fb-b26d-3db461453416.cdn.bspapp.com/pic/fff/icon (1).png" mode="" @click="ruzhu"></image>
					<view class="text">商家入驻</view>
				</view>
				<view class="list_item" @click="role">
					<image class="icon" src="https://mp-7bd23d8e-000f-40fb-b26d-3db461453416.cdn.bspapp.com/pic/fff/icon (4).png" mode=""></image>
					<view class="text">激活权限</view>
				</view>
				<view class="list_item">
					<image class="icon" src="https://mp-7bd23d8e-000f-40fb-b26d-3db461453416.cdn.bspapp.com/pic/fff/icon (3).png" @click="changePassword" mode=""></image>
					<view class="text">修改密码</view>
				</view>
				<view class="list_item">
					<image class="icon" src="https://mp-7bd23d8e-000f-40fb-b26d-3db461453416.cdn.bspapp.com/pic/fff/icon (2).png" @click="deactivate" mode=""></image>
					<view class="text">注销账号</view>
				</view>
			</view>
		</view>

		<uni-popup ref="dialog" type="dialog">
			<uni-popup-dialog mode="input" :value="userInfo.nickname" @confirm="setNickname" :inputType="setNicknameIng?'nickname':'text'"
				title="设置昵称" placeholder="请输入要设置的昵称">
			</uni-popup-dialog>
		</uni-popup>
		<uni-id-pages-bind-mobile ref="bind-mobile-by-sms" @success="bindMobileSuccess"></uni-id-pages-bind-mobile>
		<template >
			<view class="u-f" style="margin-left: 80rpx;margin-right: 80rpx; margin-top: 50rpx;">
				<u-button type="primary" shape="circle" @click="logout">退出登录</u-button>
			</view>
			
		</template>
	</view>
</template>
<script>
const uniIdCo = uniCloud.importObject("uni-id-co")
const db =uniCloud.database()
  import {
    store,
    mutations
  } from '@/uni_modules/uni-id-pages/common/store.js'
	export default {
    computed: {
      userInfo() {
        return store.userInfo
      },
	  realNameStatus () {
		  if (!this.userInfo.realNameAuth) {
			  return 0
		  }

		  return this.userInfo.realNameAuth.authStatus
	  },
	  	hasLogin() {
	  		return store.hasLogin
	  	},
	  	
	  	avatar_file() {
	  		return store.userInfo.avatar_file
	  	}
    },
	
		data() {
			return {
				shejiao:[
					{showNumber:0,name:'动态'},
					{showNumber:0,name:'关注'},
					{showNumber:0,name:'粉丝'},
					{showNumber:0,name:'最近来访'},
				],
				univerifyStyle: {
					authButton: {
						"title": "本机号码一键绑定", // 授权按钮文案
					},
					otherLoginButton: {
						"title": "其他号码绑定",
					}
				},
				// userInfo: {
				// 	mobile:'',
				// 	nickname:''
				// },
				hasPwd: false,
				showLoginManage: false ,//通过页面传参隐藏登录&退出登录按钮
				setNicknameIng:false
			}
		},
		async onShow() {
			this.univerifyStyle.authButton.title = "本机号码一键绑定"
			this.univerifyStyle.otherLoginButton.title = "其他号码绑定"
		},
		async onLoad(e) {
			if(this.hasLogin){
				//动态数量
			let artCount =await db.collection("dongtai").where(`user_id == $cloudEnv_uid`).count()
           //获赞数量
			let likeCount =await db.collection("dongtai").where(`user_id == $cloudEnv_uid`)
			.groupBy('user_id')
			.groupField('sum(like_count) as totalScore').get()
			console.log(likeCount.result.data[0].totalScore);
 
			this.shejiao[0].showNumber=artCount.result.total
			}else{
				return
			}
			
			if (e.showLoginManage) {
				this.showLoginManage = true //通过页面传参隐藏登录&退出登录按钮
			}
			//判断当前用户是否有密码，否则就不显示密码修改功能
			let res = await uniIdCo.getAccountInfo()
			this.hasPwd = res.isPasswordSet
		},
		methods: {
			sug(){
				uni.navigateTo({
					url:'/pagesB/sug/sug'
				})
			},
			setting(){
				uni.navigateTo({
					url:'/pagesD/setting/setting'
				})
			},
			login() {
				uni.navigateTo({
					url: '/uni_modules/uni-id-pages/pages/login/login-withpwd',
					complete: (e) => {
						// console.log(e);
					}
				})
			},
			logout() {
				uni.reLaunch({
					url:'/uni_modules/uni-id-pages/pages/login/login-withpwd'
				})
			},
			order(){
				uni.navigateTo({
					url:'/pagesB/oder/oder'
				})
			},
			
			changePassword() {
				uni.navigateTo({
					url: '/uni_modules/uni-id-pages/pages/userinfo/change_pwd/change_pwd',
					complete: (e) => {
						// console.log(e);
					}
				})
			},
			ruzhu(){
				uni.navigateTo({
					url:'/pagesA/ruzhu/ruzhu'
				})
			},
			role(){
				uni.navigateTo({
					url:'/pagesD/test/test'
				})
			},
			bindMobile() {
				// #ifdef APP-PLUS
				uni.preLogin({
					provider: 'univerify',
					success: this.univerify(), //预登录成功
					fail: (res) => { // 预登录失败
						// 不显示一键登录选项（或置灰）
						console.log(res)
						this.bindMobileBySmsCode()
					}
				})
				// #endif

				// #ifdef MP-WEIXIN
				this.$refs['bind-mobile-by-sms'].open()
				// #endif

				// #ifdef H5
				//...去用验证码绑定
				this.bindMobileBySmsCode()
				// #endif
			},
			univerify() {
				uni.login({
					"provider": 'univerify',
					"univerifyStyle": this.univerifyStyle,
					success: async e => {
						uniIdCo.bindMobileByUniverify(e.authResult).then(res => {
							mutations.updateUserInfo()
						}).catch(e => {
							console.log(e);
						}).finally(e => {
							// console.log(e);
							uni.closeAuthView()
						})
					},
					fail: (err) => {
						console.log(err);
						if (err.code == '30002' || err.code == '30001') {
							this.bindMobileBySmsCode()
						}
					}
				})
			},
			test(){
				uni.navigateTo({
					url:'/pagesD/test/test'
				})
			},
		
			setNickname(nickname) {
				if (nickname) {
					mutations.updateUserInfo({
						nickname
					})
					this.setNicknameIng = false
					this.$refs.dialog.close()
				} else {
					this.$refs.dialog.open()
				}
			},
			deactivate(){
				uni.navigateTo({
					url:"/uni_modules/uni-id-pages/pages/userinfo/deactivate/deactivate"
				})
			},
			async bindThirdAccount(provider) {
				const uniIdCo = uniCloud.importObject("uni-id-co")
				const bindField = {
					weixin: 'wx_openid',
					alipay: 'ali_openid',
					apple: 'apple_openid',
					qq: 'qq_openid'
				}[provider.toLowerCase()]

				if (this.userInfo[bindField]) {
					await uniIdCo['unbind' + provider]()
					await mutations.updateUserInfo()
				} else {
					uni.login({
						provider: provider.toLowerCase(),
						onlyAuthorize: true,
						success: async e => {
							const res = await uniIdCo['bind' + provider]({
								code: e.code
							})
							if (res.errCode) {
								uni.showToast({
									title: res.errMsg || '绑定失败',
									duration: 3000
								})
							}
							await mutations.updateUserInfo()
						},
						fail: async (err) => {
							console.log(err);
							uni.hideLoading()
						}
					})
				}
			},
			realNameVerify () {
				uni.navigateTo({
					url: "/uni_modules/uni-id-pages/pages/userinfo/realname-verify/realname-verify"
				})
			},
			goBg(){
				uni.navigateTo({
					url:'/pagesD/baoGuang/baoGuang'
				})
			}
		}
	}
</script>
<style lang="scss" scoped>
	.user_header_box{
		padding-top: 30rpx;
		height: 200rpx;
		width: 100%;
		
		background-size: 100% 100%;
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		.avatar_box{
			margin-left: 20rpx;
			.img{
				height: 120rpx;
				width: 120rpx;
			}
		}
		.user_info{
			color: #000;
			margin-left: 20rpx;
			.nextInfo{
				display: flex;
				align-items: center;
				justify-content: center;
				margin-top: 20rpx;
				.uid{
					color: lightslategray;
				}
				.tag{
					margin-left: 20rpx;
				}
			}
			
		
		}
	}
	.user_amount_box{
		width: 90%;
		margin: -90rpx auto 0 auto;
		.user_level{
			border-radius: 10rpx 10rpx 0 0;
			background-color: #e2eefe;
			padding: 10rpx 14rpx;
			display: flex;
			align-items: center;
			.icon{
				height: 60rpx;
				width: 60rpx;
			}
			.level_desc_box{
				margin-left: 20rpx;
				.title{
					font-size: 28rpx;
				}
				.desc{
					font-size: 20rpx;
					color: #808080;
				}
			}
			.right_icon{
				height: 26rpx;
				width: 16rpx;
				margin-left: auto;
				padding-right: 10rpx;
			}
		}
		.amount_box{
			display: flex;
			align-items: center;
			justify-content: space-between;
			background-color: #fff;
			border-radius: 0 0 10rpx 10rpx;
			padding: 40rpx 60rpx;
			.amount{
				font-size: 46rpx;
			}
			.now_with{
				background-color: #ffa415;
				color: #fff;
				padding: 8rpx 30rpx;
				border-radius: 5rpx;
			}
		}
	}
	.user_tab_box{
		background-color: #fff;
		width: 95%;
		margin: 40rpx auto;
		border-radius: 10rpx;
		padding: 10rpx 20rpx;
		padding-bottom: 20rpx;
		box-sizing: border-box;
		.tab_title{
			font-size: 30rpx;
		}
		.tab_list_box{
			margin-top: 20rpx;
			display: flex;
			flex-wrap: wrap;
			.list_item{
				width: 25%;
				text-align: center;
				margin: 16rpx 0;
				.icon{
					height: 80rpx;
					width: 80rpx;
				}
				.text{
					color: #666666;
					margin-top: -10rpx;
					font-size: 26rpx;
				}
			}
		}
	}
	.loan_box{
		background-color: #fff;
		width: 90%;
		margin: 20rpx auto;
		border-radius: 10rpx;
		padding: 10rpx 20rpx;
		padding-bottom: 20rpx;
		box-sizing: border-box;
		.loan_title_box{
			display: flex;
			align-items: center;
			padding-top: 6rpx;
			.title{
				font-size: 30rpx;
			}
			.link{
				margin-left: auto;
				color: #797979;
				font-size: 20rpx;
			}
		}
		.loan_list{
			margin-top: 30rpx;
			.list_item{
				padding: 0 10rpx;
				border-bottom: 1px solid #e9e9e9;
				margin-top: 20rpx;
				.item_head{
					display: flex;
					align-items: center;
					.pic{
						height: 100rpx;
						width: 100rpx;
					}
					.loan_info{
						margin-left: 20rpx;
						.name{
							color: #797979;
							font-weight: 600;
						}
						.date{
							color: #797979;
							margin-top: 6rpx;
						}
					}
					.join_btn{
						background-color: #2979ff;
						color: #fff;
						margin-left: auto;
						margin-right: 20rpx;
						padding: 6rpx 30rpx;
						border-radius: 30rpx;
						font-size: 28rpx;
					}
				}
				.item_bottom{
					display: flex;
					margin-top: 20rpx;
					padding-bottom: 14rpx;
					width: 100%;
					.bottom_item{
						flex: 1;
						display: flex;
						flex-direction: column;
						align-items: flex-start;
						justify-content: center;
						font-size: 26rpx;
						.names{
							color: #797979;
						}
						.amount{
							color: #ff0548;
							margin-top: 6rpx;
							font-weight: 600;
						}
					}
				}
			}
		}
	}
	.foot_line{
		display: flex;
		align-items: center;
		justify-content: center;
		padding-bottom: 20rpx;
		color: #5f5f5f;
		.line{
			width: 200rpx;
			border-bottom: 1px solid #5f5f5f;
		}
	}
</style>
