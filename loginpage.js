
let profileImage = "./camara.jpg";

document.addEventListener("DOMContentLoaded", () => {

  const fileInput = document.getElementById("file-upload");
  const profilePic = document.getElementById("profile-pic");

  fileInput.addEventListener("change", function () {
    const file = this.files[0];
    if (!file) return;

    profileImage = URL.createObjectURL(file);
    profilePic.src = profileImage;
  });

});

let updateProfileImage = "./camara.jpg";

document
  .getElementById("update-file-upload")
  .addEventListener("change", function () {

    const file = this.files[0];
    if (!file) return;

    updateProfileImage = URL.createObjectURL(file);

    document.getElementById("update-profile-preview").src =
      updateProfileImage;
  });

const menuBtn = document.querySelector(".menu-toggle");
const sidebar = document.querySelector(".sidebar");

menuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("active");
});

//displaying on ui


const userData = {
  username: "",
  firstName: "",
  lastName: "",
  birthDate: "",
  email: "",
  phoneNumber: "",
  gender: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  country: "",
  pinCode: ""
};




function validateField(inputId, errorClass, keyName, type) {

  const input = document.getElementById(inputId);
  const error = document.querySelector(errorClass);

  let value = input.value.trim();

  // HIDE ERROR FIRST
  error.style.display = "none";

  // EMPTY CHECK
  if (value === "") {

    error.style.display = "block";
    return false;

  }

  // TEXT ONLY
  if (type === "text") {

    const validPattern = /^[A-Za-z\s]+$/;

    if (!validPattern.test(value)) {

      error.style.display = "none";
      return false;

    }

  }

  // EMAIL
  if (type === "email") {

    value = value.toLowerCase();

    // ALLOW ANY VALID EMAIL FORMAT
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(value)) {

      error.style.display = "block";
      return false;

    }

  }

  // PHONE
  if (type === "phone") {

    value = value.replace(/\D/g, "");

    if (value.length !== 10) {

      error.style.display = "block";
      return false;

    }

  }

  // PINCODE
  if (type === "pincode") {

    value = value.replace(/\D/g, "");

    if (value.length !== 6) {

      error.style.display = "block";
      return false;

    }

  }

  // STORE DATA
  userData[keyName] = value;

  return true;

}

document.getElementById("saveBtn").addEventListener("click", () => {

  const isUsernameValid = validateField(
    "username",
    ".username-error",
    "username",
    "text"
  );

  const isFirstNameValid = validateField(
    "FirstName",
    ".firstname-error",
    "firstName",
    "text"
  );

  const isLastNameValid = validateField(
    "LastName",
    ".lastname-error",
    "lastName",
    "text"
  );

  const isBirthDateValid = validateField(
    "birth-date",
    ".date-error",
    "birthDate",
    "date"
  );

  const isEmailValid = validateField(
    "email",
    ".email-error",
    "email",
    "email"
  );

  const isPhoneValid = validateField(
    "phone",
    ".phone-error",
    "phoneNumber",
    "phone"
  );

  const isAddress1Valid = validateField(
    "address1",
    ".address1-error",
    "addressLine1",
    "address"
  );

  const isAddress2Valid = validateField(
    "address2",
    ".address2-error",
    "addressLine2",
    "address"
  );

  const isCityValid = validateField(
    "city",
    ".city-error",
    "city",
    "text"
  );

  const isStateValid = validateField(
    "state",
    ".state-error",
    "state",
    "text"
  );

  const isCountryValid = validateField(
    "country",
    ".country-error",
    "country",
    "text"
  );

  const isPincodeValid = validateField(
    "pincode",
    ".pincode-error",
    "pinCode",
    "pincode"
  );

  // GENDER
  const genderInput = document.querySelector(".gender1");
  const genderError = document.querySelector(".gender-error");

  let isGenderValid = true;

  if (genderInput.value === "") {

    genderError.style.display = "block";
    isGenderValid = false;

  } else {

    genderError.style.display = "none";

    userData.gender = genderInput.value;

  }

  // FINAL CHECK
  if (
    isUsernameValid &&
    isFirstNameValid &&
    isLastNameValid &&
    isBirthDateValid &&
    isEmailValid &&
    isPhoneValid &&
    isAddress1Valid &&
    isAddress2Valid &&
    isCityValid &&
    isStateValid &&
    isCountryValid &&
    isPincodeValid &&
    isGenderValid
  ) {

    console.log("ALL DATA VALID");
    console.log(userData);

  }

});


//declaring varibles

const tableBody = document.getElementById("tableBody");

let editRow = null;
let userId = 1;
let deleteRow = null;

//get data

function getFormData() {
  return {
    username: document.getElementById("username").value,
    firstName: document.getElementById("FirstName").value,
    lastName: document.getElementById("LastName").value,
    birthDate: document.getElementById("birth-date").value,
    email: document.getElementById("email").value,
    phoneNumber: document.getElementById("phone").value,
    gender: document.querySelector(".gender1").value,
    addressLine1: document.getElementById("address1").value,
    addressLine2: document.getElementById("address2").value,
    city: document.getElementById("city").value,
    state: document.getElementById("state").value,
    country: document.getElementById("country").value,
    pinCode: document.getElementById("pincode").value
  };
}



const saveBtn = document.getElementById("saveBtn");

// SAVE DATA
saveBtn.addEventListener("click", () => {

  const user = getFormData();
  // VALIDATE EMAIL


  // CHECK EMPTY FIELDS
  for (let key in user) {

    const value = String(user[key]);  // converts number → string safely

    if (value.trim() === "") {

      const popup = document.getElementById("message-box1");

      popup.style.display = "block";
      popup.textContent = "Please fill all fields";

      setTimeout(() => {
        popup.style.display = "none";
      }, 3000);

      return;
    }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email)) {

    const popup = document.getElementById("message-box1");

    popup.style.display = "block";
    popup.textContent = "Invalid email address";

    setTimeout(() => {
      popup.style.display = "none";
    }, 3000);

    return;
  }
  // VALIDATE PHONE
  if (!/^\d{10}$/.test(user.phoneNumber)) {

    const popup = document.getElementById("message-box1");

    popup.style.display = "block";
    popup.textContent = "Invalid phone number";

    setTimeout(() => {
      popup.style.display = "none";
    }, 3000);

    return;
  }

  // VALIDATE PINCODE
  if (!/^\d{6}$/.test(user.pinCode)) {

    const popup = document.getElementById("message-box1");

    popup.style.display = "block";
    popup.textContent = "Invalid pincode";

    setTimeout(() => {
      popup.style.display = "none";
    }, 3000);

    return;
  }
  }


  if (editRow) {

    editRow.children[1].textContent = user.username;
    editRow.children[2].textContent = user.firstName;
    editRow.children[3].textContent = user.lastName;
    editRow.children[4].textContent = user.birthDate;
    editRow.children[5].textContent = user.email;
    editRow.children[6].textContent = user.phoneNumber;
    editRow.children[7].textContent = user.gender;
    editRow.children[8].textContent = user.addressLine1;
    editRow.children[9].textContent = user.addressLine2;
    editRow.children[10].textContent = user.city;
    editRow.children[11].textContent = user.state;
    editRow.children[12].textContent = user.country;
    editRow.children[13].textContent = user.pinCode;

    editRow = null;
    return;
  }


  // CREATE NEW ROW
  const row = document.createElement("tr");
  row.dataset.image = profileImage || "./camara.jpg";
  //  row.onclick------------------------------------------------------------------------
  row.innerHTML = `
    <td>${userId}</td>
  <td>${user.username}</td>
  <td>${user.firstName}</td>
  <td>${user.lastName}</td>
  <td>${user.birthDate}</td>
  <td>${user.email}</td>
  <td>${user.phoneNumber}</td>
  <td>${user.gender}</td>
  <td>${user.addressLine1}</td>
  <td>${user.addressLine2}</td>
  <td>${user.city}</td>
  <td>${user.state}</td>
  <td>${user.country}</td>
  <td>${user.pinCode}</td>

  <td class="action-cell">

    <button 
      class="plus-btn" 
      onclick="toggleMenu(event)"
    >
      +
    </button>

    <div class="menu-box">

      <button 
        class="update-btn"
        onclick="openUpdateForm1(event)">
        Edit
      </button>
     
        <button 
        class="cancel-btn "
        onclick="deleteUser(event)">
        Delete
      </button>

     
  </td>
  `;


  row.addEventListener("click", (event) => {

    if (
      event.target.tagName === "BUTTON" ||
      event.target.closest(".menu-box")
    ) return;

    const cells = row.querySelectorAll("td");

    document.getElementById("show-username").value = cells[1].textContent;
    document.getElementById("show-firstname").value = cells[2].textContent;
    document.getElementById("show-lastname").value = cells[3].textContent;
    document.getElementById("show-birthdate").value = cells[4].textContent;
    document.getElementById("show-email").value = cells[5].textContent;
    document.getElementById("show-phone").value = cells[6].textContent;
    document.getElementById("show-gender").value = cells[7].textContent;
    document.getElementById("show-address1").value = cells[8].textContent;
    document.getElementById("show-address2").value = cells[9].textContent;
    document.getElementById("show-city").value = cells[10].textContent;
    document.getElementById("show-state").value = cells[11].textContent;
    document.getElementById("show-country").value = cells[12].textContent;
    document.getElementById("show-pincode").value = cells[13].textContent;

    document.getElementById("show-profile-pic").src =
      row.dataset.image || "./camara.jpg";

    document.getElementById("showOverlay").style.display = "flex";
  });

  tableBody.appendChild(row);
  userId++;
  clearFormAndCancel();
});

function closeShowForm11() {

  document.getElementById("showOverlay").style.display = "none";

}


//for cancel
const cancelBtn = document.getElementById("cancelBtn");
cancelBtn.addEventListener("click", () => {
  clearFormAndCancel();
  const successMessage = document.getElementById("successMessage");
  successMessage.textContent = "Cancelled Successfully";
  successMessage.classList.add("show");

  setTimeout(() => {
    successMessage.classList.remove("show");
  }, 3000);
  // document.getElementById("username").value = "";
  // document.getElementById("FirstName").value = "";
  // document.getElementById("LastName").value = "";
  // document.getElementById("birth-date").value = "";
  // document.getElementById("email").value = "";
  // document.getElementById("phone").value = "";
  // document.getElementById("address1").value = "";
  // document.getElementById("address2").value = "";
  // document.getElementById("city").value = "";
  // document.getElementById("state").value = "";
  // document.getElementById("country").value = "";
  // document.getElementById("pincode").value = "";

  // editRow = null;

  // const successMessage = document.getElementById("successMessage");
  // successMessage.textContent = "Cancelled Successfully";
  // successMessage.classList.add("show");

  // setTimeout(() => {
  //   successMessage.classList.remove("show");
  // }, 3000);
});




//TOGGLE Function
function toggleMenu(event) {

  event.stopPropagation();

  // CURRENT BUTTON
  const button = event.target;

  // CURRENT MENU
  const menu = button.nextElementSibling;

  // CLOSE ALL MENUS
  document.querySelectorAll(".menu-box").forEach(item => {

    if (item !== menu) {
      item.style.display = "none";
    }

  });

  // TOGGLE CURRENT MENU
  if (menu.style.display === "block") {
    menu.style.display = "none";
  } else {
    menu.style.display = "block";
  }

}


//openUpdateForm
function openUpdateForm1(event) {

  // OPEN UPDATE POPUP
  document.getElementById("updateOverlay").style.display = "flex";

  // GET CURRENT ROW
  editRow = event.target.closest("tr");

  // GET ALL TDs
  const cells = editRow.querySelectorAll("td");
  // LOAD IMAGE INTO UPDATE FORM
  const image = editRow.dataset.image;

  updateProfileImage = image || "./camara.jpg";

  document.getElementById("update-profile-preview").src =
    updateProfileImage;

  // FILL UPDATE FORM
  document.getElementById("update-username").value = cells[1].textContent;
  document.getElementById("update-firstname").value = cells[2].textContent;
  document.getElementById("update-lastname").value = cells[3].textContent;
  document.getElementById("update-birthdate").value = cells[4].textContent;
  document.getElementById("update-email").value = cells[5].textContent;
  document.getElementById("update-phone").value = cells[6].textContent;
  document.getElementById("update-gender").value = cells[7].textContent;
  document.getElementById("update-address1").value = cells[8].textContent;
  document.getElementById("update-address2").value = cells[9].textContent;
  document.getElementById("update-city").value = cells[10].textContent;
  document.getElementById("update-state").value = cells[11].textContent;
  document.getElementById("update-country").value = cells[12].textContent;
  document.getElementById("update-pincode").value = cells[13].textContent;
}



// ==================================================
function updateValidateField(
  inputId,
  errorClass,
  keyName,
  type
) {

  const input = document.getElementById(inputId);
  const error = document.querySelector(errorClass);

  let value = input.value.trim();

  // HIDE FIRST
  error.style.display = "none";

  // EMPTY CHECK
  if (value === "") {

    error.style.display = "block";
    return false;

  }

  // TEXT VALIDATION
  if (type === "text") {

    const validPattern = /^[A-Za-z\s]+$/;

    if (!validPattern.test(value)) {

      error.style.display = "block";
      return false;

    }

  }

  // EMAIL VALIDATION
  if (type === "email") {

    value = value.toLowerCase();

    input.value = value;

    if (!value.endsWith("@gmail.com")) {

      error.style.display = "block";
      return false;

    }

  }

  // PHONE & PINCODE
  if (
    type === "phone" ||
    type === "pincode"
  ) {

    value = value.replace(/\D/g, "");
    input.value = value;

  }

  // STORE DATA
  userData[keyName] = value;

  return true;

}
document
  .getElementById("saveUpdateBtn")
  .addEventListener("click", () => {

    const isUsernameValid = updateValidateField(
      "update-username",
      ".update-username-error",
      "username",
      "text"
    );

    const isFirstnameValid = updateValidateField(
      "update-firstname",
      ".update-firstname-error",
      "firstName",
      "text"
    );

    const isLastnameValid = updateValidateField(
      "update-lastname",
      ".update-lastname-error",
      "lastName",
      "text"
    );

    const isBirthdateValid = updateValidateField(
      "update-birthdate",
      ".update-birthdate-error",
      "birthDate",
      "date"
    );

    const isEmailValid = updateValidateField(
      "update-email",
      ".update-email-error",
      "email",
      "email"
    );

    const isPhoneValid = updateValidateField(
      "update-phone",
      ".update-phone-error",
      "phoneNumber",
      "phone"
    );

    const isAddress1Valid = updateValidateField(
      "update-address1",
      ".update-address1-error",
      "addressLine1",
      "address"
    );

    const isAddress2Valid = updateValidateField(
      "update-address2",
      ".update-address2-error",
      "addressLine2",
      "address"
    );

    const isCityValid = updateValidateField(
      "update-city",
      ".update-city-error",
      "city",
      "text"
    );

    const isStateValid = updateValidateField(
      "update-state",
      ".update-state-error",
      "state",
      "text"
    );

    const isCountryValid = updateValidateField(
      "update-country",
      ".update-country-error",
      "country",
      "text"
    );

    const isPincodeValid = updateValidateField(
      "update-pincode",
      ".update-pincode-error",
      "pinCode",
      "pincode"
    );

    // GENDER VALIDATION
    const genderInput = document.getElementById("update-gender");
    const genderError = document.querySelector(".update-gender-error");

    let isGenderValid = true;

    genderError.style.display = "none";

    if (
      genderInput.value === "" ||
      genderInput.value === "Select Gender"
    ) {

      genderError.style.display = "block";
      isGenderValid = false;

    }

    // FINAL CHECK
    if (
      isUsernameValid &&
      isFirstnameValid &&
      isLastnameValid &&
      isBirthdateValid &&
      isEmailValid &&
      isPhoneValid &&
      isAddress1Valid &&
      isAddress2Valid &&
      isCityValid &&
      isStateValid &&
      isCountryValid &&
      isPincodeValid &&
      isGenderValid
    ) {

      console.log("FORM VALID");

    }

  });

const messageBox2 = document.getElementById("message-box2");
const successBox = document.getElementById("success-box5");


const saveUpdateBtn = document.getElementById("saveUpdateBtn");

saveUpdateBtn.addEventListener("click", () => {


  if (!editRow) return;

  const updateFields = [
    document.getElementById("update-username"),
    document.getElementById("update-firstname"),
    document.getElementById("update-lastname"),
    document.getElementById("update-birthdate"),
    document.getElementById("update-email"),
    document.getElementById("update-phone"),
    document.getElementById("update-gender"),
    document.getElementById("update-address1"),
    document.getElementById("update-address2"),
    document.getElementById("update-city"),
    document.getElementById("update-state"),
    document.getElementById("update-country"),
    document.getElementById("update-pincode")
  ];

  // CHECK EMPTY FIELDS
  for (let field of updateFields) {

    if (field.value.trim() === "") {

      messageBox.style.display = "block";
      messageBox.textContent = "Please fill all details";

      setTimeout(() => {
        messageBox.style.display = "none";
      }, 3000);

      return;
    }
  }

  // UPDATE DATA
  editRow.children[1].textContent =
    document.getElementById("update-username").value;

  editRow.children[2].textContent =
    document.getElementById("update-firstname").value;

  editRow.children[3].textContent =
    document.getElementById("update-lastname").value;

  editRow.children[4].textContent =
    document.getElementById("update-birthdate").value;

  editRow.children[5].textContent =
    document.getElementById("update-email").value;

  editRow.children[6].textContent =
    document.getElementById("update-phone").value;

  editRow.children[7].textContent =
    document.getElementById("update-gender").value;

  editRow.children[8].textContent =
    document.getElementById("update-address1").value;

  editRow.children[9].textContent =
    document.getElementById("update-address2").value;

  editRow.children[10].textContent =
    document.getElementById("update-city").value;

  editRow.children[11].textContent =
    document.getElementById("update-state").value;

  editRow.children[12].textContent =
    document.getElementById("update-country").value;

  editRow.children[13].textContent =
    document.getElementById("update-pincode").value;
  editRow.dataset.image = updateProfileImage || "./camara.jpg";

  // SUCCESS MESSAGE
  const successBox = document.getElementById("successBox-10");

  successBox.textContent = "Successfully Updated";
  successBox.classList.add("show");

  setTimeout(() => {
    successBox.classList.remove("show");
  }, 3000);

  closeUpdateForm();
});

function deleteUser(event) {

  event.stopPropagation();

  deleteRow = event.target.closest("tr");

  document.getElementById("deleteOverlay").style.display = "flex";

}
function confirmDelete() {

  if (deleteRow) {

    deleteRow.remove();

    deleteRow = null;
  }

  document.getElementById("deleteOverlay").style.display = "none";

  // SUCCESS MESSAGE
  const successMessage = document.getElementById("successMessage");

  successMessage.textContent = "User Deleted Successfully";

  successMessage.classList.add("show");

  setTimeout(() => {
    successMessage.classList.remove("show");
  }, 3000);

}

function closeDeletePopup() {

  document.getElementById("deleteOverlay").style.display = "none";

  deleteRow = null;

}

document.addEventListener("click", () => {
  document.querySelectorAll(".menu-box").forEach(menu => {
    menu.style.display = "none";
  });
});


// function openUpdateForm() {
//   document.getElementById("updateOverlay").style.display = "flex";
// }

function closeUpdateForm() {
  document.getElementById("updateOverlay").style.display = "none";
}


function clearFormAndCancel() {

  document.getElementById("username").value = "";
  document.getElementById("FirstName").value = "";
  document.getElementById("LastName").value = "";
  document.getElementById("birth-date").value = "";
  document.getElementById("email").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("address1").value = "";
  document.getElementById("address2").value = "";
  document.getElementById("city").value = "";
  document.getElementById("state").value = "";
  document.getElementById("country").value = "";
  document.getElementById("pincode").value = "";
  document.getElementById("Select-Gender").value = "";


  document.getElementById("profile-pic").src = "./camara.jpg";

  profileImage = "./camara.jpg"; // reset to default

  // reset edit mode
  editRow = null;


}


// Live Validation field
function liveValidation(
  inputId,
  errorClass,
  type
) {

  const input = document.getElementById(inputId);
  const error = document.querySelector(errorClass);

  input.addEventListener("input", (e) => {

    let value = e.target.value.trim();

    // TEXT
    if (type === "text") {

      const validPattern = /^[A-Za-z\s]+$/;

      if (
        value !== "" &&
        validPattern.test(value)
      ) {

        error.style.display = "none";

      }

    }

    // EMAIL
    if (type === "email") {

      value = value.toLowerCase();

      if (
        value.endsWith("@gmail.com")
      ) {

        error.style.display = "none";

      }

    }

    // PHONE
    if (type === "phone") {

      value = value.replace(/\D/g, "");
      e.target.value = value;

      if (value.length === 10) {

        error.style.display = "none";

      } else {

        error.style.display = "block";

      }

    }

    // GENDER
    if (type === "gender") {

      if (value !== "") {

        error.style.display = "none";

      }

    }

    // PINCODE
    if (type === "pincode") {

      value = value.replace(/\D/g, "");
      e.target.value = value;

      if (value.length === 6) {

        error.style.display = "none";

      } else {
        error.style.display = "block";
      }

    }

    // DATE / ADDRESS
    if (
      type === "date" ||
      type === "address"
    ) {

      if (value !== "") {

        error.style.display = "none";

      }

    }

  });

}

// SAVE BUTTON
document
  .getElementById("saveBtn")
  .addEventListener("click", () => {

    // validations here

    // });
    // USERNAME
    liveValidation(
      "username",
      ".username-error",
      "text"
    );

    // FIRST NAME
    liveValidation(
      "FirstName",
      ".firstname-error",
      "text"
    );

    // LAST NAME
    liveValidation(
      "LastName",
      ".lastname-error",
      "text"
    );

    // EMAIL
    liveValidation(
      "email",
      ".email-error",
      "email"
    );
    //Gender
    liveValidation(
      "Select-Gender",
      ".gender-error",
      "gender"
    );

    // PHONE
    liveValidation(
      "phone",
      ".phone-error",
      "phone"
    );
    //phone number
    liveValidation(
      "phone",
      ".phone-error",
      "phone"
    );


    // ADDRESS1
    liveValidation(
      "address1",
      ".address1-error",
      "address"
    );

    // ADDRESS2
    liveValidation(
      "address2",
      ".address2-error",
      "address"
    );

    // CITY
    liveValidation(
      "city",
      ".city-error",
      "text"
    );

    // STATE
    liveValidation(
      "state",
      ".state-error",
      "text"
    );

    // COUNTRY
    liveValidation(
      "country",
      ".country-error",
      "text"
    );

    // PINCODE
    liveValidation(
      "pincode",
      ".pincode-error",
      "pincode"
    );

    // DATE
    liveValidation(
      "birth-date",
      ".date-error",
      "date"
    );
  });


// UPDATE FORM LIVE VALIDATION
document
  .getElementById("saveUpdateBtn")
  .addEventListener("click", () => {

    liveValidation(
      "update-username",
      ".update-username-error",
      "text"
    );

    liveValidation(
      "update-firstname",
      ".update-firstname-error",
      "text"
    );

    liveValidation(
      "update-lastname",
      ".update-lastname-error",
      "text"
    );

    liveValidation(
      "update-birthdate",
      ".update-birthdate-error",
      "date"
    );

    liveValidation(
      "update-email",
      ".update-email-error",
      "email"
    );

    liveValidation(
      "update-phone",
      ".update-phone-error",
      "phone"
    );

    liveValidation(
      "update-gender",
      ".update-gender-error",
      "gender"
    );

    liveValidation(
      "update-address1",
      ".update-address1-error",
      "address"
    );

    liveValidation(
      "update-address2",
      ".update-address2-error",
      "address"
    );

    liveValidation(
      "update-city",
      ".update-city-error",
      "text"
    );

    liveValidation(
      "update-state",
      ".update-state-error",
      "text"
    );

    liveValidation(
      "update-country",
      ".update-country-error",
      "text"
    );

    liveValidation(
      "update-pincode",
      ".update-pincode-error",
      "pincode"
    );
  });

document.getElementById("phone").addEventListener("input", (e) => {

  // ALLOW ONLY NUMBERS
  e.target.value = e.target.value.replace(/\D/g, "");

});
document.getElementById("pincode").addEventListener("input", (e) => {

  e.target.value = e.target.value.replace(/\D/g, "");

});
//Sorting Method
let isAscending = true;

function sortTableByUsername() {

  const rows = Array.from(tableBody.querySelectorAll("tr"));

  rows.sort((a, b) => {

    const nameA = a.children[1].textContent
      .trim()
      .toLowerCase();

    const nameB = b.children[1].textContent
      .trim()
      .toLowerCase();

    if (isAscending) {

      return nameA.localeCompare(nameB);

    } else {

      return nameB.localeCompare(nameA);

    }

  });

  // CLEAR TABLE
  tableBody.innerHTML = "";

  // APPEND SORTED ROWS
  rows.forEach((row) => {
    tableBody.appendChild(row);
  });

  // TOGGLE SORT ORDER
  isAscending = !isAscending;

}
let dateAscending = true;

function sortBirthDate() {

  const rows = Array.from(tableBody.querySelectorAll("tr"));

  rows.sort((a, b) => {

    const dateA = new Date(
      a.children[4].textContent.trim()
    );

    const dateB = new Date(
      b.children[4].textContent.trim()
    );

    if (dateAscending) {

      return dateA - dateB;

    } else {

      return dateB - dateA;

    }

  });

  tableBody.innerHTML = "";

  rows.forEach((row) => {
    tableBody.appendChild(row);
  });

  dateAscending = !dateAscending;

}


// row.addEventListener("click", (event) => {

//   if (event.target.closest(".action-cell")) {
//     return;
//   }

//   // SHOW IMAGE
//   document.getElementById("show-profile-pic").src =
//     row.dataset.image;

//   document.getElementById("showOverlay").style.display =
//     "flex";

// });
// document.getElementById("profile-pic").style.display = "none";

// document.getElementById("profile-text").style.display = "flex";

// document.getElementById("profile-text").innerText = "UP";
