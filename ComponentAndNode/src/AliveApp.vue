<template>
    <div>
        <app-header />
        <div class="container">
            <button @click="activeComp = Mike">Mike</button>
            <button @click="activeComp = Steve">Steve</button>

            <!-- <Mike v-if="activeComp === Mike" />
            <Steve v-if="activeComp === Steve" /> -->

            <keep-alive include="mike" exclude="steve">
                <component :is="activeComp" />
            </keep-alive>
        </div>
        <div id="dialog_here">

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