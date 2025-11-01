async function getRandomUser() {
      const res = await fetch('https://randomuser.me/api/');
      const data = await res.json();
      const user = data.results[0];

      const fullName = `${user.name.first} ${user.name.last}`;
      const location = `${user.location.city}, ${user.location.country}`;
      const photo = user.picture.medium;

      document.getElementById('user').innerHTML = `
        <h2>${fullName}</h2>
        <img src="${photo}" alt="User Photo" />
        <p><strong>Location:</strong> ${location}</p>
      `;
    }