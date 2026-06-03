/**
 * Reviews & Rating Manager for NutriScope
 * Handles verified purchase verification, storage, and rendering.
 */

class ReviewsManager {
    constructor(productId) {
        this.productId = productId;
        this.currentUser = JSON.parse(localStorage.getItem('currentUser'));
        this.token = localStorage.getItem('accessToken');
        this.reviewsKey = `product_reviews_${this.productId}`;
        this.reviews = JSON.parse(localStorage.getItem(this.reviewsKey) || '[]');
        this.lang = localStorage.getItem('preferred-lang') || 'fr';
        
        this.init();
    }

    async init() {
        this.renderOverallRating();
        this.renderReviewsList();
        await this.checkEligibility();
    }

    async checkEligibility() {
        const formContainer = document.getElementById('review-form-container');
        if (!formContainer) return;

        const userRole = localStorage.getItem('userRole');

        if (!this.currentUser || userRole !== 'client') {
            formContainer.innerHTML = `
                <div class="restricted-msg">
                    <i class="fa-solid fa-lock"></i> 
                    ${this.lang === 'en' ? 'Only clients can leave a review.' : 'Seuls les clients peuvent laisser un avis.'}
                </div>
            `;
            return;
        }

        // Check if user has purchased this product
        const hasPurchased = await this.verifyPurchase();

        if (hasPurchased) {
            this.renderReviewForm(formContainer);
        } else {
            formContainer.innerHTML = `
                <div class="restricted-msg purchase-required">
                    <i class="fa-solid fa-basket-shopping"></i> 
                    ${this.lang === 'en' ? 'Buy this product to leave a review' : 'Achetez ce produit pour laisser un avis'}
                </div>
            `;
        }
    }

    async verifyPurchase() {
        if (!this.token) return false;
        try {
            const res = await fetch('http://127.0.0.1:8080/api/orders/', {
                headers: {
                    'Authorization': 'Bearer ' + this.token,
                    'Content-Type': 'application/json'
                }
            });
            if (!res.ok) return false;
            
            const userOrders = await res.json();
            
            // Find orders that are DELIVERED
            const myDeliveredOrders = userOrders.filter(order => order.status === 'delivered');
            
            // Check if any delivered order contains this product ID
            return myDeliveredOrders.some(order => 
                order.items.some(item => 
                    item.product == this.productId || 
                    item.product_details?.name_fr === this.getProductNameFromMeta() ||
                    item.product_details?.name_en === this.getProductNameFromMeta()
                )
            );
        } catch (err) {
            console.error("Error verifying purchase:", err);
            return false;
        }
    }

    getProductNameFromMeta() {
        return document.querySelector('.product-title')?.textContent.trim() || '';
    }

    renderReviewForm(container) {
        container.innerHTML = `
            <div class="review-form">
                <h4 class="review-form-title">${this.lang === 'en' ? 'Leave an Evaluation' : 'Laissez une évaluation'}</h4>
                <div class="star-rating-selector" id="star-selector">
                    ${[1, 2, 3, 4, 5].map(i => `<button class="star-btn" data-rating="${i}"><i class="fa-solid fa-star"></i></button>`).join('')}
                </div>
                <textarea class="review-textarea" id="review-text" rows="4" 
                    placeholder="${this.lang === 'en' ? 'Tell us about your experience...' : 'Racontez votre expérience avec ce produit...'}"></textarea>
                <button class="submit-review-btn" onclick="reviewsManager.submitReview()">
                    <i class="fa-solid fa-paper-plane"></i> ${this.lang === 'en' ? 'Post Review' : 'Publier l\'avis'}
                </button>
            </div>
        `;

        // Register star selector event
        const stars = container.querySelectorAll('.star-btn');
        stars.forEach(btn => {
            btn.addEventListener('click', () => {
                const rating = btn.getAttribute('data-rating');
                this.selectedRating = parseInt(rating);
                stars.forEach((s, idx) => {
                    s.classList.toggle('active', idx < rating);
                });
            });
        });
    }

    submitReview() {
        const textArea = document.getElementById('review-text');
        const text = textArea.value.trim();
        const rating = this.selectedRating || 0;

        if (rating === 0) {
            alert(this.lang === 'en' ? 'Please select a rating.' : 'Veuillez sélectionner une note.');
            return;
        }

        if (text.length < 5) {
            alert(this.lang === 'en' ? 'Comment too short.' : 'Commentaire trop court.');
            return;
        }

        const newReview = {
            id: Date.now(),
            userId: this.currentUser.email || this.currentUser.username,
            userName: this.currentUser.name || this.currentUser.username,
            rating: rating,
            comment: text,
            date: new Date().toLocaleDateString(this.lang === 'en' ? 'en-US' : 'fr-FR'),
            isVerified: true
        };

        this.reviews.unshift(newReview);
        localStorage.setItem(this.reviewsKey, JSON.stringify(this.reviews));
        
        // Success feedback
        if (window.showNotification) window.showNotification(this.lang === 'en' ? 'Review posted!' : 'Avis publié !');
        
        // Refresh UI
        this.init();
    }

    renderOverallRating() {
        const container = document.getElementById('overall-rating');
        if (!container || this.reviews.length === 0) {
            if (container) container.innerHTML = '';
            return;
        }

        const avg = (this.reviews.reduce((sum, r) => sum + r.rating, 0) / this.reviews.length).toFixed(1);
        
        container.innerHTML = `
            <span class="rating-score">${avg} <small>/ 5</small></span>
            <div class="rating-stars">
                ${this.getStarsHTML(Math.round(avg))}
                <small style="color: #64748b; font-size: 0.8rem; margin-left: 5px;">(${this.reviews.length} ${this.lang === 'en' ? 'reviews' : 'avis'})</small>
            </div>
        `;
    }

    renderReviewsList() {
        const container = document.getElementById('reviews-list');
        if (!container) return;

        if (this.reviews.length === 0) {
            container.innerHTML = `
                <div class="no-reviews-msg">
                    ${this.lang === 'en' ? 'No reviews yet for this product.' : 'Aucun avis pour le moment pour ce produit.'}
                </div>
            `;
            return;
        }

        container.innerHTML = this.reviews.map(review => `
            <div class="review-card">
                <div class="review-card-header">
                    <div class="reviewer-info">
                        <div class="reviewer-initials">${review.userName.substring(0, 1).toUpperCase()}</div>
                        <div class="reviewer-meta">
                            <span class="reviewer-name">${review.userName}</span>
                            <span class="verified-badge"><i class="fa-solid fa-circle-check"></i> ${this.lang === 'en' ? 'Verified Buyer' : 'Acheteur Vérifié'}</span>
                        </div>
                    </div>
                    <span class="review-date">${review.date}</span>
                </div>
                <div class="rating-stars">${this.getStarsHTML(review.rating)}</div>
                <p class="review-text">${review.comment}</p>
            </div>
        `).join('');
    }

    getStarsHTML(rating) {
        let stars = '';
        for (let i = 1; i <= 5; i++) {
            stars += `<i class="fa-${i <= rating ? 'solid' : 'regular'} fa-star"></i>`;
        }
        return stars;
    }
}

// Global variable to interact with in HTML/Onclick
window.initReviews = function(productId) {
    window.reviewsManager = new ReviewsManager(productId);
};
