function Lost(username, phone, description) {
  this.username = username;
  this.phone = phone;
  this.description = description;
}

function btnClicked() {
  // Find the input values
  let nameVal = document.getElementById("name").value.trim();
  let phoneNumberVal = document.getElementById("phoneNumber").value.trim();
  let textAreaVal = document.getElementById("textArea").value.trim();

  // Extra message for when user submits
  let messageVal = document.getElementById("message");

  let submissions = [
    document.getElementById("name"),
    document.getElementById("phoneNumber"),
    document.getElementById("textArea"),
  ];

  switch (true) {
    case !nameVal:
      alert("Please provide your name.");
      break;
    case !phoneNumberVal:
      alert("Please provide your phone number.");
      break;
    case !textAreaVal:
      alert("Please provide a description of the lost item(s).");
      break;
    default:
      // All fields have text entered
      let lostItem = new Lost(nameVal, phoneNumberVal, textAreaVal);

      let firstName = lostItem.username.split(" ")[0];

      messageVal.innerHTML = `<p>Thanks, ${firstName}! Someone will call you at ${lostItem.phone} within one business day regarding your lost item(s).</p>`;

      // Clear inputs with for...of loop
      for (let submission of submissions) {
        submission.value = "";
      }
      break;
  }
}
