<!-- <template>
    <h3>Steve is on</h3>
</template> -->

<template>
    <h3>Steve is Alive  🎤</h3>
</template>

<script setup>
    import { onMounted, onUnmounted, onActivated, onDeactivated } from 'vue'

    onMounted(() => console.log("Steve mounted"))
    onUnmounted(() => console.log("Steve unmounted"))
    onActivated(() => console.log("Steve activated"))
    onDeactivated(() => console.log("Steve deactivated"))
</script>

