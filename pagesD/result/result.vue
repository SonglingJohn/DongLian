<template>
	<view class="page">
		<u-loading-page style="z-index: 99;" icon-size="50" loading-color="#4aabe8" :loading="loading" ></u-loading-page>
	<view class="box flex-row j_c" style="--w: 300px; --h: 330px">
	  <view class="" style="margin-top: 20px;">
你的分数是	  	
	  </view>
	  <view class="text u-f " >
		  <view class="">
		  	60<span style="font-size: 12px;margin-left: 10px;">分</span>
		  </view>
	  	<u-tag style="" text="合格" type="error" plain></u-tag>
	  </view>
	<view class="">
		<u-divider text="解锁以下权力" style="margin-top: 30px;"></u-divider>
	</view>
	<view class="u-r-a ql">
		<u-icon v-for="item in ql" size="25" :name="item.img" labelPos="bottom" mar :label="item.name"></u-icon>
	</view>
	<view class="" style="margin: 30px;">
		<u-button type="primary" @click="shouye" >进入首页</u-button>
	</view>
	</view>
	</view>
</template>

<script>
	export default {
		onLoad() {
			setTimeout(()=>{
				this.loading=false
			},800)
		},
		data() {
			return {
				loading:true,
				ql:[
					{img:'/static/img/ql (1).png',name:'发布拼场'},
					{img:'/static/img/ql (2).png',name:'参加拼场'},
					
				]
				
			}
		},
		methods: {
			shouye(){
				uni.reLaunch({
					url:'/pages/home/home'
				})
			}
			
		}
	}
</script>

<style lang="scss">
	:root {
	     /* 宽度 */
	     --w: 353px;
	     /* 高度 */
	     --h: 60px;
	     /* clip-path裁剪形状 */
	     --path: polygon(
	       10px 0,
	       100% 0,
	       100% calc(100% - 10px),
	       calc(100% - 10px) 100%,
	       0 100%,
	       0 10px
	     );
	   }

	.page{
		  background-image: url('https://pic.616pic.com/bg_w1180/00/20/59/oNrM6Tdcc9.jpg');
		  background-repeat: no-repeat;
		  background-size: cover; /* 可选，根据需要设置背景大小 */
		  background-position: center center; 
		  height: 100vh;
		  width: 100vw; 
		  position: relative;
		    .box {
				z-index: 1;
		       position: absolute;
			   top: 40%;
			  right: 10%;
			  filter: brightness(1.5);
		       width: var(--w);
		       height: var(--h);
		       border-radius: 6px;
		       background: linear-gradient(
		         140deg,
		         rgba(138, 203, 255, 0.55),
		         rgba(41, 106, 143, 0.5),
		         rgba(79, 170, 221, 1)
		       );
		       /* 进行裁剪 */
		       clip-path: var(--path);
		       font-size: 20px;
		       color: #fff;
		       margin-bottom: 20px;
		       cursor: pointer;
		       transition: all 0.5s;
			   display: flex;
			   flex-direction: column;
			   justify-content: flex-start;
			   align-items: center;
			   .text{
				   font-size: 40px;
				   margin-top: 20px;
			   }
			   .ql{
				   margin-top: 20px;
				   width: 300px;
				   
			   }
		     }
		     .box:last-child {
		       margin-bottom: 0;
		     }
		   
		     /* 添加伪元素背景 */
		     .box::after {
		       content: "";
		       width: calc(100% - 3px);
		       height: calc(100% - 3px);
		       position: absolute;
		       /* 水平垂直居中 */
		       left: 50%;
		       top: 50%;
		       transform: translate(-50%, -50%);
		       /* 置于底层 */
		       z-index: -1;
		       /* 设置背景色 */
		       background: linear-gradient(180deg, #023863 0%, #002d48 100%);
		       border-radius: 4px;
		       /* 设置裁剪 */
		       clip-path: var(--path);
		     }




	}

	


</style>
