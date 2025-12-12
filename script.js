// Load charities on homepage
document.addEventListener('DOMContentLoaded', function() {
    loadCharities();
    checkUserSession();
});

async function loadCharities() {
    try {
        const response = await fetch('php/get_charities.php');
        const charities = await response.json();
        
        const charityList = document.getElementById('charityList');
        if (charityList) {
            charityList.innerHTML = charities.map(charity => `
                <div class="charity-card">
                    <div class="charity-content">
                        <h3>${charity.name}</h3>
                        <p>${charity.description.substring(0, 100)}...</p>
                        <div class="charity-progress">
                            <div class="progress-bar" style="width: ${(charity.current_amount / charity.goal_amount * 100)}%"></div>
                        </div>
                        <p>Raised: $${charity.current_amount} / $${charity.goal_amount}</p>
                        <a href="pages/donate.html?charity=${charity.id}" class="btn-primary">Donate Now</a>
                    </div>
                </div>
            `).join('');
        }
    } catch (error) {
        console.error('Error loading charities:', error);
    }
}

function checkUserSession() {
    // Check if user is logged in
    fetch('php/check_session.php')
        .then(response => response.json())
        .then(data => {
            if (data.logged_in) {
                updateNavForLoggedInUser(data);
            }
        });
}

function updateNavForLoggedInUser(userData) {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.innerHTML = `
            <a href="index.html">Home</a>
            <a href="#charities">Charities</a>
            <a href="pages/dashboard.html">Dashboard</a>
            <span>Welcome, ${userData.name}</span>
            <a href="php/logout.php" class="btn-login">Logout</a>
        `;
    }
}

// Payment verification simulation
async function verifyPayment(transactionId, amount) {
    try {
        const response = await fetch('php/verify_payment.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                transaction_id: transactionId,
                amount: amount
            })
        });
        
        const result = await response.json();
        
        if (result.success) {
            alert('Payment verified successfully!');
            window.location.href = 'dashboard.html';
        } else {
            alert('Payment verification failed. Please contact support.');
        }
    } catch (error) {
        console.error('Verification error:', error);
    }
}

// Admin functions
function addCharity(charityData) {
    if (confirm('Are you sure you want to add this charity?')) {
        fetch('php/add_charity.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(charityData)
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert('Charity added successfully!');
                loadCharities();
            }
        });
    }
}

function addVolunteer(volunteerData) {
    fetch('php/add_volunteer.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(volunteerData)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert('Volunteer added successfully!');
        }
    });
}