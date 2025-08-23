<template>
    <form @submit="checkForm">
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

                <input type="checkbox" class="form-check-input" id="newsletter" v-model="form.extras.newsletter" />
                <label class="form-check-label" for="newsletter">Newsletter</label>
            </div>
            <div class="form-check">
                <input type="checkbox" class="form-check-input" id="promotions" v-model="form.extras.promotions" />
                <label class="form-check-label" for="promotions">Promotions</label>
            </div>

             <!-- Radios -->
    <div>
      <label>
        <input type="radio" value="human" v-model="form.gender" />
        Human
      </label>
      <label>
        <input type="radio" value="alien" v-model="form.gender" />
        Alien
      </label>
    </div>

        </div>

        <button class="btn btn-primary"  type="submit">Submit</button> <!-- @click.prevent="submitForm"-->
          
  
        </div>
</div>

        <!-- Error Display -->
    <div v-if="errors.length">
      <p>⚠️ Oops! Fix these errors:</p>
      <ul>
        <li v-for="error in errors" :key="error">{{ error }}</li>
      </ul>
    </div>
        
    </form>

</template>

<script setup>
    import { reactive } from 'vue';

    const actualObject={
        name: '',
        email: '',
        subject: '',
        message: ''
    }

    const form = reactive({
        name: '',
        email: '',
        subject: '',
        message: '',
        extras:  { newsletter: false, promotions: false }, // []
        gender: ''
    });

    const errors = reactive([]);

    const submitForm = () => {
        console.log(form);

        actualObject.name = form.name;
        actualObject.email = form.email;
        actualObject.subject = form.subject;
        actualObject.message = form.message;

        // Reset form
        form.name = '';
        form.email = '';
        form.subject = '';
        form.message = '';
    }

    const checkForm = (e) => {
  e.preventDefault();

  // Clear old errors
  errors.splice(0);

  // Validation rules
  if (!form.name) {
    errors.push("Name is required");
  }
  if (!form.email) {
    errors.push("Email is required");
  }

  // If no errors, proceed
  if (errors.length === 0) {
    submitForm();
  }
};
</script>