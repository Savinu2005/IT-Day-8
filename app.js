console.log("Hello, World!");


// localStorage.clear();

// localStorage.setItem("name", "John Doe");
// localStorage.setItem("name", "Samantha Smith");
// localStorage.setItem("age", "30");
// localStorage.setItem("city", "New York");
// localStorage.setItem("country", "USA");
// localStorage.setItem("email", "john.doe@example.com");


// localStorage.removeItem("age");


// let cusName = localStorage.getItem("name");

// console.log(cusName);


// localStorage.clear();


let customer = {
    name: "John Doe",
    age: 30,
    city: "New York",
    country: "USA",
    email: "john.doe@example.com"
}


let stringCustomer = JSON.stringify(customer);

localStorage.setItem("customer", stringCustomer);

let reCustomer = localStorage.getItem("customer");

let jsonCustomer = JSON.parse(reCustomer);

console.log(jsonCustomer);


// console.log(localStorage.getItem("customer"));


