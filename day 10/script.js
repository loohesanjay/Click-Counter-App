// Function to run the key logger logic after the document is loaded
document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Get DOM References ---
    const inputField = document.getElementById('inputField');
    const lastKeyDisplay = document.getElementById('lastKeyDisplay');
    const keysList = document.getElementById('keysList');

    // --- 2. Implement Keydown Event Listener (Requirement 1) ---
    // Attach the event listener to the input field
    inputField.addEventListener('keydown', (event) => {
        // Get the key value. event.key is preferred for character and function keys.
        let keyName = event.key;

        // Optional: Clean up display names for special keys for better readability
        switch (keyName) {
            case ' ':
                keyName = '[Space]';
                break;
            case 'Enter':
            case 'Tab':
            case 'Shift':
            case 'Control':
            case 'Alt':
            case 'Backspace':
                keyName = `[${keyName}]`;
                break;
            // Key presses like 'a', 'b', '1', '2' will remain as is
        }

        // --- 3. Show Last Key Pressed Dynamically (Requirement 2) ---
        lastKeyDisplay.textContent = keyName;

        // --- 4. Display All Pressed Keys in a List (Requirement 3) ---
        
        // Remove the initial instruction message
        if (keysList.children.length === 1 && keysList.children[0].textContent.includes('Log will appear')) {
             keysList.innerHTML = '';
        }

        // Create a new list item element
        const newListItem = document.createElement('li');
        
        // Format the timestamp
        const now = new Date();
        const timeString = now.toLocaleTimeString(); 

        // Set the content
        newListItem.textContent = `[${timeString}] Key: "${keyName}"`;

        // Add the new item to the *beginning* of the list to show the latest keypress first
        keysList.prepend(newListItem);
    });
});