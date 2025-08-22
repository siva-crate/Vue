<template>
    <div>
        <app-header />
        <div class="container">
            <Life v-if="showIt" />
            <hr />
            <button @click="showIt = !showIt">
                {{ showIt ? 'Hide' : 'Show' }} Life Component
            </button>
        </div>
    </div>
</template>

<script setup>
// can setup own paths at config
import { ref } from 'vue';
    import Life from '@/components/Life/index.vue';

    
    const showIt = ref(true);
</script>

<style scoped>
</style>