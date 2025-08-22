<template>
    <div>
        {{ text }} 
    </div>
    <button @click ="text ='Changed...'">Trigger Update</button>
</template>

<script setup>
    import { onMounted,onBeforeMount,ref,onBeforeUpdate,onUpdated,onUnmounted,onBeforeUnmount } from 'vue';

    const text = ref('Some text');
    onMounted(() => {
        console.log("2- Life component mounted");
    });

    onBeforeMount(() => {
        console.log("1- Life component before mount");
    });

    onBeforeUpdate(() => {
        console.log("x- Life component before update");
    });

    onUpdated(() => {
        console.log("x- Life component updated");
    });

    onUnmounted(() => {
        console.log("Y- Life component unmounted");
    });

    onBeforeUnmount(() => {
        console.log("Y- Life component before unmount");
    });
</script>

<style scoped>
</style>