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



localStorage.setItem("customer", customer);


console.log(localStorage.getItem("customer"));


