// Existing variables and elements
let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
const cartItemsContainer = document.getElementById('cart-items');
const totalItemsCountElement = document.getElementById('total-items-count');
const receiptContainer = document.getElementById("receipt-container");

// Function to render cart items
const renderCart = () => {
    cartItemsContainer.innerHTML = '';
    let totalItems = 0;

    if (cartItems.length > 0) {
        cartItems.forEach((item, index) => {
            const itemDiv = document.createElement('div');
            itemDiv.classList.add('cart-item');
            itemDiv.innerHTML = `
                <div class="item-details">
                    <span class="item-name">${item.name}</span>
                    <span class="item-quantity">Quantity: 
                        <input type="number" value="${item.quantity}" min="1" class="quantity-input" data-index="${index}">
                    </span>
                </div>
                <div class="item-actions">
                    <button class="delete-btn" data-index="${index}">
                        <i class="fas fa-times"></i> Delete
                    </button>
                </div>
            `;
            cartItemsContainer.appendChild(itemDiv);
            totalItems += parseInt(item.quantity); // Calculate total items
        });
        totalItemsCountElement.textContent = totalItems; // Update total items count
    } else {
        cartItemsContainer.textContent = "No items in cart.";
        totalItemsCountElement.textContent = '0'; // Reset total items count
    }
};

// Function to update local storage
const updateCartInLocalStorage = () => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
};

// Handle quantity changes
cartItemsContainer.addEventListener('input', (e) => {
    if (e.target.classList.contains('quantity-input')) {
        const index = e.target.getAttribute('data-index');
        cartItems[index].quantity = e.target.value;
        updateCartInLocalStorage();
        renderCart(); // Re-render cart to update total
    }
});

// Handle item deletion
cartItemsContainer.addEventListener('click', (e) => {
    if (e.target.closest('.delete-btn')) {
        const index = e.target.closest('.delete-btn').getAttribute('data-index');
        cartItems.splice(index, 1);
        updateCartInLocalStorage();
        renderCart(); // Re-render cart to update total
    }
});

// Clear cart
document.getElementById('clear-cart').addEventListener('click', () => {
    cartItems = [];
    updateCartInLocalStorage();
    renderCart();
});

// Edit cart button
document.getElementById('edit-cart').addEventListener('click', () => {
    window.location.href = 'GoodsCategory.html'; // Redirect to goods category page
});

// Submit button
document.getElementById('submit-btn').addEventListener('click', () => {
    if (cartItems.length > 0) {
        const { jsPDF } = window.jspdf; // Import jsPDF
        const doc = new jsPDF(); // Create a new jsPDF instance

        // Fetch user details
        const userName = localStorage.getItem('userName') || 'Valued Donor'; // Example user name
        const currentDate = new Date();
        const dateString = currentDate.toLocaleDateString();
        const timeString = currentDate.toLocaleTimeString();
        const dayString = currentDate.toLocaleDateString('en-US', { weekday: 'long' });

        // Add Title
        doc.setFont('Helvetica', 'bold');
        doc.setFontSize(18);
        doc.setTextColor(0, 0, 0);
        doc.text('Receipt for Your Donation', 10, 20);

        // Add User Info
        doc.setFont('Helvetica', 'normal');
        doc.setFontSize(12);
        doc.text(`Donor Name: ${userName}`, 10, 40);
        doc.text(`Date: ${dateString}`, 10, 50);
        doc.text(`Time: ${timeString}`, 10, 60);
        doc.text(`Day: ${dayString}`, 10, 70);

        // Draw Table Header
        const startY = 90;
        doc.setFont('Helvetica', 'bold');
        doc.text('Item Name', 10, startY);
        doc.text('Quantity', 150, startY);
        doc.setDrawColor(0, 0, 0);
        doc.line(10, startY + 5, 200, startY + 5); // Draw a line

        // Iterate through cart items and add to PDF
        let y = startY + 10; // Starting position for items
        cartItems.forEach(item => {
            doc.setFont('Helvetica', 'normal');
            doc.text(item.name, 10, y);
            doc.text(item.quantity.toString(), 150, y); // Align quantity to the right
            y += 10; // Space for the next item
        });

        // Thank You Message
        doc.setFont('Helvetica', 'bold');
        doc.setTextColor(0, 100, 0); // Dark green color
        doc.text('Thank you for your generous donation!', 10, y + 10);
        
        // Add some extra space before saving the document
        doc.text('We appreciate your support in making a difference!', 10, y + 20);
        
        // Save the PDF with a filename
        doc.save('receipt.pdf');

        // Optionally, clear the cart after generating the receipt
        cartItems = [];
        updateCartInLocalStorage();
        renderCart();
    } else {
        alert('Your cart is empty, cannot generate a receipt.');
    }
});

// Render the cart initially
renderCart();
