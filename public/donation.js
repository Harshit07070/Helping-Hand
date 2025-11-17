// JSON data structure for donations
const donationData = {
    "categories": {
        "Education Support": {
            "raised": 70000,
            "goal": 100000,
            "progress": 70
        },
        "Healthcare": {
            "raised": 45000,
            "goal": 100000,
            "progress": 45
        },
        "Food & Nutrition": {
            "raised": 60000,
            "goal": 100000,
            "progress": 60
        }
    },
    "recentDonations": []
};

// Initialize the page
document.addEventListener('DOMContentLoaded', function () {
    loadDonations();
    updateProgressBars();
});

// Load donations from localStorage
function loadDonations() {
    const savedDonations = localStorage.getItem('helpingHandDonations');

    if (savedDonations) {
        const donations = JSON.parse(savedDonations);
        donationData.recentDonations = donations;

        // Update category totals based on actual donations
        updateCategoryTotals();
    } else {
        // Load sample data if no donations exist
        loadSampleData();
    }

    displayRecentDonations();
}

// Update category totals based on actual donations
function updateCategoryTotals() {
    // Reset all category totals
    for (const category in donationData.categories) {
        donationData.categories[category].raised = 0;
    }

    // Calculate totals from actual donations
    donationData.recentDonations.forEach(donation => {
        const category = donation.donationField;
        if (donationData.categories[category]) {
            donationData.categories[category].raised += donation.donationAmount;

            // Update progress percentage
            const goal = donationData.categories[category].goal;
            donationData.categories[category].progress = Math.min(
                Math.round((donationData.categories[category].raised / goal) * 100),
                100
            );
        }
    });
}

// Display recent donations in the table
function displayRecentDonations() {
    const tableBody = document.getElementById('donationsTableBody');
    tableBody.innerHTML = '';

    // Sort donations by date (newest first) and take latest 10
    const sortedDonations = [...donationData.recentDonations]
        .sort((a, b) => new Date(b.donationDate) - new Date(a.donationDate))
        .slice(0, 10);

    if (sortedDonations.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="4" style="text-align: center;">No donations yet. Be the first to donate!</td></tr>';
        return;
    }

    sortedDonations.forEach(donation => {
        const row = document.createElement('tr');

        // Format date
        const donationDate = new Date(donation.donationDate);
        const formattedDate = donationDate.toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });

        row.innerHTML = `
            <td>${donation.fullName}</td>
            <td>${donation.donationField}</td>
            <td>₹${donation.donationAmount.toLocaleString('en-IN')}</td>
            <td>${formattedDate}</td>
        `;

        tableBody.appendChild(row);
    });
}

// Update progress bars and amounts
function updateProgressBars() {
    for (const [category, data] of Object.entries(donationData.categories)) {
        const elementId = category.toLowerCase().replace(' ', '-').replace('&', 'and');
        const raisedElement = document.getElementById(`${elementId}-raised`);
        const progressElement = document.getElementById(`${elementId}-progress`);

        if (raisedElement) {
            raisedElement.textContent = `₹${data.raised.toLocaleString('en-IN')} raised`;
        }

        if (progressElement) {
            progressElement.style.width = `${data.progress}%`;
        }
    }
}

// Load sample data if no donations exist
function loadSampleData() {
    const sampleDonations = [
        {
            "fullName": "Anita Sharma",
            "phoneNumber": "9876543210",
            "email": "anita@example.com",
            "donationAmount": 5000,
            "donationField": "Education Support",
            "donationDate": "2024-01-15T10:30:00.000Z"
        },
        {
            "fullName": "Rahul Mehla",
            "phoneNumber": "9876543211",
            "email": "rahul@example.com",
            "donationAmount": 2000,
            "donationField": "Healthcare",
            "donationDate": "2024-01-16T14:45:00.000Z"
        },
        {
            "fullName": "Meena Gupta",
            "phoneNumber": "9876543212",
            "email": "meena@example.com",
            "donationAmount": 2500,
            "donationField": "Food & Nutrition",
            "donationDate": "2024-01-17T09:15:00.000Z"
        },
        {
            "fullName": "Rohit Singh",
            "phoneNumber": "9876543213",
            "email": "rohit@example.com",
            "donationAmount": 1000,
            "donationField": "Healthcare",
            "donationDate": "2024-01-18T16:20:00.000Z"
        },
        {
            "fullName": "Amit Kumar",
            "phoneNumber": "9876543214",
            "email": "amit@example.com",
            "donationAmount": 3700,
            "donationField": "Food & Nutrition",
            "donationDate": "2024-01-19T11:45:00.000Z"
        }
    ];

    donationData.recentDonations = sampleDonations;
    localStorage.setItem('helpingHandDonations', JSON.stringify(sampleDonations));
}

// Function to refresh data (can be called from donation form page)
function refreshDonationData() {
    loadDonations();
    updateProgressBars();
}

// Export data as JSON (for debugging/backup)
function exportDonationData() {
    const dataStr = JSON.stringify(donationData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });

    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = 'helping-hand-donations.json';
    link.click();
}

// Log current donation data to console
console.log('Current Donation Data:', donationData);