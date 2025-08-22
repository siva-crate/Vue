const { createApp,ref,reactive } = Vue;

createApp({
    setup(){
       
        let image = ref({
            src:'http://picsum.photos/200/300',
            alt:'An Image'
        });

        const link = 'http://google.com';

        const text = "My text";
        const html ='<strong> My Html</strong>'
        
        return {
            image,
            link,
            text,
            html
        }
    }
}).mount("#directive-code")