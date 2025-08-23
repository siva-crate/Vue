<template>
  <div class="p-4">
    <button class="btn btn-primary" @click="status = !status">
      Toggle Status
    </button>

    <transition 
    mode="out-in" 
    name="custom"
    @before-enter="beforeEnter"
      @enter="enter"
      @after-enter="afterEnter"
      @before-leave="beforeLeave"
      @leave="leave"
      @after-leave="afterLeave" 
    enter-active-class="dog" 
    leave-active-class="cat" >
      <div v-if="!status" key="status-off" class="p-3 mt-3 bg-danger text-white">
        OFF Status
      </div>
      <div v-else key="status-on" class="p-3 mt-3 bg-success text-white">
        ON Status
      </div>
    </transition>
  </div>
</template>



<script setup>
import { ref } from "vue"
const status = ref(false)

const beforeEnter = (el) => {
  console.log("Before Enter:", el)
}
const enter = (el, done) => {
  console.log("Enter:", el)
  // Example: Using JS animation
  el.style.opacity = 0
  setTimeout(() => {
    el.style.opacity = 1
    done()
  }, 500)
}
const afterEnter = (el) => {
  console.log("After Enter:", el)
}
const beforeLeave = (el) => {
  console.log("Before Leave:", el)
}
const leave = (el, done) => {
  console.log("Leave:", el)
  el.style.opacity = 1
  setTimeout(() => {
    el.style.opacity = 0
    done()
  }, 500)
}
const afterLeave = (el) => {
  console.log("After Leave:", el)
}

</script>

<style>
/* Custom transition classes */
.custom-enter-active {
  transition: all 0.5s ease;
}
.custom-leave-active {
  transition: all 0.5s ease;
}
.custom-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}
.custom-enter-to {
  opacity: 1;
  transform: translateY(0);
}
.custom-leave-from {
  opacity: 1;
}
.custom-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
