// This code runs only after the entire HTML structure is loaded
document.addEventListener('DOMContentLoaded', function() {

    // 1. Find the button element by its ID (mainButton)
    const button = document.getElementById('mainButton');

    // 2. Define a function to run when the button is clicked
    button.addEventListener('click', function() {

        // Get the main header elements
        const header = document.querySelector('header h1');
        const paragraph = document.querySelector('header p');

        // Change the text!
        header.textContent = "Thank You For Clicking!";
        paragraph.textContent = "You've successfully run your first JavaScript code.";

        // OPTIONAL: Disable the button so it can't be clicked again
        button.disabled = true;
        button.textContent = "Clicked!";
    });

    // Test message in your browser's Developer Console (F12 key)
    console.log("Script loaded and ready to go!");
});