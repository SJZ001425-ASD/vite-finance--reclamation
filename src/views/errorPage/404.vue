<template>
  <div class="not-found-container">
    <div class="not-found-content">
      <!-- 404数字动画 -->
      <div class="number-container">
        <span class="number">4</span>
        <div class="circle">
          <div class="inner-circle"></div>
        </div>
        <span class="number">4</span>
      </div>

      <!-- 错误信息 -->
      <h1 class="title">页面未找到</h1>
      <p class="description">抱歉，您访问的页面不存在或已被移除</p>

      <!-- 操作按钮 -->
      <div class="actions">
        <el-button
          type="primary"
          size="large"
          @click="handleGoBack"
          icon="ArrowLeft"
        >
          返回上一页
        </el-button>
        <el-button size="large" @click="handleGoHome" icon="HomeFilled">
          返回首页
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import { useConfigStore } from "@/store/configuration.js";

const router = useRouter();

const configStore = useConfigStore();

// 返回上一页
const handleGoBack = () => {
  // router.back();
  configStore.goBackToPrevMenu();
};

// 返回首页
const handleGoHome = () => {
  configStore.updateMenuRoute("/dashboard");
  router.push("/dashboard");
};
</script>

<style scoped lang="scss">
.not-found-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f5f7fa;
  padding: 1.25rem;
}

.not-found-content {
  text-align: center;
  max-width: 37.5rem;
  width: 100%;
}

.number-container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1.25rem;
  margin-bottom: 1.875rem;
  position: relative;

  .number {
    font-size: 7.5rem;
    font-weight: 700;
    color: #409eff;
    text-shadow: 0 0.125rem 0.625rem rgba(64, 158, 255, 0.2);
    position: relative;
    z-index: 2;
  }

  .circle {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    background-color: rgba(64, 158, 255, 0.1);
    position: relative;
    animation: pulse 2s infinite;

    .inner-circle {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 80px;
      height: 80px;
      border-radius: 50%;
      background-color: rgba(64, 158, 255, 0.2);
    }
  }
}

.title {
  font-size: 32px;
  color: #303133;
  margin-bottom: 16px;
  font-weight: 600;
}

.description {
  font-size: 16px;
  color: #606266;
  margin-bottom: 30px;
  line-height: 1.5;
  max-width: 400px;
  margin-left: auto;
  margin-right: auto;
}

.actions {
  display: flex;
  gap: 16px;
  justify-content: center;
}

// 动画效果
@keyframes pulse {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.05);
    opacity: 0.8;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

// 响应式调整
@media (max-width: 768px) {
  .number-container {
    .number {
      font-size: 80px;
    }
    .circle {
      width: 80px;
      height: 80px;

      .inner-circle {
        width: 50px;
        height: 50px;
      }
    }
  }

  .title {
    font-size: 24px;
  }

  .actions {
    flex-direction: column;
    align-items: center;
  }
}
</style>
