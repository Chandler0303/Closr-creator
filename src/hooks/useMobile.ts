import { onMounted, onUnmounted, ref } from "vue";

export function useMobile() {
  const isMobile = ref(window.innerWidth <= 768);

  const onResize = () => {
    isMobile.value = window.innerWidth <= 768;
  };

  onMounted(() => window.addEventListener("resize", onResize));
  onUnmounted(() => window.removeEventListener("resize", onResize));

  return {
    isMobile,
  };
}
