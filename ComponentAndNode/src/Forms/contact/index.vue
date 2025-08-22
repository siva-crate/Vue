<template>
    <form action="">
        <div class="row">
        <div class="col-xl-12">
            <h1>Contact us</h1>
            <hr />

            <div class="mb-3">
                <label for="name">Name:</label>
                <input type="text" id="name" class="form-control" v-model="form.name" />
            </div>

            <div class="mb-3">
            <label for="email">Email:</label>
            <input type="email" id="email" class="form-control" v-model="form.email" />
        </div>

        <div class="mb-3">
            <label for="subject">Subject:</label>
            <input type="text" id="subject" class="form-control" v-model="form.subject" />
        </div>

        <div class="mb-3">
            <label for="message">Message:</label>
            <textarea id="message" class="form-control" v-model="form.message"></textarea>
        </div>

        <div class="mb-3">
            <h5>Want more spam ? </h5>
            <div class="form-check">

                <input type="checkbox" class="form-check-input" id="newsletter" value ="Newsletter"  />
                <label class="form-check-label" for="newsletter">Newsletter</label>
            </div>
            <div class="form-check">
                <input type="checkbox" class="form-check-input" id="promotions" value ="Promotions"  />
                <label class="form-check-label" for="newsletter">Promotions</label>
            </div>
        </div>

        <button class="btn btn-primary" @click.prevent="submitForm" type="submit">Submit</button>
          
  
        </div>
</div>
        
    </form>

</template>

<script setup>
    import { reactive } from 'vue';

    const form = reactive({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const submitForm = () => {
        console.log(form);

        // Reset form
        form.name = '';
        form.email = '';
        form.subject = '';
        form.message = '';
    }
</script>