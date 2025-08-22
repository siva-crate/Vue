## Running Script Disabled Issue
    - due to powershell 
    - sol : Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned

## Pre-Transform Error
    - due to empty App.vue and used in main.js file ( imported and added mount )
    -> sol : should keep one template or script tag in a SFC ( single file component)

## Global-Style issue
    -  Global Styling if we set in APP.vue and it effects all components even if we placed in child component as well
    - Child component styles >> Parent component style
    -> sol: should use the scoped eg: <style scoped > </style>