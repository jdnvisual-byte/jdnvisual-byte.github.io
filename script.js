function sayHello() {
    const name = document.getElementById("name").value;
    document.getElementById("message").textContent =
        name ? "Hello, " + name + "!" : "Please enter your name.";
}
