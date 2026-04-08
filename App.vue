<script>
	import Vue from 'vue'
		import {
			mapMutations
		} from 'vuex';

	export default {
		onLaunch: function() {
		if(this.vuex_token !=null){
			uni.reLaunch({
				url:'/pages/home/home'
			})
		}

			console.log('App Launch')
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style lang="scss">
	/* 注意要写在第一行，同时给style标签加入lang="scss"属性 */
	@import "uview-ui/index.scss";
	.u-f{
		display: flex;
		justify-content: left;
	}
	.u-r-w{
		display: flex;
		justify-content: space-between;
	}
	.u-r-a{
		display: flex;
		justify-content: space-around;
	}
	.u-text-center{
		display: flex;
		justify-content: center;
		align-items: center;
	}
	.u-text-left{
		display: flex;
		justify-content: flex-start;
		align-items: center;
	}
	.u-text-right{
		display: flex;
		justify-content: flex-end;
		align-items: center;
	}
	.u-b{
		margin-left: 80rpx;
		margin-right: 80rpx;
	}
	.u-tips-color{
		color:#a39c9c
	}
	.u-w{
		font-weight: bold;
	}
</style>
