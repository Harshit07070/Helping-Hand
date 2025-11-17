// Donation form functionality
class DonationForm {
    constructor() {
        this.amountButtons = document.querySelectorAll('.amount-btn');
        this.customAmountInput = document.getElementById('customAmount');
        this.donationForm = document.getElementById('donationForm');
        this.thankYouMessage = document.getElementById('thankYouMessage');
        this.userEmailSpan = document.getElementById('userEmail');

        this.init();
    }

    init() {
        this.setupAmountButtons();
        this.setupCustomAmountInput();
        this.setupFormSubmission();
    }

    setupAmountButtons() {
        this.amountButtons.forEach(button => {
            button.addEventListener('click', () => {
                this.handleAmountButtonClick(button);
            });
        });
    }

    setupCustomAmountInput() {
        this.customAmountInput.addEventListener('input', () => {
            this.handleCustomAmountInput();
        });
    }

    setupFormSubmission() {
        this.donationForm.addEventListener('submit', (e) => {
            this.handleFormSubmission(e);
        });
    }

    handleAmountButtonClick(clickedButton) {
        // Remove active class from all buttons
        this.amountButtons.forEach(btn => btn.classList.remove('active'));

        // Add active class to clicked button
        clickedButton.classList.add('active');

        // Clear custom amount input
        this.customAmountInput.value = '';
    }

    handleCustomAmountInput() {
        // Remove active class from all amount buttons when custom amount is entered
        this.amountButtons.forEach(btn => btn.classList.remove('active'));
    }

    handleFormSubmission(e) {
        // e.preventDefault();

        const formData = this.getFormData();

        if (this.validateForm(formData)) {
            this.processDonation(formData);
        }
    }

    getFormData() {
        const fullName = document.getElementById('fullName').value;
        const phoneNumber = document.getElementById('phoneNumber').value;
        const email = document.getElementById('email').value;

        // Get donation amount
        let donationAmount = this.customAmountInput.value;
        if (!donationAmount) {
            const activeButton = document.querySelector('.amount-btn.active');
            if (activeButton) {
                donationAmount = activeButton.getAttribute('data-amount');
            }
        }

        // Get donation field
        const donationField = document.querySelector('input[name="donationField"]:checked');

        return {
            fullName,
            phoneNumber,
            email,
            donationAmount: parseInt(donationAmount),
            donationField: donationField ? donationField.value : null
        };
    }

    validateForm(formData) {
        const { fullName, phoneNumber, email, donationAmount, donationField } = formData;

        // Check required fields
        if (!fullName?.trim() || !phoneNumber?.trim() || !email?.trim() || !donationAmount || !donationField) {
            alert('Please fill in all required fields.');
            return false;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
            alert('Please enter a valid email address.');
            return false;
        }

        // Validate phone number (Indian format)
        const cleanPhone = phoneNumber.replace(/\D/g, ''); // Remove non-digits
        const phoneRegex = /^[6-9]\d{9}$/;

        if (cleanPhone.length !== 10) {
            alert('Phone number must be exactly 10 digits.');
            return false;
        }

        if (!phoneRegex.test(cleanPhone)) {
            alert('Please enter a valid 10-digit Indian phone number starting with 6, 7, 8, or 9.');
            return false;
        }

        // Validate donation amount
        if (donationAmount < 100) {
            alert('Minimum donation amount is ₹100.');
            return false;
        }

        // Additional: Validate donation amount is not too large (optional)
        if (donationAmount > 1000000) {
            alert('Donation amount cannot exceed ₹10,00,000.');
            return false;
        }

        return true;
    }

    processDonation(formData) {
        // Create complete donation data
        const donationData = {
            ...formData,
            donationDate: new Date().toISOString(),
            donationId: this.generateDonationId()
        };

        // Save donation
        this.saveDonation(donationData);

        // Show thank you message
        this.showThankYouMessage(formData.email);

        // Log donation (for demo purposes)
        console.log('Donation processed:', donationData);
    }

    generateDonationId() {
        return 'DON_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    saveDonation(donationData) {
        // Get existing donations from localStorage
        let donations = JSON.parse(localStorage.getItem('helpingHandDonations')) || [];

        // Add new donation
        donations.push(donationData);

        // Save back to localStorage
        localStorage.setItem('helpingHandDonations', JSON.stringify(donations));

        return donationData;
    }

    showThankYouMessage(email) {
        this.userEmailSpan.textContent = email;
        this.thankYouMessage.style.display = 'block';
        this.donationForm.style.display = 'none';
    }

    resetForm() {
        this.donationForm.reset();
        this.thankYouMessage.style.display = 'none';
        this.donationForm.style.display = 'block';
        this.amountButtons.forEach(btn => btn.classList.remove('active'));
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
    window.donationForm = new DonationForm();
});