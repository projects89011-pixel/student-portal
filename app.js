const $=id=>document.getElementById(id);
const accounts=[["student1@example.com","Student@123"],["student2@example.com","Student@456"],["student3@example.com","Student@789"]];

const fields = [$("email"), $("password")];
for (const field of fields) {
  field.addEventListener("focus", () => {
    field.readOnly = false;
  });
}

window.addEventListener("pageshow", () => {
  $("form").reset();
  $("password").type = "password";
  $("toggle").setAttribute("aria-pressed", "false");
  $("error").textContent = "";
  for (const field of fields) {
    field.readOnly = document.activeElement !== field;
  }
});

$("form").onsubmit = event => {
  event.preventDefault();
  for (const field of fields) field.readOnly = false;
  if (!$("form").reportValidity()) return;

  const email = $("email").value.trim().toLowerCase();
  const password = $("password").value;
  const valid = accounts.some(account => account[0] === email && account[1] === password);
  if (!valid) {
    $("error").textContent = "Invalid email or password";
    return;
  }

  sessionStorage.setItem("portalSignedIn", "yes");
  location.replace("dashboard.html");
};

$("toggle").onclick = () => {
  const show = $("password").type === "password";
  $("password").type = show ? "text" : "password";
  $("toggle").setAttribute("aria-pressed", String(show));
};

