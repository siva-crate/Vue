import { createApp } from "vue";
import App from './App.vue'
import LifeApp from "./LifeApp.vue";
import DynamicApp from "./DynamicApp.vue";
import AliveApp from "./AliveApp.vue";
import Directive from "./CustomDirApp.vue";


import Header from "./components/header_footer/header.vue";

import FormApp from "./FormApp.vue";

import TransitionApp from "./TransitionApp.vue";



// const app = createApp(App);

// const app = createApp(LifeApp); // create the app instance with the main component

// const app = createApp(DynamicApp); // create the app instance with the main component   

// const app = createApp(AliveApp); // create the app instance with the main component


// const app = createApp(Directive);

// const app = createApp(FormApp);

const app = createApp(TransitionApp);

// app.directive("awesome", {

//     created(el,binding,vnode){
//         console.log("created");
//         console.log(el.parentNode);
//     },


//     beforeMount(el,binding,vnode){

//          console.log("beforeMount");
//         console.log(el.parentNode);

//         // if(binding.value ==='red' && typeof binding.value === "string"){
//         //     el.style.color = "red";
//         // }else if (binding.value === 'blue' && typeof binding.value === "string") {
//         //     el.style.color = "blue";
//         // }else{
//         //     el.style.color = "green";
//         // }



//         // binding contains : args , methods .. etc
//         // el.innerHTML = "Hello Awesome Directive!";
//         el.innerHTML = binding.value;
//         el.style.color = "red";

//         el.style.color = binding.modifiers.red ? 'red':'blue';
//         el.style.fontSize = binding.modifiers.big ? '20px':'10px';
//     },

//     mounted(el,binding,vnode){

//         console.log("mounted");
//         console.log(el.parentNode);

//     },

    
//     beforeUpdate(el,binding,vnode){

//         console.log("beforeUpdate");
//         console.log(el.parentNode);

//     },

//     updated(el,binding,vnode){

//         console.log("updated");
//         console.log(el.parentNode);

//     }

// }); 

app.component("app-header", Header); // what component and where to register

// createApp(App).mount("#app"); // takes a component

app.mount("#app")