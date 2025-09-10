// Person object with additional properties
let person = {
  name: "John Doe",
  age: 25,
  email: "johndoe@example.com",
  phone: "123-456-7890",
  interests: ["reading", "coding"],

  // Method to update properties
  updatePerson: function (newData) {
    this.name = newData.name || this.name;
    this.age = newData.age || this.age;
    this.email = newData.email || this.email;
    this.phone = newData.phone || this.phone;
    this.interests = newData.interests.length > 0 ? newData.interests : this.interests;
  },

  // Method to display person details
  displayPerson: function () {
    return `
      <h2>Person Details</h2>
      <p><strong>Name:</strong> ${this.name}</p>
      <p><strong>Age:</strong> ${this.age}</p>
      <p><strong>Email:</strong> ${this.email}</p>
      <p><strong>Phone:</strong> ${this.phone}</p>
      <p><strong>Interests:</strong> ${this.interests.join(", ")}</p>
    `;
  }
};

// Get DOM elements
const form = document.getElementById("personForm");
const personDetails = document.getElementById("personDetails");

// Display initial person data
personDetails.innerHTML = person.displayPerson();

// Handle form submission
form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Get values from form
  const name = document.getElementById("name").value.trim();
  const age = document.getElementById("age").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const interests = document.getElementById("interests").value.split(",").map(i => i.trim()).filter(i => i);

  // Update person object
  person.updatePerson({
    name,
    age,
    email,
    phone,
    interests
  });

  // Display updated data
  personDetails.innerHTML = person.displayPerson();

  // Reset form
  form.reset();
});
