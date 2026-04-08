<template>
	<view>
		<view class="" style="height: 50rpx;">
			
		</view>
		<view class="u-type-warning u-text-center">
			<view class="u-w" style="color: #ffd04a;font-size: 90rpx;">
				420
			</view>
		<u-tag text="提升曝光度" style="margin-left: 10rpx;" size="mini" mode="dark"></u-tag>
		</view>
		<view class="u-text-center" style="margin-bottom: 50rpx;">
			<u-tabs :list="lists" :is-scroll="false" @click="change"></u-tabs>
		</view>
		<view v-if="current==0">
			<view  style="margin: 20rpx;">
			<view class="u-w" style="font-size:34rpx">分数详情</view>
			</view>
			 <view class="charts-box" style="margin: 20px;">
			    <qiun-data-charts 
			      type="ring"
			      :opts="opts"
			      :chartData="chartData"
			    />
			  </view>
			  <view class="">
			  	<u-gap height="20" bg-color="#e8e8e8"></u-gap>
			  </view>
			  <view style="margin: 20rpx;">
			  	<view class="u-w" style="font-size:34rpx">分数详情</view>
			  </view>
			 <view class="charts-box" >
			     <qiun-data-charts 
					 style="margin: 20px;"
			       type="radar"
			       :opts="optss"
			       :chartData="chartDatas"
			     />
			   </view>
		</view>
		  <view class="" v-if="current==1">
		  	<view  style="margin:20rpx">
		  		<view class="u-w" style="font-size:34rpx" >我的活动频率</view>
		  	</view>
			<view class="charts-box">
			    <qiun-data-charts 
			      type="line"
			      :opts="opts2"
			      :chartData="chartData2"
			    />
			  </view>
			  <view class="">
			  	<u-gap height="20" bg-color="#e8e8e8"></u-gap>
			  </view>
			  <view  style="margin:20rpx">
			  	<view class="u-w" style="font-size:34rpx" >我的目标图</view>
			  </view>
			   <view class="charts-box">
			      <qiun-data-charts 
			        type="column"
			        :opts="opts4"
			        :chartData="chartData4"
			      />
			    </view>
		  </view>
		  
	</view>
</template>

<script>
	export default {
		onLoad(e) {
			let score=e.score
		this.score=score
		},
	  data() {
	    return {
				
			current:0,
			lists:[
				{name:'个人'},
				{name:'活动'},
			],
			  chartData4: {},
			      //您可以通过修改 config-ucharts.js 文件中下标为 ['column'] 的节点来配置全局默认参数，如都是默认参数，此处可以不传 opts 。实际应用过程中 opts 只需传入与全局默认参数中不一致的【某一个属性】即可实现同类型的图表显示不同的样式，达到页面简洁的需求。
			      opts4: {
			        color: ["#FAC858","#EE6666","#FAC858","#EE6666","#73C0DE","#3CA272","#FC8452","#9A60B4","#ea7ccc"],
			        padding: [15,15,0,5],
			        enableScroll: false,
			        legend: {},
			        xAxis: {
			          disableGrid: true
			        },
			        yAxis: {
			          data: [
			            {
			              min: 0
			            }
			          ]
			        },
			        extra: {
			          column: {
			            type: "group",
			            width: 10,
			            activeBgColor: "#000000",
			            activeBgOpacity: 0.08,
			            linearType: "custom",
			            seriesGap: 5,
			            linearOpacity: 0.5,
			            barBorderCircle: true,
			            customColor: [
			              "#FA7D8D",
			              "#EB88E2"
			            ]
			          }
			        }
			      },
			chartData2: {},
			      //您可以通过修改 config-ucharts.js 文件中下标为 ['line'] 的节点来配置全局默认参数，如都是默认参数，此处可以不传 opts 。实际应用过程中 opts 只需传入与全局默认参数中不一致的【某一个属性】即可实现同类型的图表显示不同的样式，达到页面简洁的需求。
			      opts2: {
			        color: ["#1890FF","#91CB74","#FAC858","#EE6666","#73C0DE","#3CA272","#FC8452","#9A60B4","#ea7ccc"],
			        padding: [15,10,0,15],
			        dataLabel: false,
			        dataPointShape: false,
			        enableScroll: false,
			        legend: {},
			        xAxis: {
			          disableGrid: true
			        },
			        yAxis: {
			          gridType: "dash",
			          dashLength: 2,
			          data: [
			            {
			              min: 0,
			              max: 150
			            }
			          ]
			        },
			        extra: {
			          line: {
			            type: "curve",
			            width: 2,
			            activeType: "hollow",
			            linearType: "custom",
			            onShadow: true,
			            animation: "horizontal"
			          }
			        }
			      },
			    
	      chartData: {},
	      //您可以通过修改 config-ucharts.js 文件中下标为 ['ring'] 的节点来配置全局默认参数，如都是默认参数，此处可以不传 opts 。实际应用过程中 opts 只需传入与全局默认参数中不一致的【某一个属性】即可实现同类型的图表显示不同的样式，达到页面简洁的需求。
	      opts: {
	        rotate: false,
	        rotateLock: false,
	        color: ["#1890FF","#91CB74","#FAC858","#EE6666","#73C0DE","#3CA272","#FC8452","#9A60B4","#ea7ccc"],
	        padding: [5,5,5,5],
	        dataLabel: true,
	        enableScroll: false,
	        legend: {
	          show: true,
	          position: "right",
	          lineHeight: 25
	        },
	        title: {
	          name: "分数",
	          fontSize: 15,
	          color: "#666666"
	        },
	        subtitle: {
	          name: "100分",
	          fontSize: 15,
	          color: "#7cb5ec"
	        },
	        extra: {
	          ring: {
	            ringWidth: 50,
	            activeOpacity: 0.5,
	            activeRadius: 10,
	            offsetAngle: 0,
	            labelWidth: 15,
	            border: false,
	            borderWidth: 3,
	            borderColor: "#FFFFFF"
	          }
	        }
	      },
		   chartDatas: {},
		        //您可以通过修改 config-ucharts.js 文件中下标为 ['radar'] 的节点来配置全局默认参数，如都是默认参数，此处可以不传 opts 。实际应用过程中 opts 只需传入与全局默认参数中不一致的【某一个属性】即可实现同类型的图表显示不同的样式，达到页面简洁的需求。
		        optss: {
		          color: ["#1890FF","#91CB74","#FAC858","#EE6666","#73C0DE","#3CA272","#FC8452","#9A60B4","#ea7ccc"],
		          padding: [5,5,5,5],
		          dataLabel: false,
		          enableScroll: false,
		          legend: {
		            show: true,
		            position: "right",
		            lineHeight: 20
		          },
		          extra: {
		            radar: {
		              gridType: "circle",
		              gridColor: "#CCCCCC",
		              gridCount: 3,
		              opacity: 0.2,
		              max: 200,
		              labelShow: true
		            }
		          }
		        }
		  
		  
	    };
		
	  },
	  onReady() {
	    this.getServerData();
		 this.getServerDatas();
		 this.getServerData2();
		 this.getServerData4();
	  },
	  methods: {
		  getServerData4() {
		        //模拟从服务器获取数据时的延时
		        setTimeout(() => {
		          //模拟服务器返回数据，如果数据格式和标准格式不同，需自行按下面的格式拼接
		          let res = {
		              categories: ["2018","2019","2020","2021","2022","2023"],
		              series: [
		                {
		                  name: "目标值",
		                  data: [35,36,31,33,13,34]
		                },
		                {
		                  name: "完成量",
		                  data: [18,27,21,24,6,28]
		                }
		              ]
		            };
		          this.chartData4 = JSON.parse(JSON.stringify(res));
		        }, 500);
		      },
		  change(e){
			  this.current=e.index
				
		  },
		   getServerData2() {
		        //模拟从服务器获取数据时的延时
		        setTimeout(() => {
		          //模拟服务器返回数据，如果数据格式和标准格式不同，需自行按下面的格式拼接
		          let res = {
		              categories: ["2018","2019","2020","2021","2022","2023"],
		              series: [
		                {
		                  name: "本周",
		                  linearColor: [
		                    [
		                      0,
		                      "#1890FF"
		                    ],
		                    [
		                      0.25,
		                      "#00B5FF"
		                    ],
		                    [
		                      0.5,
		                      "#00D1ED"
		                    ],
		                    [
		                      0.75,
		                      "#00E6BB"
		                    ],
		                    [
		                      1,
		                      "#90F489"
		                    ]
		                  ],
		                  setShadow: [
		                    3,
		                    8,
		                    10,
		                    "#1890FF"
		                  ],
		                  data: [15,45,15,45,15,45]
		                },
		                {
		                  name: "昨天",
		                  data: [55,85,55,85,55,85]
		                },
		                {
		                  name: "今天",
		                  linearColor: [
		                    [
		                      0,
		                      "#FAC858"
		                    ],
		                    [
		                      0.33,
		                      "#FFC371"
		                    ],
		                    [
		                      0.66,
		                      "#FFC2B2"
		                    ],
		                    [
		                      1,
		                      "#FA7D8D"
		                    ]
		                  ],
		                  setShadow: [
		                    3,
		                    8,
		                    10,
		                    "#FC8452"
		                  ],
		                  data: [95,125,95,125,95,125]
		                }
		              ]
		            };
		          this.chartData2 = JSON.parse(JSON.stringify(res));
		        }, 500);
		      },
	    getServerData() {
	      //模拟从服务器获取数据时的延时
	      setTimeout(() => {
	        //模拟服务器返回数据，如果数据格式和标准格式不同，需自行按下面的格式拼接
	        let res = {
	            series: [
	              {
	                data: [{"name":"感觉","value":20},{"name":"知觉","value":20},{"name":"记忆","value":20},{"name":"想象","value":20},{"name":"思维","value":20}]
	              }
	            ]
	          };
	        this.chartData = JSON.parse(JSON.stringify(res));
	      }, 200);
	    },
		getServerDatas() {
		      //模拟从服务器获取数据时的延时
		      setTimeout(() => {
		        //模拟服务器返回数据，如果数据格式和标准格式不同，需自行按下面的格式拼接
		        let res = {
		            categories: ["维度1","维度2","维度3","维度4","维度5","维度6"],
		            series: [
		              {
		                name: "成交量1",
		                data: [90,110,165,195,187,172]
		              },
		              {
		                name: "成交量2",
		                data: [190,210,105,35,27,102]
		              }
		            ]
		          };
		        this.chartDatas = JSON.parse(JSON.stringify(res));
		      }, 500);
		    },
		
		
		
	  }
	};
	</script>
	
	<style scoped>
	  /* 请根据实际需求修改父元素尺寸，组件自动识别宽高 */
	  .charts-box {
	    width: 90%;
	    height: 90%;
	  }
	</style>s