const data = [
  {
    name: "John Doe",
    age: 32,
    gender: "Male",
    lookingFor: "Female",
    location: "Athens,Greece",
    image: "https://randomuser.me/api/portraits/men/54.jpg",
  },
  {
    name: "Gianna Smith",
    age: 26,
    gender: "Female",
    lookingFor: "Male",
    location: "Sofia,Bulgaria",
    image: "https://randomuser.me/api/portraits/women/54.jpg",
  },
  {
    name: "George Williams",
    age: 30,
    gender: "Male",
    lookingFor: "Female",
    location: "Paris,France",
    image: "https://randomuser.me/api/portraits/men/23.jpg",
  },
];

const profiles = profileIterator(data);

nextProfile();

// Next event
document.getElementById("next").addEventListener("click", nextProfile);

function nextProfile() {
  const currentProfile = profiles.next().value;

  if (currentProfile) {
    document.getElementById("profileDisplay").innerHTML = `
    <ul class="list-group">
        <li class="list-group-item">Name: ${currentProfile.name}</li>
        <li class="list-group-item">Age: ${currentProfile.age}</li>
        <li class="list-group-item">Location: ${currentProfile.location}</li>
        <li class="list-group-item">Preference: ${currentProfile.gender} looking for ${currentProfile.lookingFor}</li>
    </ul>
    `;

    document.getElementById("imageDisplay").innerHTML = `
    <img src="${currentProfile.image}">
    `;
  } else {
    // No more profiles
    window.location.reload();
  }
}

function profileIterator(profiles) {
  let nextIndex = 0;

  return {
    next: function () {
      return nextIndex < profiles.length ? { value: profiles[nextIndex++], done: false } : { done: true };
    },
  };
}
