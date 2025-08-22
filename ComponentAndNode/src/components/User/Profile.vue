<template>
    <div class="user_profile">
        <h3>User Information</h3>
        <ul>
            <li>
                <span>Name:</span> {{name}}
            </li>
            <li>
                <span>Last Name:</span> {{userLastname}}
            </li>
            <li>
                <span>Also Known As:</span> {{alsoKnownAs}}
            </li>
            <li>
                <span>Age:</span> {{userAge}}
            </li>
            <h3>Parents:</h3>
            <ul>
                 <li v-for="(key, value) in userParents" :key="key">
                    <span>{{ value }}:</span> {{ key }}
                </li>
            </ul>
           
        </ul>

        <hr />

        <button @click="updateLastname">
            Change from child
        </button>

         <button @click="emit('update-age',25)">
            Change from in-line child
        </button>

         <button @click="sayHello">
            Say Hello
        </button>

        <button @click="updateAgeAsPropFunc(30)">Change Age</button>

    </div>
</template>

<script setup>

import { defineProps } from 'vue';
const emit = defineEmits(['update-lastname','say-hello']);


// const props = defineProps(['alsoKnownAs','userLastname']);
// Type Checking
const props = defineProps({
    alsoKnownAs:{type: String,
                 required:true,
                 default:'N/A'
    },
    userLastname:{type:String, validator(value){
        return value.length > 0 && value.length < 10;

    }},
    userAge:Number,
    userParents:Object,
    updateAgeAsPropFunc:Function

});

const sayHello = () => {
    emit('say-hello') // wants to trigger at parent
}

const updateLastname = () => {
    // props.userLastname = "Kolimalla"; // but fails due to readonly

    emit('update-lastname', "Kolimalla");
}

console.log(props.alsoKnownAs + ' props');
console.log(props.userLastname + ' props');
console.log(props.userAge + ' props');

const name = 'steve'; // overrides if prop name and var name sames

</script>


<style scoped>
    span{
        font-weight: 800;
    }

    .user_profile{
        border:1px solid #2196F3;
        padding:10px;
    }
</style>

