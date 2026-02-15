// Wait until the DOM is fully loaded
document.addEventListener("DOMContentLoaded", function () {
    // Load previously selected template
    const savedTemplate = localStorage.getItem("selectedTemplate");
    if (savedTemplate) {
        document.querySelector(`.template[data-template="${savedTemplate}"]`)?.click();
    }
});

// Signup Function
document.getElementById("signup-form")?.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const response = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
    });

    const data = await response.json();

    if (response.ok) {
        alert("Signup successful! Please login.");
        window.location.href = "login.html"; // Redirect to login page
    } else {
        alert("Error: " + data.message);
    }
});

// Login Function
document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.getElementById("login-form");

    if (loginForm) {
        loginForm.addEventListener("submit", async function (event) {
            event.preventDefault();

            const email = document.getElementById("login-email").value;
            const password = document.getElementById("login-password").value;

            try {
                const response = await fetch("http://localhost:5000/login", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email, password }),
                });

                const data = await response.json();

                if (response.ok) {
                    alert("Login successful!");
                    localStorage.setItem("user", JSON.stringify(data.user));
                    setTimeout(() => {
                        window.location.href = "index.html";
                    }, 500);
                } else {
                    alert("Error: " + data.message);
                }
            } catch (error) {
                console.error("Login failed:", error);
                alert("An error occurred. Please try again.");
            }
        });
    }
});

// Generate Resume Function
document.getElementById("generate-btn")?.addEventListener("click", function () {
    const previewName = document.getElementById("preview-name");
    if (!previewName) {
        alert("Resume preview section is missing!");
        return;
    }

    // Fill in the preview with form data
    previewName.innerText = document.getElementById("name").value;
    document.getElementById("preview-email").innerText = document.getElementById("email").value;
    document.getElementById("preview-phone").innerText = document.getElementById("phone").value;
    document.getElementById("preview-address").innerText = document.getElementById("address").value;
    document.getElementById("preview-objective").innerText = document.getElementById("objective").value;

    document.getElementById("preview-ssc").innerText = document.getElementById("ssc").value;
    document.getElementById("preview-hsc").innerText = document.getElementById("hsc").value;
    
    document.getElementById("preview-skills").innerText = document.getElementById("skills").value;
    document.getElementById("preview-experience").innerText = document.getElementById("experience").value;
    document.getElementById("preview-hobbies").innerText = document.getElementById("hobbies").value;

    // Apply the selected template styling
    applySelectedTemplate();
});

// PDF Download Function
document.getElementById("download-btn")?.addEventListener("click", function () {
    const resumeContent = document.getElementById("resume-preview");

    if (!resumeContent.innerHTML.trim()) {
        alert("Please generate your resume before downloading.");
        return;
    }

    html2pdf().from(resumeContent).save("Resume.pdf");
});

// Image Download Function
document.getElementById("download-img-btn")?.addEventListener("click", function () {
    const resumeContent = document.getElementById("resume-preview");

    if (!resumeContent.innerHTML.trim()) {
        alert("Please generate your resume before downloading.");
        return;
    }

    html2canvas(resumeContent).then(canvas => {
        const link = document.createElement("a");
        link.href = canvas.toDataURL("image/png");
        link.download = "Resume.png";
        link.click();
    });
});

// Template Selection
document.querySelectorAll(".template").forEach(template => {
    template.addEventListener("click", function () {
        document.querySelectorAll(".template").forEach(img => img.classList.remove("selected"));
        this.classList.add("selected");

        const selectedTemplate = this.getAttribute("data-template");
        localStorage.setItem("selectedTemplate", selectedTemplate);

        applySelectedTemplate();
    });
});

// Apply Template Style Function
function applySelectedTemplate() {
    const selectedTemplate = localStorage.getItem("selectedTemplate");
    const resumePreview = document.getElementById("resume-preview");

    if (!resumePreview) {
        console.error("Resume preview section is missing!");
        return;
    }

    resumePreview.style = ""; // Reset styles

    switch (selectedTemplate) {
        case "template1":
            resumePreview.style.backgroundColor = "#f4f4f4";
            resumePreview.style.color = "#333";
            resumePreview.style.fontFamily = "Arial, sans-serif";
            resumePreview.style.borderLeft = "5px solid blue";
            break;
        case "template2":
            resumePreview.style.backgroundColor = "#222";
            resumePreview.style.color = "#fff";
            resumePreview.style.fontFamily = "Georgia, serif";
            resumePreview.style.borderLeft = "5px solid orange";
            break;
        case "template3":
            resumePreview.style.backgroundColor = "#e6ffe6";
            resumePreview.style.color = "#006600";
            resumePreview.style.fontFamily = "Verdana, sans-serif";
            resumePreview.style.borderLeft = "5px solid green";
            break;
        case "template4":
            resumePreview.style.backgroundColor = "#fff5e6";
            resumePreview.style.color = "#b35900";
            resumePreview.style.fontFamily = "Tahoma, sans-serif";
            resumePreview.style.borderLeft = "5px solid brown";
            break;
        case "template5":
            resumePreview.style.backgroundColor = "#e6f7ff";
            resumePreview.style.color = "#004080";
            resumePreview.style.fontFamily = "Courier New, monospace";
            resumePreview.style.borderLeft = "5px solid navy";
            break;
        case "template6":
            resumePreview.style.backgroundColor = "#ffcccc";
            resumePreview.style.color = "#800000";
            resumePreview.style.fontFamily = "Comic Sans MS, cursive";
            resumePreview.style.borderLeft = "5px solid maroon";
            break;
        case "template7":
            resumePreview.style.backgroundColor = "#d9d9d9";
            resumePreview.style.color = "#4d4d4d";
            resumePreview.style.fontFamily = "Helvetica, sans-serif";
            resumePreview.style.borderLeft = "5px solid gray";
            break;
        case "template8":
            resumePreview.style.backgroundColor = "#fff0f5";
            resumePreview.style.color = "#8b008b";
            resumePreview.style.fontFamily = "Palatino, serif";
            resumePreview.style.borderLeft = "5px solid purple";
            break;
        case "template9":
            resumePreview.style.backgroundColor = "#f2f2f2";
            resumePreview.style.color = "#808000";
            resumePreview.style.fontFamily = "Times New Roman, serif";
            resumePreview.style.borderLeft = "5px solid olive";
            break;
        case "template10":
            resumePreview.style.backgroundColor = "#ffe6e6";
            resumePreview.style.color = "#ff0000";
            resumePreview.style.fontFamily = "Impact, sans-serif";
            resumePreview.style.borderLeft = "5px solid red";
            break;
        default:
            resumePreview.style.backgroundColor = "#fff"; // Default template
            resumePreview.style.color = "#000";
            break;
    }

    function saveResume() {
    const resumeData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        objective: document.getElementById("objective").value,
        ssc: document.getElementById("ssc").value,
        hsc: document.getElementById("hsc").value,
        skills: document.getElementById("skills").value,
        experience: document.getElementById("experience").value,
        hobbies: document.getElementById("hobbies").value,
        template: selectedTemplate, // Ensure this variable stores the selected template
    };

    fetch("http://localhost:5000/save-resume", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + localStorage.getItem("token") // Ensure the user is logged in
        },
        body: JSON.stringify(resumeData)
    })
    .then(response => response.json())
    .then(data => {
        if (data.message) {
            alert("Resume saved successfully!");
        } else {
            alert("Failed to save resume.");
        }
    })
    .catch(error => console.error("Error:", error));
}

// Call this function when the "Generate Resume" button is clicked
document.getElementById("generate-btn").addEventListener("click", saveResume);
}

function saveResume() {
    const resumeData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        objective: document.getElementById("objective").value,
        ssc: document.getElementById("ssc").value,
        hsc: document.getElementById("hsc").value,
        skills: document.getElementById("skills").value,
        experience: document.getElementById("experience").value,
        hobbies: document.getElementById("hobbies").value,
        template: selectedTemplate, // Ensure this variable stores the selected template
    };

    fetch("http://localhost:5000/save-resume", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + localStorage.getItem("token") // Ensure the user is logged in
        },
        body: JSON.stringify(resumeData)
    })
    .then(response => response.json())
    .then(data => {
        if (data.message) {
            alert("Resume saved successfully!");
        } else {
            alert("Failed to save resume.");
        }
    })
    .catch(error => console.error("Error:", error));
}

// Call this function when the "Generate Resume" button is clicked
document.getElementById("generate-btn").addEventListener("click", saveResume);

