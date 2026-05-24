// script.js

let currentUser = "";

// CREATE ACCOUNT

function signup(){

  const username =
    document.getElementById("username").value;

  const password =
    document.getElementById("password").value;

  if(username === "" || password === ""){

    alert("Fill all fields");
    return;
  }

  const user = {
    username: username,
    password: password
  };

  localStorage.setItem(
    username,
    JSON.stringify(user)
  );

  alert("Account Created");
}

// LOGIN

function login(){

  const username =
    document.getElementById("username").value;

  const password =
    document.getElementById("password").value;

  const savedUser =
    JSON.parse(localStorage.getItem(username));

  if(
    savedUser &&
    savedUser.password === password
  ){

    currentUser = username;

    document.getElementById("auth-section")
      .style.display = "none";

    document.getElementById("diary-section")
      .style.display = "block";

    loadEntries();

  }else{

    alert("Wrong Username or Password");
  }
}

// LOGOUT

function logout(){

  currentUser = "";

  document.getElementById("auth-section")
    .style.display = "block";

  document.getElementById("diary-section")
    .style.display = "none";
}

// SAVE ENTRY

function saveEntry(){

  const date =
    document.getElementById("date").value;

  const mood =
    document.getElementById("mood").value;

  const text =
    document.getElementById("entry").value;

  if(date === "" || text === ""){

    alert("Fill all fields");
    return;
  }

  const entry = {
    date: date,
    mood: mood,
    text: text
  };

  let entries =
    JSON.parse(
      localStorage.getItem(
        "diaryEntries_" + currentUser
      )
    ) || [];

  entries.push(entry);

  localStorage.setItem(
    "diaryEntries_" + currentUser,
    JSON.stringify(entries)
  );

  document.getElementById("entry").value = "";

  loadEntries();
}

// LOAD ENTRIES

function loadEntries(){

  const entriesDiv =
    document.getElementById("entries");

  entriesDiv.innerHTML = "";

  let entries =
    JSON.parse(
      localStorage.getItem(
        "diaryEntries_" + currentUser
      )
    ) || [];

  entries.forEach((entry,index)=>{

    entriesDiv.innerHTML += `

      <div class="entry-card">

        <h3>${entry.date}</h3>

        <p>${entry.mood}</p>

        <p>${entry.text}</p>

        <button onclick="deleteEntry(${index})">
          Delete
        </button>

      </div>
    `;
  });
}

// DELETE ENTRY

function deleteEntry(index){

  let entries =
    JSON.parse(
      localStorage.getItem(
        "diaryEntries_" + currentUser
      )
    );

  entries.splice(index,1);

  localStorage.setItem(
    "diaryEntries_" + currentUser,
    JSON.stringify(entries)
  );

  loadEntries();
}