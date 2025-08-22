<template>
    <div>
        <app-header />
        <div class="container">
            <button @click="activeComp = Mike">Mike</button>
            <button @click="activeComp = Steve">Steve</button>

            <!-- <Mike v-if="activeComp === Mike" />
            <Steve v-if="activeComp === Steve" /> -->

            <component :is="activeComp" /> <!-- Dynamic component rendering instead of v-if -->

        </div>
    </div>
</template>

<script setup>
    import Mike from './components/Dynamic/Players/mike.vue';
    import Steve from './components/Dynamic/Players/steve.vue';

    import { shallowRef } from 'vue';

    const activeComp = shallowRef(Mike);
    
</script>

<style scoped>
</style>