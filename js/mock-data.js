/**
 * Helper script to inject mock data for demonstration purposes.
 * This will populate userOrders in localStorage if it's empty.
 */
function injectMockData() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        alert("Veuillez vous connecter d'abord !");
        return;
    }

    const mockOrders = [
        {
            orderId: 'NS-98231',
            userId: user.email || user.username,
            userName: user.name,
            items: [
                { id: 1, name: 'Miel de Harmel – عسل الحرمل', price: 1300, quantity: 2, producerEmail: 'miellee@example.com' },
                { id: 11, name: 'Huile d\'Olive Kabyle', price: 1400, quantity: 1, producerEmail: 'eastoil@example.com' }
            ],
            total: 4000,
            status: 'delivered',
            date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
            address: '12 Rue des Oliviers, Alger'
        },
        {
            orderId: 'NS-55412',
            userId: user.email || user.username,
            userName: user.name,
            items: [
                { id: 2, name: 'Miel de Thym - عسل الزعتر', price: 1800, quantity: 1, producerEmail: 'miellee@example.com' }
            ],
            total: 1800,
            status: 'shipped',
            date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
            address: '5 Avenue des Frères, Oran'
        },
        {
            orderId: 'NS-33215',
            userId: 'another@client.dz',
            userName: 'Imene Mohamed',
            items: [
                { id: 1, name: 'Miel de Harmel – عسل الحرمل', price: 1300, quantity: 3, producerEmail: user.type === 'producer' ? user.email : 'miellee@example.com' }
            ],
            total: 3900,
            status: 'pending',
            date: new Date().toISOString(),
            address: 'Cité 200 logements, Béjaïa'
        }
    ];

    localStorage.setItem('userOrders', JSON.stringify(mockOrders));
    alert("Données de test injectées ! Rechargez la page.");
    location.reload();
}

// Global exposure
window.injectMockData = injectMockData;
