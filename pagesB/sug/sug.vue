<template>
  <view class="feedback-container">
    <u-form :model="form" ref="uForm">
      <u-form-item label="联系方式" prop="contact_info" required>
        <u--input v-model="form.contact_info" placeholder="电话 / 邮箱 / 微信" />
      </u-form-item>

      <u-form-item label="反馈内容" prop="content" required>
        <u--textarea v-model="form.content" placeholder="请详细描述你的问题或建议" />
      </u-form-item>

      <u-form-item label="上传图片">
        <u-upload
          :fileList="fileList"
          :maxCount="3"
          @afterRead="afterRead"
          @delete="onDelete"
          name="images"
        />
      </u-form-item>

      <u-button type="primary" text="提交反馈" @click="submitFeedback" />
    </u-form>
  </view>
</template>
<script>
export default {
  data() {
    return {
      form: {
        contact_info: '',
        content: '',
        images: [] // 保存图片 URL
      },
      fileList: [] // 组件显示的文件列表
    };
  },
  methods: {
    // 选择图片后上传
    async afterRead(event) {
      const { file } = event;
      uni.showLoading({ title: '上传中' });

      const uploadRes = await uniCloud.uploadFile({
        filePath: file.url,
        cloudPath: `feedback/${Date.now()}-${Math.floor(Math.random() * 1000)}.jpg`
      });

      uni.hideLoading();

      this.fileList.push({ url: uploadRes.fileID });
      this.form.images.push(uploadRes.fileID);
    },

    // 删除图片
    onDelete(event) {
      const index = event.index;
      this.fileList.splice(index, 1);
      this.form.images.splice(index, 1);
    },

    // 提交表单
    async submitFeedback() {
      if (!this.form.contact_info || !this.form.content) {
        return uni.showToast({ title: '请填写必填项', icon: 'none' });
      }

      uni.showLoading({ title: '提交中' });

      try {
        await uniCloud.database().collection('advice').add({
          contact_info: this.form.contact_info,
          images: this.form.images,
          content: this.form.content
        });

        uni.hideLoading();
        uni.showToast({ title: '提交成功' });
        this.resetForm();
		setTimeout(() => {
		        uni.navigateBack({
		          delta: 1 // 返回上一级页面（默认值，可省略）
		        });
		      }, 1500)
		
      } catch (e) {
        uni.hideLoading();
        uni.showToast({ title: '提交失败', icon: 'none' });
        console.error('提交失败', e);
      }
    },

    resetForm() {
      this.form = {
        contact_info: '',
        content: '',
        images: []
      };
      this.fileList = [];
    }
  }
};
</script>
<style scoped>
.feedback-container {
  padding: 20rpx;
}
</style>
