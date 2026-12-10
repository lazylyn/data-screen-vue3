<script setup lang="ts">
import { computed } from 'vue'
import { withAlpha } from '../../shared/color'
import type { ProfilePopupProps } from './types'

defineOptions({ name: 'DvProfilePopup' })

const props = withDefaults(defineProps<ProfilePopupProps>(), {
  name: '张嘉译',
  role: '电气工程师',
  description: '天氧圈用来表示某一个区域，在某一天某时间段内的天气情况。',
  avatar: '',
  tags: () => ['在岗', '工程师'],
  color: '#00c2ff',
  closable: true,
})

const emit = defineEmits<{ (event: 'close'): void }>()

const rootStyle = computed<Record<string, string>>(() => ({
  '--dv-profile-color': props.color,
  '--dv-profile-soft': withAlpha(props.color, 0.14),
  '--dv-profile-line': withAlpha(props.color, 0.45),
  '--dv-profile-glow': withAlpha(props.color, 0.35),
}))

const initial = computed(() => props.name.slice(0, 1))
</script>

<template>
  <div class="dv-profile-popup" :style="rootStyle">
    <header class="dv-profile-popup__head">
      <span class="dv-profile-popup__mark" />
      <h4>人员信息</h4>
      <button v-if="closable" type="button" class="dv-profile-popup__close" aria-label="关闭" @click="emit('close')">×</button>
    </header>

    <div class="dv-profile-popup__body">
      <div class="dv-profile-popup__avatar">
        <img v-if="avatar" :src="avatar" :alt="name" />
        <span v-else>{{ initial }}</span>
      </div>

      <div class="dv-profile-popup__info">
        <strong>{{ name }}</strong>
        <span class="dv-profile-popup__role">{{ role }}</span>
        <p>{{ description }}</p>
        <div v-if="tags.length" class="dv-profile-popup__tags">
          <span v-for="tag in tags" :key="tag">{{ tag }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dv-profile-popup {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 380px;
  overflow: hidden;
  background:
    radial-gradient(circle at 0 0, var(--dv-profile-soft), transparent 55%),
    rgba(4, 14, 28, 0.96);
  border: 1px solid var(--dv-profile-line);
  box-shadow:
    0 0 22px -6px var(--dv-profile-glow),
    inset 0 0 20px rgba(0, 0, 0, 0.3);
}

.dv-profile-popup__head {
  display: flex;
  gap: 8px;
  align-items: center;
  height: 38px;
  padding: 0 12px;
  border-bottom: 1px solid var(--dv-profile-soft);
}

.dv-profile-popup__mark {
  width: 3px;
  height: 14px;
  background: var(--dv-profile-color);
  box-shadow: 0 0 6px var(--dv-profile-glow);
}

.dv-profile-popup__head h4 {
  flex: 1;
  margin: 0;
  font-size: 13px;
  color: var(--dv-profile-color);
  letter-spacing: 0.08em;
}

.dv-profile-popup__close {
  width: 20px;
  height: 20px;
  padding: 0;
  font-size: 15px;
  color: rgba(216, 243, 255, 0.55);
  cursor: pointer;
  background: transparent;
  border: none;
}

.dv-profile-popup__body {
  display: flex;
  gap: 14px;
  padding: 16px;
}

.dv-profile-popup__avatar {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 72px;
  height: 88px;
  overflow: hidden;
  font-size: 26px;
  font-weight: 600;
  color: var(--dv-profile-color);
  background: linear-gradient(180deg, var(--dv-profile-soft), rgba(0, 0, 0, 0.3));
  border: 1px solid var(--dv-profile-line);
  border-radius: 4px;
}

.dv-profile-popup__avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.dv-profile-popup__info {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.dv-profile-popup__info strong {
  font-size: 16px;
  color: #eafcff;
  letter-spacing: 0.06em;
}

.dv-profile-popup__role {
  font-size: 11px;
  color: var(--dv-profile-color);
}

.dv-profile-popup__info p {
  margin: 4px 0 0;
  font-size: 11.5px;
  line-height: 1.7;
  color: rgba(216, 243, 255, 0.6);
}

.dv-profile-popup__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 6px;
}

.dv-profile-popup__tags span {
  padding: 1px 8px;
  font-size: 10px;
  color: var(--dv-profile-color);
  background: var(--dv-profile-soft);
  border: 1px solid var(--dv-profile-line);
  border-radius: 999px;
}
</style>
