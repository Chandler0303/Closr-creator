<script lang="ts" setup>
import { useMobile } from '../../hooks/useMobile';
const props = defineProps<{
    title: string
}>()

const { isMobile } = useMobile()
const emits = defineEmits(["preview"])
const preview = () => {
    emits("preview")
}

</script>

<template>
    <div v-if="isMobile" class="header">
        <img src="@/assets/img/back.png" alt="back"></img>
        <h2>{{ props.title }}</h2>
        <div class="preview-btn" @click="preview">
            <span>Preview</span>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.header{
    position: fixed;
    top: 0;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 3rem;
    background-color: white;
    padding: 0 0.8rem;
    z-index: 100;
    img{
        width: 1rem;
        height: 1rem;
    }
    h2{
        font-size: 1.3rem;
    }
    .preview-btn{
        background-color: #3478FF;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 1.5rem;
        font-size: 1rem;
        width: 5rem;
        height: 80%;
        cursor: pointer;
        span{
            color: #fff;
        }
    }
}
</style>