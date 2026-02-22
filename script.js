// Initialize Map (Leaflet)
const map = L.map('map').setView([51.505, -0.09], 13);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
L.marker([51.505, -0.09]).addTo(map).bindPopup('Java Buzz Coffee').openPopup();

// Blog Data (JSON)
const blogData = [
    { title: "The Art of Roasting", excerpt: "Discover how we roast our beans to perfection.", date: "Oct 1" },
    { title: "Green Tea Benefits", excerpt: "Why our Matcha is the best in town.", date: "Oct 3" },
    { title: "Morning Rituals", excerpt: "How coffee helps you start your day right.", date: "Oct 5" },
    { title: "Java Buzz Secrets", excerpt: "A look behind the counter at our shop.", date: "Oct 7" },
    { title: "Cold Brew vs Iced Coffee", excerpt: "What is the real difference?", date: "Oct 10" },
    { title: "Sustainability", excerpt: "Our commitment to eco-friendly farming.", date: "Oct 12" },
    { title: "Perfect Pastries", excerpt: "The best snacks to pair with your latte.", date: "Oct 15" },
    { title: "Latte Art 101", excerpt: "Learn how we make those beautiful hearts.", date: "Oct 18" },
    { title: "Customer Spotlight", excerpt: "Meet our regular, Mr. Smith!", date: "Oct 20" },
    { title: "Holiday Specials", excerpt: "New seasonal drinks are coming soon.", date: "Oct 25" }
];

const blogContainer = document.getElementById('blog-container');

blogData.forEach(post => {
    const card = `
        <div class="blog-card">
            <h3>${post.title}</h3>
            <p>${post.excerpt}</p>
            <small>${post.date}</small>
            <br><button style="color:var(--green-accent); border:none; background:none; cursor:pointer;">Share</button>
        </div>
    `;
    blogContainer.innerHTML += card;
});