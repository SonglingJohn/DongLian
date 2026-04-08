<template>
	<view class="content">
		<view >
			<u-image src="https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fc-ssl.duitang.com%2Fuploads%2Fitem%2F201810%2F05%2F20181005190737_mwuyy.thumb.400_0.gif&refer=http%3A%2F%2Fc-ssl.duitang.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=auto?sec=1709445338&t=ca7d20818cbc61201966ebfee4109192" width="100vw" height="100vh"></u-image>
		</view>
		<view class="header ">
			<view class="text">
				动联伙伴
			</view>
			<view class="u-f">
				<u-icon :name="icon" size="25" :class="showMusic==true?'img':''" @click="control"  style="margin-right: 20rpx;"></u-icon>
				<u-button shape="circle" size="mini" plain icon="chat" @click="goXX">消息列表</u-button>
				<u-badge :isDot="true" type="warning"></u-badge>
			</view>
		</view>
		<view class="body">
			 <image :class="this.showAnimate? 'avatar' :'checkAvatar' " v-if="indexList[showIndex] &&  indexList[showIndex].avatar_file"  @click="userInfo(showIndex)" :src="indexList[showIndex].avatar_file.url" />
		</view>
		<view v-if="showAnimate" class="footer u-f">
			<u-button type="primary" shape="circle" @click="checkhb" :disabled="disabled">开始找玩伴</u-button>
			<u-icon class="icon" name="/static/img/exit.png" size="33" color="#fff" @click="show=true"></u-icon>
		</view>
		<view v-else class="footer u-f">
			
			<u-button type="primary" shape="circle" @click="goon" :disabled="disabled" >继续找</u-button>
			<u-icon class="icon" name="/static/img/exit.png" size="33" @click="show=true"></u-icon>
		</view>
		<u-modal :show="show" :content="content" @confirm="back" @cancel="show=false" :showCancelButton='true' confirmColor="#2c7bed" cancel-color="#e53e30"></u-modal>
		<u-popup bgColor="#1e1a46" closeOnClickOverlay round="30" :show="popShow" mode="bottom"  @close="close" >
		        <view style="padding: 30rpx;height: 800rpx;">
		            <view class="infoShow" style="margin-top: 40rpx;">
		            	<u-avatar  v-if="indexList[showIndex] &&  indexList[showIndex].avatar_file" :src="indexList[showIndex].avatar_file.url" size="60"></u-avatar>
						<view class="mess" style="color: #fff;">
							<view class="name">
								春风与他皆过客.
							</view>
							<view class="id">
								<view class="">
									ID:45454544
								</view>
								<u-icon style="margin-left: 20rpx;" name="woman" color="pink" ></u-icon>
							</view>
						</view>
						
		            </view>
					<view class="album">
						<view class="title">
							<span >⚪</span>TA 的相册
						</view>
						<view class="u-f" >
							<u-image class="img" v-if="item && item.avatar_file" v-for="item in indexList.slice(0,1)" width="23vw" height="12vh" :src="item.avatar_file.url" radius="10" ></u-image>
						</view>
					</view>
			<view class="popFooter u-f">
				<u-button type="primary" shape="circle"  @click="chatting">打招呼</u-button>
			</view>
		        </view>
			</u-popup>
	</view>
</template>

<script>
	const db =uniCloud.database()
	const innerAudioContext = uni.createInnerAudioContext();
	innerAudioContext.src = 'https://mp-39e2d3c0-e2f4-4ad7-a5e6-5daeb941a7a7.cdn.bspapp.com/y1007.mp3'
	innerAudioContext.loop=true
	
	export default {
		onLoad() {
	innerAudioContext.autoplay=true
		this.play()
		db.collection("uni-id-users").where(`_id!=$cloudEnv_uid && avatar_file!=null`).field("_id,username,nickname,avatar_file").get().then(res=>{
			
			this.indexList=res.result.data
			console.log(this.indexList);
			
		})
		},
		onUnload() {
			innerAudioContext.stop()
		},
		onReady() {
			this.timeout=setInterval(this.change,3000)
		},
		data() {
			return {
				indexList:[],
				imgList:['https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fsafe-img.xhscdn.com%2Fbw1%2F22a1572d-2816-47dc-aeb3-b67982d077bc%3FimageView2%2F2%2Fw%2F1080%2Fformat%2Fjpg&refer=http%3A%2F%2Fsafe-img.xhscdn.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=auto?sec=1708943015&t=8a49421e9c4410c8c18b9a706ca6eebb'
				,
				'https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fsafe-img.xhscdn.com%2Fbw1%2F3f2044b6-9f5e-4cfc-b14d-3a5238126b49%3FimageView2%2F2%2Fw%2F1080%2Fformat%2Fjpg&refer=http%3A%2F%2Fsafe-img.xhscdn.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=auto?sec=1708943015&t=573de83218c10b03629671b5544644dc',
				'https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fsafe-img.xhscdn.com%2Fbw1%2Fca6541e9-50e3-402d-b89b-dd1d49bd6c82%3FimageView2%2F2%2Fw%2F1080%2Fformat%2Fjpg&refer=http%3A%2F%2Fsafe-img.xhscdn.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=auto?sec=1708943015&t=b3c4c3e961eedab561de401d559fdc9e',
				'https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fsafe-img.xhscdn.com%2Fbw1%2Fe1ff0d25-40cb-49c0-b572-0cd1702aaa95%3FimageView2%2F2%2Fw%2F1080%2Fformat%2Fjpg&refer=http%3A%2F%2Fsafe-img.xhscdn.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=auto?sec=1708943015&t=bf661e86d429e284d5f1024bdc88d66a',
				'https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fsafe-img.xhscdn.com%2Fbw1%2F9e8bd863-bf16-4647-abf0-88490ce78ced%3FimageView2%2F2%2Fw%2F1080%2Fformat%2Fjpg&refer=http%3A%2F%2Fsafe-img.xhscdn.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=auto?sec=1708942544&t=e770c2da9e8b540026603cb40d6f051e'
				],
				showIndex:0,
				showAnimate:true,
				timeout:null,
				disabled:false,
				show:false,
				content:'阿勒~ 确定要离开动联的小伙伴们吗？',
				popShow:false,
				icon:'/static/img/music.png',
				showMusic:true
				
				
			}
		},
		methods: {
			chatting(){
				let id = this.indexList[this.showIndex]._id
				uni.navigateTo({
					url:`/pagesA/chating/chating?id=${id}`
				})
			},
		control(){
			this.showMusic=!this.showMusic
			if(this.showMusic==true){
				this.icon="/static/img/music.png"
				innerAudioContext.play()
			}else{
				
				this.icon='/static/img/musicStop.png'
				// innerAudioContext.pause();
				innerAudioContext.stop()
			}
			
			
		},
			play(){
				innerAudioContext.play()
			},
			   close() {
			        this.popShow = false
			        // console.log('close');
			      },
			userInfo(index){
				if(this.showAnimate==false){
					this.popShow=true
				}else{
					return 
				}
				
			},
			change(){
				setTimeout(()=>{
					this.showIndex++
					if(this.showIndex==this.indexList.length){
						this.showIndex=0
					}
				},300)
				
			},
			goXX(){
				uni.reLaunch({
					url:'/pages/xx/xx'
				})
			},
			checkhb(){
				this.disabled=true
				setTimeout(()=>{
					//六秒后动画停止展示，并且切换按钮
					this.showAnimate=!this.showAnimate
					//按钮颜色正常
					this.disabled=false
					if(this.showAnimate==false){
						clearInterval(this.timeout)
					}else{
						this.timeout=setInterval(this.change,3000)
					}
				},6000)
			},
			goon(){
				//动画继续
				
				this.disabled=true
					this.showAnimate=!this.showAnimate
					this.timeout=setInterval(this.change,3000)
					setTimeout(()=>{
				clearInterval(this.timeout)
					this.showAnimate=!this.showAnimate	
					this.disabled=false
					},6000)
					
			},
			back(){
				uni.navigateBack()
			}
			
		},
	
	}
</script>

<style lang="scss">
.content{
	width: 100%;
	height: 100%;
	position: relative;
}
.header{
	
	display: flex;
	justify-content: space-between;
	align-items: center;
	position: absolute;
	top:50rpx;
	left: 30rpx;
	right: 30rpx;
	z-index: 999;
	.text{
		font-size: 45rpx;
		color: #fff;
		font-weight: bold;
		font-family: '楷书';
	}
	
	.img {
		-webkit-animation: rotateVbtn 5s linear infinite 800ms 0 ease;
		-moz-animation: rotateVbtn 5s linear infinite 800ms 0 ease;
		-ms-animation: rotateVbtn 5s linear infinite 800ms 0 ease;
		animation: rotateVbtn 5s linear infinite 800ms 0 ease;
		-moz-animation: rotateVbtn 5s linear infinite;
		-webkit-animation: rotateVbtn 5s linear infinite;
		-o-animation: rotateVbtn 5s linear infinite;
		-ms-animation: rotateVbtn 5s linear infinite;
		animation: rotateVbtn 5s linear infinite;
	}
	
	@-webkit-keyframes rotateVbtn {
		0% {
			-webkit-transform: rotate(0);
			-moz-transform: rotate(0);
			-ms-transform: rotate(0);
			-o-transform: rotate(0);
			transform: rotate(0)
		}
	
		100% {
			-webkit-transform: rotate(360deg);
			-moz-transform: rotate(360deg);
			-ms-transform: rotate(360deg);
			-o-transform: rotate(360deg);
			transform: rotate(360deg)
		}
	}
	
}
.body{
	position: absolute;
	top: 35%;
	right: 30rpx;
	left: 30rpx;
	height: 30vh;
	.avatar {
	  width: 80rpx;
	  height: 80rpx;
	  border-radius: 50%;
	  position: absolute;
	  top: 50%;
	  left: 50%;
	  transform: translate(-50%, -50%);
	  opacity: 0;
	   animation: appear 3s ease-in forwards infinite;
	}
	.checkAvatar{
		width: 200rpx;
		height: 200rpx;
		border-radius: 50%;
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
	}
	 
	@keyframes appear {
	  0% {
	    transform: translate(-50%, -50%) scale(0.1);
	    opacity: 0;
	  }
	
	  50% {
	    transform: translate(-50%, -50%) scale(1.5);
	    opacity: 1;
	  }
	
	  100% {
	    transform: translate(-50%, -50%) scale(2);
	    opacity: 0;
	  }
	}
}
.footer{
	position: absolute;
	bottom: 30rpx;
	left: 50rpx;
	right: 50rpx;
	.icon{
		margin-left: 40rpx;
	}
	
	
}
.infoShow{
		display: flex;
		justify-content: flex-start;
		align-items: center;
		.mess{
			margin-left: 20rpx;
			.name{
			color: #fff;
		}
		.id{
			color: lightgray;
			font-size: 15px;
			margin-top: 10rpx;
			display: flex;
		}	
		}
	
	}
	.album{
		margin-top: 50rpx;
		.title{
			color:#fff;
			font-size: 28rpx;
		}
		.img{
			margin-top: 20rpx;
			margin-right: 20rpx;
		}
	}
	.popFooter{
		position: absolute;
		bottom: 10rpx;
		left: 50rpx;
		right: 50rpx;
	}


</style>
