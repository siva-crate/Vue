const {createApp} = Vue;

createApp({
 setup(){
//   const isVisible = ref(true);
  let value=33;

  return {
    // isVisible,
    value
  }
}
}).mount("#cond-rend");