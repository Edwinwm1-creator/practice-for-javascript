function greet(name) {
    return "Hello, " + name ;
}

const greetings = (name = "guest") => {
    return "Hello, " + name ;
};
console.log(greetings());