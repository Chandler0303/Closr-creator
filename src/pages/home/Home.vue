<script setup lang="ts">
import { ref, reactive, watch } from 'vue';
import { Plus, CircleCloseFilled } from '@element-plus/icons-vue';
import tkPng from '@/assets/img/tk.png';
import insPng from '@/assets/img/ins.png';
import xPng from '@/assets/img/x.png';
import ytbPng from '@/assets/img/ytb.png';
import linkPng from '@/assets/img/link.png';
import { ElMessage } from 'element-plus';
import HeaderMobile from '../../components/mobile/headerMobile.vue';
import { useMobile } from '../../hooks/useMobile';

interface LinksInput {
  label: string
  img: string
  size: string
  regex: RegExp
  value: string
  isBind?: boolean
  inputVal?: string
}
const { isMobile } = useMobile()
const drawer = ref(false)
const form = reactive({
  url: '',
  username: '',
  aboutMe: '',
  imageUrl: '',
  backUrl: '',
});
const tags = ref([{
  label: '🤖 Health maintenance',
  value: 'health_maintenance'
}, {
  label: '🍚 Food travel',
  value: 'food_travel'
}, {
  label: '🎯 Art design',
  value: 'art_design'
}, {
  label: '🏀 Sport',
  value: 'sports'
}, {
  label: '🎹 Travel',
  value: 'travel'
}]);

const linksList = ref([{
  label: '',
  img: insPng,
  size: 'normal-img',
  regex: /^https?:\/\/(www\.)?instagram\.com\/(p|reel|tv|stories|explore|[^\/]+)\/?([a-zA-Z0-9._-]+)?\/?$/i,
  value: 'ins'
}, {
  label: '',
  img: tkPng,
  size: 'tk-img',
  regex: /^https?:\/\/(www\.)?tiktok\.com\/(@[\w.-]+\/video\/\d+|[^\/]+)?\/?$/i,
  value: 'tk'
}, {
  label: '',
  img: ytbPng,
  size: 'normal-img',
  regex: /^https?:\/\/(www\.)?(youtube\.com\/(watch\?v=[\w-]+|c\/[\w-]+|channel\/[\w-]+)|youtu\.be\/[\w-]+)\/?$/i,
  value: 'ytb'
}, {
  label: '',
  img: xPng,
  size: 'normal-img',
  regex: /^https?:\/\/(www\.)?twitter\.com\/([A-Za-z0-9_]+)(\/status\/\d+)?\/?$/i,
  value: 'x'
}, {
  label: '',
  img: linkPng,
  size: 'link-img',
  regex: /^(https?:\/\/)?([\w-]+\.)+[\w-]+(:\d+)?(\/[\w-./?%&=]*)?$/i,
  value: 'link'
}]);
const linksInputList = ref<LinksInput[]>([])

watch(() => isMobile.value, () => {
  if (!isMobile.value) {
    drawer.value = false
  }
})
const handleAvatarSuccess = (file: File) => {
  form.imageUrl = URL.createObjectURL(file);
  return false
};

const handleBackSuccess = (file: File) => {
  form.backUrl = URL.createObjectURL(file);
  return false
};
const addLinksInput = (item: LinksInput) => {
  linksInputList.value.push({
    ...item,
    value: item.value + linksInputList.value.length,
    isBind: false,
    inputVal: ""
  });
};

const bindLink = (item: LinksInput) => {
  if (item.inputVal && item.regex.test(item.inputVal)) {
    item.isBind = true;
    ElMessage({
      message: 'Bind successfully',
      type: 'success',
    });
  }
};
const previewOpen = () => {
  drawer.value = true
}
</script>
<template>
  <HeaderMobile title="Become a creator" @preview="previewOpen"></HeaderMobile>
  <div class="home-page">
    <div class="form-page">
      <h2>Become a creator</h2>
      <el-form :model="form" label-position="top">
        <div class="form-group border-left">
          <div class="sort-num">
            <span>1</span>
          </div>
          <el-form-item label="Chose your URL">
            <el-input placeholder="Closr.so/" v-model="form.url"></el-input>
          </el-form-item>
        </div>
        <div class="form-group border-left">
          <div class="sort-num">
            <span>2</span>
          </div>
          <el-form-item label="Username">
            <el-input placeholder="Please Enter" v-model="form.username" maxlength="72"></el-input>
          </el-form-item>
        </div>
        <div class="form-group border-left">
          <div class="sort-num">
            <span>3</span>
          </div>
          <el-form-item label="Profile Background">
            <div class="upload-group">
              <el-upload class="avatar-uploader" :show-file-list="false" :before-upload="handleAvatarSuccess">
                <img v-if="form.imageUrl" :src="form.imageUrl" class="avatar" />
                <el-icon v-else class="avatar-uploader-icon">
                  <Plus />
                </el-icon>
              </el-upload>
              <el-upload class="back-uploader" :show-file-list="false" :before-upload="handleBackSuccess">
                <img v-if="form.backUrl" :src="form.backUrl" class="avatar" />
                <el-icon v-else class="avatar-uploader-icon">
                  <Plus />
                </el-icon>
              </el-upload>
            </div>
          </el-form-item>
        </div>
        <div class="form-group border-left">
          <div class="sort-num">
            <span>4</span>
          </div>
          <el-form-item label="About me">
            <el-input class="about-me" v-model="form.aboutMe" placeholder="Please Enter" show-word-limit type="textarea"
              maxlength="500"></el-input>
          </el-form-item>
        </div>
        <div class="form-group">
          <div class="sort-num">
            <span>5</span>
          </div>
          <el-form-item label="Social Media">

            <div class="link-list">
              <div v-for="item in linksList" :key="item.value" @click="addLinksInput(item)" class="link-item">
                <img :src="item.img" :alt="item.value" :class="item.size" />
              </div>
            </div>
            <div class="link-input-list link-list">
              <div v-for="item in linksInputList" :key="item.value" class="input-item">
                <div class="link-item">
                  <img :src="item.img" :alt="item.value" :class="item.size" />
                </div>
                <el-input v-model="item.inputVal" :readonly="item.isBind" placeholder="Please Enter The Link" clearable
                  :clear-icon="CircleCloseFilled"></el-input>
                <div class="btn">

                  <div v-if="item.isBind" class="delete-btn"
                    @click="linksInputList = linksInputList.filter(i => i.value !== item.value)">
                    <img src="@/assets/img/del.png" alt="delete" />
                  </div>
                  <div v-else class="confirm-btn" :class="{ 'disabled': !item.regex.test(item.inputVal || '') }"
                    @click="bindLink(item)"
                    :style="{ pointerEvents: item.inputVal && item.regex.test(item.inputVal) ? 'auto' : 'none' }">
                    <span>Confirm</span>
                  </div>
                </div>
              </div>
            </div>
            <span v-if="linksInputList.some(item => !item.isBind && item.inputVal && !item.regex.test(item.inputVal))"
              class="error-message">This URL isn't available.Please try another.</span>

          </el-form-item>
        </div>
        <div class="form-group">
          <div class="sort-num">
            <span>6</span>
          </div>
          <el-form-item label="Tags">
            <div class="tags">
              <span v-for="item in tags" :key="item.value">{{ item.label }}</span>
            </div>
          </el-form-item>
        </div>
        <el-form-item>
          <el-button class="continue-btn" round type="primary">Continue</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="preview-page">
      <div class="back-img">
        <img v-if="form.backUrl" :src="form.backUrl" alt="backImg" />
      </div>
      <div class="info">
        <div class="avatar-content">
          <div class="avatar">
            <img v-if="form.imageUrl" :src="form.imageUrl" alt="avatar" />
            <img class="g-png" src="@/assets/img/g.png"></img>
          </div>
          <h2>{{ form.username || 'Please Enter' }}</h2>
        </div>
        <div class="about">
          <h3>About Me</h3>
          <p>{{ form.aboutMe || 'Please Enter' }}</p>
        </div>
      </div>
    </div>

    <el-drawer class="drawer" v-model="drawer" title="I am the title" direction="btt" :with-header="false">
      <div class="mobile-preview-page">
        <div class="back-img">
          <img v-if="form.backUrl" :src="form.backUrl" alt="backImg" />
          <div class="close-btn" @click="drawer = false">
            <span>Exit preview</span>
          </div>
        </div>
        <div class="info">
          <div class="avatar-content">
            <div class="avatar">
              <img v-if="form.imageUrl" :src="form.imageUrl" alt="avatar" />
              <img class="g-png" src="@/assets/img/g.png"></img>
            </div>
            <h2>{{ form.username || 'Please Enter' }}</h2>
          </div>
          <div class="about">
            <h3>About Me</h3>
            <p>{{ form.aboutMe || 'Please Enter' }}</p>
          </div>
        </div>
      </div>
    </el-drawer>
  </div>

</template>

<style scoped lang="scss">
.home-page {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  overflow-x: auto;
  min-width: 1000px;

  .form-page {
    padding: 16px;
    background-color: #fff;
    border-radius: 20px;
    width: 65%;

    h2 {
      font-size: 24px;
      margin-bottom: 16px;
    }

    .el-form {
      padding-left: 14px;
    }

    :deep(.el-form-item__label) {
      color: #1F1F1F;
      font-size: 20px;
      font-weight: bold;
    }

    :deep(.el-input__wrapper) {
      background-color: #FAFAFA;
      box-shadow: none;
      border-radius: 12px;
      height: 48px;
    }

    :deep(.el-input__inner) {
      font-size: 14px;
    }

    .border-left {
      border-left: 1px dashed #ccc;
    }

    .form-group {
      position: relative;
      padding-left: 30px;

      .el-form-item {
        width: 100%;
        display: inline-block
      }

      .upload-group {
        display: flex;

      }

      .avatar-uploader,
      .back-uploader {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 120px;
        height: 120px;
        border: 1px dashed #EAEAEA;
        border-radius: 12px;
        cursor: pointer;
        :deep(.el-upload){
          width: 100%;
          height: 100%;
        }
        .el-icon {
          font-size: 20px;
          color: #BFBFBF;

        }
      }

      .back-uploader {
        width: 364px;
        margin-left: 30px;
      }




      .sort-num {
        position: absolute;
        display: flex;
        justify-content: center;
        align-items: center;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background-color: #FAFAFA;
        border: 1px solid #979797;
        left: -14px;
        font-size: 16px;
      }
    }

    .about-me {
      height: 120px;
      resize: none;

      :deep(.el-textarea__inner) {
        background-color: #FAFAFA;
        box-shadow: none;
        border-radius: 12px;
        height: 120px;
        resize: none;
      }

      :deep(.el-input__count) {
        font-size: 12px;
        color: #A6A6A6;
        background-color: #FAFAFA;
      }
    }

    .link-list {
      width: 100%;
      display: flex;
      margin-top: 10px;

      .link-item {
        flex-shrink: 0;
        width: 44px;
        height: 44px;
        border-radius: 50%;
        display: flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        background-color: #FAFAFA;
        margin-right: 10px;
      }

      .normal-img {
        width: 28px;
        height: 28px;
      }

      .tk-img {
        width: 42px;
        height: 42px;
      }

      .link-img {
        width: 14px;
        height: 14px;
      }
    }

    .link-input-list {
      flex-direction: column;
      .link-item{
        border-radius: 12px;
      }
      .input-item {
        display: flex;
        align-items: center;
        margin-bottom: 10px;
        height: 42px;

        :deep(.el-input__clear svg path) {
          fill: #FF4D4D;
        }

        :deep(.el-input__clear) {
          font-size: 16px;
        }

      }

      .btn {
        width: 81px;
        height: 100%;
        margin-left: 10px;
        flex-shrink: 0;

        .confirm-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #E7E7E7;
          width: 100%;
          height: 100%;
          cursor: pointer;
          border-radius: 12px;
        }

        .disabled {
          cursor: not-allowed;

          span {
            color: #A6A6A6;
          }
        }

        .delete-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #E7E7E7;
          border-radius: 12px;
          width: 42px;
          height: 100%;
          cursor: pointer;

          img {
            width: 14px;
            height: 14px;
          }
        }
      }
    }

    .error-message {
      color: #FF4D4D;
      font-size: 14px;
    }

    .tags {
      margin-top: 10px;

      span {
        display: inline-block;
        background-color: #FAFAFA;
        border-radius: 8px;
        padding: 4px 12px;
        margin-right: 8px;
        margin-bottom: 8px;
        font-size: 14px;
        cursor: pointer;
      }
    }

    .continue-btn {
      width: 160px;
      height: 41px;
      margin-left: 30px;
      background-color: #3478FF;

      :deep(span) {
        font-size: 14px;
        color: white;
      }
    }
  }

  .preview-page {
    margin-left: 10px;
    background-color: #fff;
    border-radius: 20px;
    width: 35%;
    overflow: hidden;
    flex-shrink: 0;

    .back-img {
      width: 100%;
      height: 120px;
      background-color: #3478FF;

      img {
        width: 100%;
        height: 100%;
      }
    }

    .avatar-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-top: -70px;

      .avatar {
        width: 140px;
        height: 140px;
        border-radius: 12px;
        overflow: hidden;
        position: relative;
        background-color: #FAFAFA;

        img {
          width: 100%;
          height: 100%;
        }

        .g-png {
          position: absolute;
          bottom: 0;
          right: 0;
          width: 32px;
          height: 32px;
        }
      }

      h2 {
        margin-top: 8px;
        font-size: 26px;
        max-width: 280px;
        word-break: break-all;
      }
    }

    .about {
      padding: 16px;

      h3 {
        font-size: 24px;
      }

      p {
        color: #808080;
        font-size: 16px;
        word-break: break-all;
      }
    }
  }
}

/* 移动端重写 */
@media (max-width: 768px) {
  .home-page {
    min-width: auto;
    padding-top: 3rem;
    overflow: auto;
    height: 100%;

    .form-page {
      padding: 0.6rem;
      border-radius: 0.6rem;
      width: 100%;

      h2 {
        display: none;
      }

      .el-form {
        padding-left: 0;
      }

      :deep(.el-form-item__label) {
        font-size: 1.1rem;
        padding-left: 1.5rem;
        line-height: 1.2rem;
      }

      :deep(.el-input__wrapper) {
        box-shadow: none;
        border-radius: 0.6rem;
        height: 2.8rem;
      }

      :deep(.el-input__inner) {
        font-size: 0.9rem;
      }

      .border-left {
        border-left: none;
      }

      .form-group {
        position: relative;
        padding-left: 0;

        .avatar-uploader,
        .back-uploader {
          width: 6rem;
          height: 6rem;
          border-radius: 0.6rem;

          .el-icon {
            font-size: 1rem;
          }
        }

        .back-uploader {
          width: 12rem;
          margin-left: 0.6rem;
        }

        .sort-num {
          width: 1.2rem;
          height: 1.2rem;
          left: 0;
          top: 0rem;
          font-size: 0.6rem;
        }
      }

      .about-me {
        height: 6rem;
        resize: none;

        :deep(.el-textarea__inner) {
          border-radius: 0.6rem;
          height: 6rem;
          font-size: 0.9rem;
        }

        :deep(.el-input__count) {
          font-size: 0.7rem;
        }
      }

      .link-list {
        
        .link-item {
          width: 2.4rem;
          height: 2.4rem;
          margin-right: 0.5rem;
        }

        .normal-img {
          width: 1.6rem;
          height: 1.6rem;
        }

        .tk-img {
          width: 2.2rem;
          height: 2.2rem;
        }

        .link-img {
          width: 1rem;
          height: 1rem;
        }
      }

      .link-input-list {
        margin-top: 0.5rem;
        .link-item{
          border-radius: 0.6rem;
        }
        .input-item {
          margin-bottom: 0.5rem;
          height: 2.5rem;
          :deep(.el-input__wrapper) {
            
            height: 2.5rem;
          }
          :deep(.el-input__clear) {
            font-size: 1rem;
          }

        }

        .btn {
          width: 4rem;
          margin-left: 0.5rem;
          height: 100%;
          .confirm-btn {
            border-radius: 0.6rem;
            font-size: 0.9rem;
          }

          .delete-btn {
            border-radius: 0.6rem;
            width: 1.8rem;
            height: 100%;
            img {
              width: 1rem;
              height: 1rem;
            }
          }
        }
      }

      .error-message {
        font-size: 0.8rem;
      }

      .tags {
        margin-top: 0.5rem;

        span {
          border-radius: 0.6rem;
          padding: 0.3rem 0.6rem;
          margin-right: 0.5rem;
          margin-bottom: 0.5rem;
          font-size: 1rem;
        }
      }

      .continue-btn {
        width: 100%;
        height: 3rem;
        border-radius: 1.5rem;
        margin-left: 0;
        :deep(span) {
          font-size: 1.2rem;
          ;
        }
      }
    }

    .preview-page {
      display: none;
    }

    :deep(.drawer) {
      height: 70% !important;
      border-radius: 0.6rem 0.6rem 0 0;

      .el-drawer__body {
        padding: 0.2rem;
      }
    }

    .mobile-preview-page {
      background-color: #fff;
      border-radius: 0.6rem;
      width: 100%;
      overflow: hidden;

      .back-img {
        width: 100%;
        height: 8rem;
        background-color: #3478FF;
        position: relative;
        .close-btn{
          cursor: pointer;
          position: absolute;
          right: 0.8rem;
          top: 0.8rem;
          background: #FFFFFF33;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 6rem;
          height: 2rem;
          border-radius: 3rem;
          span{
            color: #fff;
            font-size: 0.8rem;
          }
        }

        img {
          width: 100%;
          height: 100%;
        }
      }

      .avatar-content {
        display: flex;
        flex-direction: column;
        align-items: center;
        margin-top: -5rem;

        .avatar {
          width: 8rem;
          height: 8rem;
          border-radius: 0.6rem;
          overflow: hidden;
          position: relative;
          background-color: #FAFAFA;

          img {
            width: 100%;
            height: 100%;
          }

          .g-png {
            position: absolute;
            bottom: 0;
            right: 0;
            width: 1.6rem;
            height: 1.6rem;
          }
        }

        h2 {
          margin-top: 0.2rem;
          font-size: 1.2rem;
          max-width: 20rem;
          word-break: break-all;
        }
      }

      .about {
        padding: 0.8rem;

        h3 {
          font-size: 1rem;
        }

        p {
          color: #808080;
          font-size: 0.8rem;
          word-break: break-all;
        }
      }
    }
  }
}
</style>