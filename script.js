let currentUser = "";

/* Toggle Login/Register */
function toggleForm() {
    document.querySelector(".login-form").classList.toggle("active");
    document.querySelector(".register-form").classList.toggle("active");
}

/* Register */
function register() {
    let user = document.getElementById("registerUser").value;
    let pass = document.getElementById("registerPass").value;

    if (!user || !pass) {
        alert("Fill all fields");
        return;
    }

    if (localStorage.getItem(user)) {
        alert("User already exists");
        return;
    }

    localStorage.setItem(user, JSON.stringify({
        password: pass,
        photos: []
    }));

    alert("Registration successful!");
    toggleForm();
}

/* Login */
function login() {
    let user = document.getElementById("loginUser").value;
    let pass = document.getElementById("loginPass").value;

    let data = JSON.parse(localStorage.getItem(user));

    if (!data || data.password !== pass) {
        alert("Invalid credentials");
        return;
    }

    currentUser = user;
    document.querySelector(".auth-container").style.display = "none";
    document.getElementById("album").style.display = "block";
    document.getElementById("welcomeText").innerText = "Welcome " + user;

    loadPhotos();
}

/* Logout */
function logout() {
    document.querySelector(".auth-container").style.display = "block";
    document.getElementById("album").style.display = "none";
}

/* Upload Photo */
function uploadPhoto() {
    let file = document.getElementById("photoInput").files[0];
    if (!file) return;

    let reader = new FileReader();
    reader.onload = function(e) {
        let data = JSON.parse(localStorage.getItem(currentUser));
        data.photos.push(e.target.result);
        localStorage.setItem(currentUser, JSON.stringify(data));
        loadPhotos();
    };
    reader.readAsDataURL(file);
}

/* Load Photos */
function loadPhotos() {
    let gallery = document.getElementById("gallery");
    gallery.innerHTML = "";

    let data = JSON.parse(localStorage.getItem(currentUser));

    data.photos.forEach((photo, index) => {
        let box = document.createElement("div");
        box.className = "photo-box";

        let img = document.createElement("img");
        img.src = photo;
        img.onclick = () => openViewer(photo);

        let del = document.createElement("span");
        del.innerHTML = "&times;";
        del.className = "delete-x";
        del.onclick = (e) => {
            e.stopPropagation();
            deletePhoto(index);
        };

        box.appendChild(img);
        box.appendChild(del);
        gallery.appendChild(box);
    });
}

/* Delete */
function deletePhoto(index) {
    let data = JSON.parse(localStorage.getItem(currentUser));
    data.photos.splice(index, 1);
    localStorage.setItem(currentUser, JSON.stringify(data));
    loadPhotos();
}

/* Fullscreen */
function openViewer(src) {
    document.getElementById("viewer").style.display = "flex";
    document.getElementById("fullImg").src = src;
}

function closeViewer() {
    document.getElementById("viewer").style.display = "none";
}
