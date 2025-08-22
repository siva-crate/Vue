const {createApp,reactive,computed } = Vue;

const DEFAULT_STATE = {
    state:true,
    inputName:'',
    names:[],
    error:'',
    showError:false,
    result:''
}

createApp({
    setup(){
        const data = reactive(DEFAULT_STATE);

        /// Computed
        const isReady = computed(() => {
            return data.names.length > 1;
        });

        const showResults = () => {
            generateResult();
            data.state = false;
        }

        /// methods
        const addNameToList = () => {
            const userName = data.inputName;

            if(validate(userName)){
                  data.names.push(userName);
                  data.inputName = ''; // cleared the data
                data.showError = false;
                
            }else{
                // data.error = 'Please enter a valid name';
                data.showError = true;
                return;
            }

            // console.log(data.names)
        }

        const validate = (value) => {
            data.error='';

            if(value === ''){
                data.error ="Sorry, no empty name";
                return false;
            }

            if(data.names.includes(value)){
                data.error ="Sorry, Names must be unique";
                return false;
            }
            return true;
        }

        const removeName = (index) => {
            data.names.splice(index, 1);
        }

        const generateResult = () => {
            let randomIndex = Math.floor(Math.random() * data.names.length);

            if(data.result !== ''){
                while(data.names[randomIndex] === data.result){
                    randomIndex = Math.floor(Math.random() * data.names.length);
                    console.log(`Random index changed to ${randomIndex} because it was the same as the previous result.`);
            }
        }
            data.result = data.names[randomIndex];
        }

        const resetApp = () => {
            alert("Are you sure you want to reset?");
            data.state = true;
            data.inputName = '';
            data.names = [];
            data.error = '';
            data.showError = false;
            data.result = '';
        }

        const getNewResult = () => {
            alert("Are you sure you want to getNewResult?");
            generateResult();
        }

        return{
            data,
            addNameToList,
            removeName,
            isReady,
            showResults,
            generateResult,
            resetApp,
            getNewResult
        }

}}).mount("#app");