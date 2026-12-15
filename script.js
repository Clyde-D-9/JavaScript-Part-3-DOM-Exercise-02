const updateNameBtn = document.getElementById("updateNameBtn")

updateNameBtn.addEventListener("click", function(){
    let newName = prompt("Enter your new name: ");
    document.getElementById("profileName").textContent = newName;
});

const updateRoleBtn = document.getElementById("updateRoleBtn")

updateRoleBtn.addEventListener("click", function(){
    let newRole = prompt("Enter your new role: ");
    document.getElementById("profileRole").textContent = newRole;
})

const toggleStatusBtn = document.getElementById("toggleStatusBtn")

toggleStatusBtn.addEventListener("click", function(){
    document.getElementById("profileCard").classList.toggle("active-status");
})

const changeImageBtn = document.getElementById("changeImageBtn");

const profileImage = document.getElementById("profileImage");

changeImageBtn.addEventListener("click", function(){

    let newImage = prompt("Enter your new image URL:");

    profileImage.src = newImage;

});
