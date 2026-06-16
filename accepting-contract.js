
// Accepting the contract //

require('dotenv').config();

// access variables inside .env file by using process.env.VARIABLE_NAME //
const API_KEY = process.env.API_KEY;
// console.log(process.env.API_KEY);
// console.log(process.env.PORT);

// we are creating an object called option //
// object is specified via curly braces {} //
const option = {
    // inside we list the properties and assign values //
    method: "POST",
    // line 6 we have a method property which points to "POST" //    
    headers: {
        // line 17 we create another object called headers, inside of the option object //
        // thus we have created a nested object, an object inside of an object //
        // 'Content-Type': 'application/json', //
        // line 20 here we have a content-type property which points to applications/json path //
        'Authorization': `Bearer ${API_KEY}`,
        // line 22 we have a property called authorization which points to my account key //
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

