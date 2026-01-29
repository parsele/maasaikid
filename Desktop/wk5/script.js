// Change the text content dynamically
document.getElementById('changeTextButton').addEventListener('click', function() {
    document.getElementById('text').textContent = "The text has been changed!";
});

// Modify CSS styles dynamically
document.getElementById('changeColorButton').addEventListener('click', function() {
    document.body.style.backgroundColor = "#e0e0e0"; // Changes background color of the page
});

// Add a new element when a button is clicked
document.getElementById('addElementButton').addEventListener('click', function() {
    let newElement = document.createElement('p');
    newElement.textContent = "This is a new paragraph added dynamically!";
    document.body.appendChild(newElement);
});
