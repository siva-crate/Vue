<template>
    <div>
       
        <ul>
            <li v-for="car in cars" :key="car.model">{{ car.brand }} - {{ car.model }}</li>
        </ul>

        <hr />
        <button @click="updateCar">Update From Child Car</button>
    </div>
</template>

<script setup>
    // const props = defineProps(['cars']);

    import {inject} from 'vue';

    const {cars, updateCar} = inject('cars'); // getting from provide in App.vue

</script>