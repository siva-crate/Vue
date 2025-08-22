const {createApp} = Vue;

createApp({
            // data(){
            //     return {
            //         // greetings is a property
            //         greetings: 'Hello World !!!',
            //         message:" I am Learning Vue 3"
            //     }
            // },

            // methods: {
            //     // it is a method
            //     showMessage() {
            //         alert(this.message);
            //     },

            //     changeMessage() {
            //         this.message = "I have changed the message!";
            //     }
            // }

            // setup is a method used for composition API
            setup(){
                // here we'll write plain js logic
                const greetings = 'Hello World !!!';
                const message = "I am Learning Vue 3";
                const isTrue = true;
                const array = ['Francis', 'Bhavani'];
                const obj = { name: 'Bhavani', age: 25 };
                const showMessage = () => {
                    alert(message);
                };

                const changeMessage = () => {
                    message = "I have changed the message!";
                };

                return {
                    greetings,
                    message,
                    isTrue,
                    showMessage,
                    changeMessage,
                    array,
                    obj
                };
            }
        }).mount("#vue-app");
