<template>
  <div class="card_brand">
    <h3>Car Brands</h3>

    <!-- Named Slot -->
    <slot name="brands"></slot>
    <slot name="other"></slot>

    <!-- Default slot -->
    <slot></slot>


    <!-- <h1>Can Reused Again Slot</h1>
     <slot></slot> -->

  </div>
</template>

<style scoped>
.card_brand {
  border: 1px solid #96f3;
  padding: 10px;
}
</style>
