function handleCredentialResponse(response) {
  const data = jwt_decode(response.credential);
  const userInfoDiv = document.getElementById('user-info');

  userInfoDiv.innerHTML = `
    <p><strong>Name:</strong> ${data.name}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    <img src="${data.picture}" alt="Profile Picture" width="100"/>
  `;
}
