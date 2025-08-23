<template>
 
    
    <!--     :rules="[isRequired,validateName]" in field -->
        <Form @submit="handleSubmit" :validation-schema="formSchema">
            <div class="mb-3">
                <label for="name">Name</label>
                <Field name="name"  
            
                placeholder="Enter your Name" 
                class="form-control"/>
                <ErrorMessage name="name" as="div" v-slot="{message}">
                    <div class="alert alert-danger" role="alert">{{ message }}</div>
                </ErrorMessage>
            </div>
            
               <div class="mb-3">
                <label for="email">Email</label>
                <Field name="email"  
            
                placeholder="Enter your Email" 
                class="form-control"/>
                <ErrorMessage name="email" as="div" v-slot="{message}">
                    <div class="alert alert-danger" role="alert">{{ message }}</div>
                </ErrorMessage>
            </div>
          
            <button type="submit" class="btn btn-primary">Submit</button>
        </Form>
    
</template>

<script setup>
    import { Field,Form,ErrorMessage } from 'vee-validate';
    import * as yup from 'yup';

    // validation Schema ( for this no need to add the rules)
    const formSchema = yup.object({
        name: yup.string()
        .required('Name is required')
        .min(2, 'Name must be at least 2 characters long'),

        email: yup.string()
        .required('Email is required')
        .email('Email must be a valid email address'),
    });

    const isRequired = value => {
        if (!value || !value.length) {
            return 'This field is required';
        }
        return true;
    };

    const validateName = value => {
        if (value && value.length < 2) {
            return 'Name must be at least 2 characters long';
        }
        return true;
    };

    function handleSubmit(values,{resetForm}) {
        console.log('Form submitted with values:', values);
        resetForm();
    }

</script>