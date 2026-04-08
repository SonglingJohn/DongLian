<template>
	<view>
		<view class="" style="height: 3vh;">

		</view>
		<u-notice-bar :text="text1"></u-notice-bar>
		<swiper :current="index" style="height: 100vh;">
			<swiper-item v-for="(item1,index1) in list" @touchmove.stop>
				<uni-group v-for="(item,index) in item1">
					<view class="u-w">
						{{index+1}}. {{item.q}}
					</view>
					<view class="u-f" :class="item.checkeda==true?'checkbox':''">
						<view class="item" @click="checked(item.a,index,index1)">
							a.{{item.a}}
						</view>
						<u-icon name="checkmark" size="25" color="#2b85e4" v-if="item.checkeda"></u-icon>
					</view>

					<view class="u-f" :class="item.checkedb==true?'checkbox':''">
						<view class="item" @click="checked(item.b,index,index1)">
							b.{{item.b}}
						</view>
						<u-icon name="checkmark" color="#2b85e4" size="22" v-if="item.checkedb"></u-icon>
					</view>
				</uni-group>
				<view class="u-f" v-if="index1==0">
					<u-button class="footer" type="error" @click="exit">退出考试</u-button>
					<u-button class="footer" type="primary" @click="change(1)">下一页</u-button>
				</view>
				<view class="u-f" v-if="index1==list.length-1">
					<u-button class="footer" type="primary" @click="change(0)">上一页</u-button>
					<u-button class="footer" type="error" @click="tj">提交</u-button>
				</view>
				<view v-if="index1!=0 && index1!=list.length-1" class="u-r-w footer">
					<u-button class="footer" type="primary" @click="change(0)">上一页</u-button>
					<u-button class="footer" type="primary" @click="change(1)">下一页</u-button>

				</view>
			</swiper-item>
		</swiper>

	</view>
</template>

<script>
	const db = uniCloud.database()
	export default {
		onLoad() {
			db.collection('uni-id-users').where(`user_id ==$cloudEnv_uid`).update({
				role: ["admin"]
			})

			this.list = [
				[{
						"q": "计划一个旅程时候，你喜欢",
						"a": "大部分时间跟当天感觉行事",
						"b": "事先知道大部分日子做什么",
						"ia": "LJN1",
						"ib": "VVX3"
					},
					{
						"q": "假如你是以为老师，你会选教",
						"a": "以事实为主的课程",
						"b": "涉及理论的课程",
						"ia": "ToSB",
						"ib": "8H9D"
					},
					{
						"q": "下面每一对词语中，哪个词语更合你心意",
						"a": "热衷",
						"b": "文静",
						"ia": "M2N9",
						"ib": "RhQm"
					},
					{
						"q": "下面每一对词语中，哪个词语更合你心意",
						"a": "客观的",
						"b": "热情的",
						"ia": "3b2l",
						"ib": "gff7"
					}
				],

				[{
						"q": "按照程序表做事",
						"a": "合你心意",
						"b": "令你感到束缚",
						"ia": "Anzb",
						"ib": "whuZ"
					},
					{
						"q": "哪一个答案最贴切描绘你一般的感受或行为",
						"a": "制造",
						"b": "创造",
						"ia": "zeAz",
						"ib": "2u3q"
					},
					{
						"q": "下面每一对词语中，哪个词语更合你心意",
						"a": "朋友不多",
						"b": "朋友众多",
						"ia": "WXW2",
						"ib": "kTlQ"
					},
					{
						"q": "哪一个答案最贴切描绘你一般的感受或行为",
						"a": "坚持己见",
						"b": "温柔有爱心",
						"ia": "1wa",
						"ib": "TsSk"
					}
				],
				[{
						"q": "下面每一对词语中，哪个词语更合你心意",
						"a": "有条不紊",
						"b": "不拘小节",
						"ia": "IoHw",
						"ib": "9B8j"
					},
					{
						"q": "你宁愿被人认为是一个",
						"a": "实事求是的人",
						"b": "机灵的人",
						"ia": "gyhP",
						"ib": "bqau"
					},
					{
						"q": "下面每一对词语中，哪个词语更合你心意",
						"a": "热衷",
						"b": "文静",
						"ia": "9Y91",
						"ib": "E9F2"
					},
					{
						"q": "你宁愿替哪一类上司（或者老师）工作？",
						"a": "天性淳良，但常常前后不一的",
						"b": "言词尖锐但永远合乎逻辑的 ",
						"ia": "neom",
						"ib": "NgMq"
					}
				],
				[{
						"q": "你认为自己是一个",
						"a": "较为有条理的人",
						"b": "较为随兴所至的人",
						"ia": "rRsJ",
						"ib": "MxLL"
					},
					{
						"q": "你宁愿被人认为是一个",
						"a": "实事求是的人",
						"b": "机灵的人",
						"ia": "KQJB",
						"ib": "DVER"
					},
					{
						"q": "大多人会说你是一个",
						"a": "重视自我隐私的人",
						"b": "非常坦率开放的人",
						"ia": "2V44",
						"ib": "exfu"
					},
					{
						"q": "你是否经常让",
						"a": "你的情感支配你的理智",
						"b": "你的理智支配你的情感",
						"ia": "MoNw",
						"ib": "xMz0"
					}
				],
				[{
						"q": "处理许多事情上，你会喜欢",
						"a": "凭兴所至行事",
						"b": "按照计划行事",
						"ia": "LZML",
						"ib": "eHfz"
					},
					{
						"q": "哪一个答案最贴切描绘你一般的感受或行为",
						"a": "实际",
						"b": "创新",
						"ia": "ac8X",
						"ib": "tquG"
					},
					{
						"q": "下面每一对词语中，哪个词语更合你心意",
						"a": "文静",
						"b": "爱合群",
						"ia": "qqpx",
						"ib": "kPlU"
					},
					{
						"q": "下面每一对词语中，哪个词语更合你心意",
						"a": "具分析力",
						"b": "多愁善感",
						"ia": "XGWk",
						"ib": "jpkt"
					}
				],
				[{
						"q": "当你有一份特别的任务，你会喜欢",
						"a": "开始前小心组织计划",
						"b": "边做边须做什么",
						"ia": "e0d8",
						"ib": "p6pS"
					},
					{
						"q": "下面每一对词语中，哪个词语更合你心意",
						"a": "意念",
						"b": "实况",
						"ia": "jkk8",
						"ib": "tSuH"
					},
					{
						"q": "和一群人在一起，你通常会选",
						"a": "跟你很熟悉的个别人谈话",
						"b": "参与大伙的谈",
						"ia": "wYvP",
						"ib": "1KF"
					},
					{
						"q": "你宁愿替哪一类上司（或者老师）工作？",
						"a": "天性淳良，但常常前后不一的",
						"b": "言词尖锐但永远合乎逻辑的 ",
						"ia": "372b",
						"ib": "bxaP"
					}
				]



			]
			this.$u.randomArray(this.list)
			for (let i = 0; i < this.list.length; i++) {
				this.$u.randomArray(this.list[i])
			}
			// uni.request({
			//   url: 'http://apis.juhe.cn/fapig/character_test/questions',
			//   header: this.header,
			//   data: this.data,
			//   method: 'get',
			//   success: function(res) {
			// 		console.log(res.data);
			//   },

			// })
		},
		data() {
			return {
				text1: '所有注册完成的均为动联游客，通过测试即可进行活动发布，评论功能',
				index: 0,
				header: {
					"Content-Type": "application/x-www-form-urlencoded"
				},
				data: {
					key: '27a8fa03e3713cfda816163a0d94e58d'
				},
				list: [],

			}
		},
		methods: {
			checked(a, y, x) {
				this.$set(this.list[x][y], 'as', a)
				this.$set(this.list[x][y], 'checked', true)
				if (a == this.list[x][y].a) {
					this.$set(this.list[x][y], 'checkeda', true)
					this.$set(this.list[x][y], 'checkedb', false)
				} else if (a == this.list[x][y].b) {
					this.$set(this.list[x][y], 'checkeda', false)
					this.$set(this.list[x][y], 'checkedb', true)
				}
			},
			tj() {
				console.log(this.list);
				let pd = this.list.every(item => {
					return item.every(obj => {
						return obj.checked === true
					})
				})
				if (pd == true) {

					uni.navigateTo({
						url: '/pagesD/result/result'
					})
				} else {
					this.$u.toast('还有题目未答完！')
				}
			},
			change(n) {
				if (n == 0) {
					this.index = this.index - 1
				} else if (n == 1) {
					this.index = this.index + 1
				}
			},
			exit() {
				uni.navigateBack()
			}

		}
	}
</script>

<style lang="scss">
	page {
		background-image: url('https://pic.616pic.com/bg_w1180/00/20/59/oNrM6Tdcc9.jpg');
		background-repeat: no-repeat;
		background-size: cover;
		/* 可选，根据需要设置背景大小 */
		background-position: center center;
	}

	.checkbox {
		border-radius: 10rpx;
		padding: 5rpx;
		border: #1890FF 2rpx solid;
		background-color: rgba(0, 158, 255, 0.3);


	}

	.item {
		padding: 20rpx;
	}

	.footer {
		margin: 30rpx;
	}
</style>