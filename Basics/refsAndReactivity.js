const {createApp, ref , reactive} = Vue;

createApp({
    setup(){

        /* This code is not reactive  */
        // let count =0;
        // function changeCount(){
        //     count =1;
        //     // return count;
        // }

        let count =ref(0); 
        let user = ref({
            name: "John",
            age: 30,
            occupation: "Developer"
        })

        let data = reactive({
            count: 0,
            user: {
                name: "John",
                age: 30,
                occupation: "Developer"
            }
        })

        // ref takes anything like Number , object etc.
        // responsible for changes and it makes reactive

         function changeCount(){
            setTimeout(()=>{
                count.value =1;
            },1000);
            
           
        }

        function updateAge(){
            setTimeout(()=>{
                user.value.age = 31;
            },1000);
        }


        return{
            message:"hi",
            changeCount,
            count,
            user,
            updateAge
        }
    }
}).mount(".ref-learn");