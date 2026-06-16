
// Accepting the contract //

// we are creating an object called option //
// object is specified via curly braces {} //
const option = {
    // inside we list the properties and assign values //
    method: "POST",
    // line 6 we have a method property which points to "POST" //    
    headers: {
        // line 8 we create another object called headers, inside of the option object //
        // thus we have created a nested object, an object inside of an object //
        // 'Content-Type': 'application/json', //
        // line 11 here we have a content-type property which points to applications/json path //
        'Authorization': 'Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZGVudGlmaWVyIjoiU1A0Q0VfVFI0REVSIiwidmVyc2lvbiI6InYyLjMuMCIsInJlc2V0X2RhdGUiOiIyMDI2LTA2LTE0IiwiaWF0IjoxNzgxNjE5MTMyLCJzdWIiOiJhZ2VudC10b2tlbiJ9.xSRmnxhQ3uzjmesDbQqrwsjECcqMRmXC2sIXqe4qZphvmhac5HrMYC_8WHlqYOjfeOdGGoc45lnYig4y-WjZ8kZpFotQZvLQNp8tL0s00LkFJ4w_qw_X0raa8Q1oyRJaQ1axxBtoxqV3pShnUyQ4W9dMiZnOOiaboYC8lRywpR1RCby4v78X-jTJ7qaJJ9zTkyzOd3A6bhmZxuKYozpPgT1AI2qOyVAnYRsBQo7pKlyqLYrUnlSMQ6OkiozpfZii6xF33dnMejdvLU6IgBGpVaMjJFocKT8uTI-9yDVswQsnvAhTyYblYt1yp8EMH8l_wxVPQMYjj5yPTmur_bOA_4ceLDyDiOIENJ2uGRmkVweQ2AX4HV2P1hoL2sbmAbm6sv29QzEDvh-pwsxSjCkuTG0VO06_d05gT9F-5VlQbqZms8ckCHNEjAJ-x-gKf_7JYUy7f4X6tVVbZ7YZtHsT0UqGVz4FkuGiiGCV6m6ZB4sg0qAG_dyJ8G1JfwjnLKajsIxTx4eGluURSPNGZ4c73WNBmtA6lV45pRMixHTxZIIaSfuSv02QVM53geNjs80oOc36yJ20VMuciZ8mef6GPwc-_9D_wlAJekk2DbKap-z08EgnlrfPPYMae4C8oticE_BPOSavdlo_8XWGA5CssKdO2UNG8WN6bpJhFrp1fI0',
        // line 13 we have a property called authorization which points to my account key //
    },
};

fetch ("https://api.spacetraders.io/v2/my/contracts/cmqgq14obw586ri6zpwu99x87/accept", option)
// fetch goes to the url with the option object, which contains all the properties, method, and the headers object... //
// which contains additional properties //
// the server will then respond with a package //
// .then() is like an assembly line it is waiting for the previous step, it is waiting on the package from the url //
.then (server_reply => server_reply.json()) // the package will be very 'weird'/all over the place so we must parse it (convert it to json, so we can read it (via .json() )) //
.then (server_reply => console.log(server_reply)) // here we will essentially print the response //
.catch (err => console.error(err)); // catch is for safety, if something in the assembly line breaks, .catch will catch and send out an error //

