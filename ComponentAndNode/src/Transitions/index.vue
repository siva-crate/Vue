<template>
    <transition>
        <div class="p-3 mb-2 bg-warning text-white" v-if="data.display1">
            Hello
        </div>
    </transition>
    <button class="btn btn-primary" @click="data.display1 = !data.display1">
        Toggle display 0
    </button>

    <transition>
        <div class="p-3 mb-2 bg-warning text-white" v-if="data.display2">
            Hello
        </div>
    </transition>
    <button class="btn btn-primary" @click="data.display2 = !data.display2">
        Toggle Display 2
    </button>
    <hr />

    <transition name="slide">
        <div class="p-3 mb-2 bg-warning text-white" v-if="data.display3">Hello</div>
    </transition>
    <button class="btn btn-primary" @click="data.display3 = !data.display3">
        Toggle Display 3
    </button>

     <transition name="slideup">
        <div class="p-3 mb-2 bg-success text-white" v-if="data.display4">Hello</div>
    </transition>
    <button class="btn btn-primary" @click="data.display4 = !data.display4">
        Toggle Display 4
    </button>
</template>

<script setup>
    import { reactive } from 'vue';

    const data = reactive({
        display1: true,
        display2: false,
        display3: false,
        display4: false
    });

</script>

<style>

.v-enter-from, .v-leave-to {
    opacity: 0;
}
.v-enter-active, .v-leave-active {
    /* transform: translateX(100%); */
    transition: 2s;
    
}

.v-enter-to, .v-leave-from {
   opacity: 1;

}

/* */
.slide-enter-from{
    transform: translateX(20px);
    opacity: 0;
}
.slide-enter-active{
    transition: all 1s ease;
}

.slide-enter-to{
   
    opacity: 1;
}

 .slide-leave-from {
   opacity: 1;
   background-color: red !important;

}

.slide-leave-active {
    /* transform: translateX(100%); */
    transition: all .3s ease;
    
}
.slide-leave-to {
      background-color: black !important;
    opacity: 0;
    transform: translateX(100px);
}


/* */

.slideup-enter-active{
    animation: slideUp .5s ease-in-out;
}

.slideup-leave-active{
    animation: slideDown .5s ease-in-out;
}

/*  for animations */
@keyframes slideUp {
    from{
        transform: translateY(10px);
        opacity: 0;
    }
    to{
        transform: translateY(0);
        opacity: 1;
    }
}   

@keyframes slideDown {
    from{
        transform: translateY(0);
        opacity: 1;
    }
    to{
        transform: translateY(10px);
        opacity: 0;
    }
}  
</style>