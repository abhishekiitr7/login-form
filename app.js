// Dynamic Developer Info
const developer = {
    name: "Aditya Kumar",
    role: "Developer",
    photo: "resources/aditya.jpeg"     // <--- updated
};

// Injecting developer info into HTML
document.getElementById("developer-info").innerHTML = `
    <img src="${developer.photo}" alt="Developer Image">
    <div class="text">
        <strong>${developer.name}</strong>
        <span>${developer.role}</span>
    </div>
`;