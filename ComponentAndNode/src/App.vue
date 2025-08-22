<template>

    <div>
       
         <app-header />
         <div v-if="false" class="container">
            <UserProfile 
             :alsoKnownAs="data.name"
             :userLastname='data.lastname'
             :userAge='data.age'
             :userParents='data.parents'
             @update-lastname="data.lastname = $event"
             @update-age="data.age = $event"
             @say-hello = "alertHello"
             :updateAgeAsPropFunc ="updateAge"
            />

            <button @click="updateName">Update Name</button>
         </div>

         <!-- <Cars  
            :cars = "cars"
         /> -->

         <Cars />
         < hr/>
         <CarBrands>
            
            <h1>This is Default on top</h1>
    <!-- Named slot: brands -->
    <template v-slot:brands>
      <ul>
      <li v-for="(brand, index) in brands" :key="index">
        {{ brand }}
      </li>
    </ul>
    </template>

    <!-- Named slot: other -->
    <template v-slot:other>
      <div>Some other content here...</div>
    </template>

    <!-- Default slot (no v-slot) -->
    <p>This is the default slot content</p>
    <p>Another default slot line</p>
         </CarBrands>
         
    </div>
   
</template>

<script setup>
// passing props to this app.vue 
    import UserProfile from './components/User/Profile.vue';
    import { reactive , provide } from 'vue';
    import Cars from './components/Cars/index.vue';
    import CarBrands from "./components/Cars/brand.vue";

    // const cars = reactive([
    //     {model:'F9',brand:'Ferrari'},
    //     {model:'Civic',brand:'Honda'},
    //     {model:'Model S',brand:'Tesla'}
    // ]);

    

    // Alternatively can use Provide
    // provide has two things , name and value
    // so using provide we no need to pass props , because parent is providing
    
    // provide('cars',[
    //     {model:'F9',brand:'Ferrari'},
    //     {model:'Civic',brand:'Honda'},
    //     {model:'Model S',brand:'Tesla'}
    // ])

    const brands = reactive(["Mazda", "Honda", "Renault"]);
    

    const cars = reactive([
        {model:'F9',brand:'Ferrari'},
        {model:'Civic',brand:'Honda'},
        {model:'Model S',brand:'Tesla'}
    ]);

    const updateCar = () => {
        cars[0].model='Ford';
    }

    // provide('cars', cars);
    provide('cars', {cars, updateCar});

    const data = reactive({
        name: "Shiva",
        lastname: "Voota",
        age:22,
        parents:{
            father: "Rama",
            mother: "Sita"
        }
    });

    const updateName = () => {
        data.name = "Golden child";
    }

    const alertHello = () => {
        alert("Hello from Parent");
    }

    const updateAge = (newAge) => {
        data.age = newAge;
    }

</script>



<style >
    
    body{
        padding :0;
        margin:0;
        font-family:'Robot',sans-serif;
    }

    .container{
        min-height:84vh;
        box-sizing:border-box;
        padding:20px   ;
    }

    /* Global Styling if we set in APP.vue and it effects all components even if we placed in child component as well*/
     div{
        /* color:red */
     }
</style>








































<!-- 
/* h1{
        color: red;
        font-size: 2rem;
    } */

<template>

    <div>
         <h1>Header</h1> 
         <app-header />
         <div >
            Parent Content
         </div>
         
    </div>
    <!-- <h1>{{name}}</h1> -->

     <!-- <h1 v-text="name+'  Shiva'"></h1> -->

      
      <!-- <Footer />
</template>

<script setup>
    // export default {
    //     setup(){
    //         const name ="Hello World!!";

    //         return {
    //             name
    //         }
    //     }
    // }

    // can replace above code with this by just adding setup at top of script setup tag
    
    // import {ref} from 'vue';
    
    // const name = ref("Hello World!!");

    // no need to write the return as well

    import Footer from './components/header_footer/footer.vue'

   
</script>


-->