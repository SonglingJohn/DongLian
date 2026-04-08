<template>
	<view>
		<u-list @scrolltolower="scrolltolower">
			<u-list-item v-for="(item, index) in indexList" :key="index">
				<u-cell  @click="share" :title="item.nickname" :border="false">
					<u-avatar v-if="item && item.avatar_file" slot="icon" shape="square" size="50"
						:src="item.avatar_file.url" customStyle="margin: -3px 5px -3px 0"></u-avatar>

					<!-- <text slot="value" style="color: #959ea7;" v-else>与他聊天</text> -->
					<u-tag slot="value" size="mini" text="分享" type="primary"></u-tag>
				</u-cell>
			</u-list-item>
		</u-list>
	</view>
</template>

<script>
	const db = uniCloud.database()
	export default {
		onLoad() {
			db.collection("uni-id-users").where(`_id!=$cloudEnv_uid && avatar_file!=null`).field(
				"_id,username,nickname,avatar_file").get().then(res => {
				console.log(res);
				this.indexList = res.result.data
				console.log(this.indexList);

			})
		},
		data() {
			return {
				indexList: [],
			}
		},
		methods: {
			share(){
				  uni.showToast({
				        title: "分享成功！", // 提示内容
				        icon: "success", // 图标（可选值：'success'/'loading'/'none'，默认 success）
				        duration: 2000, // 显示时长（毫秒，默认 1500）
				        position: "center" // 位置（'top'/'center'/'bottom'，默认 center）
				      })
					  setTimeout(() => {
					          uni.navigateBack({
					            delta: 1 // 返回上一级页面（默认值，可省略）
					          });
					        }, 1500);
			}

		}
	}
</script>

<style>

</style>