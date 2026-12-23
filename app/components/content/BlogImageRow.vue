<script setup lang="ts">
// 블로그 본문에서 이미지를 한 줄에 나란히 배치 (content 마크다운의 ::blog-image-row)
// - 세로형 사진을 자르지 않도록 원본 비율 유지 (블로그 기본 이미지는 width:100% + object-fit:cover)
// - 이미지에는 height 속성을 주지 않는다 (주면 인라인 height가 비율 유지를 깨뜨림)
const props = withDefaults(
  defineProps<{
    cols?: number
  }>(),
  { cols: 3 },
)

const gridStyle = computed(() => ({ gridTemplateColumns: `repeat(${props.cols}, minmax(0, 1fr))` }))
</script>

<template>
  <div
    class="blog-image-row grid items-start gap-2 my-4"
    :style="gridStyle"
  >
    <slot />
  </div>
</template>

<style scoped>
/* 마크다운이 이미지를 <p>로 감싸므로 p는 레이아웃에서 빼고 이미지를 그리드 칸으로 사용 */
.blog-image-row :deep(p) {
  display: contents;
}

/* 블로그 페이지의 기본 이미지 스타일(max-height·cover)을 덮어쓰기 위해 클래스를 겹쳐 우선순위를 높임 */
.blog-image-row.blog-image-row :deep(img) {
  width: 100%;
  height: auto;
  max-height: none;
  object-fit: contain;
  margin: 0;
}
</style>
