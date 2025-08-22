const {createApp} = Vue;

createApp({
    setup(){

        const message = () => {
            return "Message from function";
        }
        return {
            message
        }



        // return {
        //     message: "Hello from Vue 3!",
        //     showMessage() {
        //         alert(this.message);
        //     }
        // }
    },
    // options API ( not suggested)
    methods:{
        welcome(){
         return "Hello Guys"   
        }
    }
}).mount("#vue-method");