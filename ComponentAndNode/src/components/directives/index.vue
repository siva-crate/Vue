<template>
    <!-- <div v-awesome="'Awesome text'"> -->
    <div v-awesome="awesomeText">
       
    </div>
    <div v-awesome:red="awesomeText">
       
    </div>
    <div v-awesome:blue="awesomeText">
       
    </div>
    <!-- Modifier Syntax -->
     <div v-awesome.red.big="awesomeText"></div>
    <div v-awesome.blue.small="awesomeText"></div>

    <button @click="awesomeText = 'Updated Awesome text'">
        Trigger Update
    </button>

    <hr />
    <div v-user-lastname="lastname"></div>

</template>

<script setup>
    import { ref } from 'vue';
    const awesomeText = ref('Awesome text from ref');

    const lastname = ref('Doe');

    // Local Directive
    const vUserLastname = {
        beforeMount(el,binding,vnode){
            el.innerHTML = binding.value;
            el.style.color = "green";
        }
    }

</script>

<style scoped>
</style>