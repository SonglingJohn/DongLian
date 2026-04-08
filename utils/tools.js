export function getIp() {
	return new Promise((resolve, reject) => {
		let history = uni.getStorageSync("history")
		if (history) {
			if (Date.now() - history.time > 1000 * 60 * 60) {
				shaxin().then(res => {
					resolve(res)
				}).catch(err => {
					reject(err)
				})
			} else {
				resolve(history.province)
			}

		} else {
			shaxin().then(res => {
				resolve(res)
			}).catch(err => {
				reject(err)
			})
		}
	})

}

function shaxin() {
	return new Promise((resolve, reject) => {
		uni.request({
			url: 'https://restapi.amap.com/v3/ip?key=cfbcdd663c8c4e6c050dc25b3af821ef',
			success: (res) => {
				console.log('ssss');
				let str = ""
				if (typeof(res.data.province) == 'string') {
					str = res.data.province
				} else {
					str = '未知'
				}
				resolve(str)
				let obj = {
					province: str,
					time: Date.now()
				}
				uni.setStorageSync("history", obj)

			},
			fail: (err) => {
				reject(err)
			}

		})
	})

}