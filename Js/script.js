document.addEventListener('DOMContentLoaded', () => {

  
  const welcomeMessageElement = document.getElementById('welcomeMessage');
  if (welcomeMessageElement) {
      const name = prompt("Please enter your name:");
      if (name) {
          welcomeMessageElement.textContent = `Hi ${name}, Welcome to Website`;
      } else {
          welcomeMessageElement.textContent = `Hi, Welcome to Website`;
      }
  }


  const messageForm = document.getElementById('messageForm');
  const formDataDisplay = document.getElementById('formData');

  if (messageForm) {
  messageForm.addEventListener('submit', (event) => {
    event.preventDefault(); 


    const name = document.getElementById('name').value;
    const dateOfBirth = document.getElementById('date-of-birth').value;
    const post = document.getElementById('post').value;
    const currentTime = new Date().toLocaleString();
    
   
    const gender = document.querySelector('input[name="gender"]:checked');
    const genderValue = gender ? gender.value : 'Not specified';

 
    if (name.trim() === '' || dateOfBirth.trim() === '' || post.trim() === '' || !gender) {
      alert('Please fill in all required fields.');
      return;
    }


    const parts = dateOfBirth.split('-'); 
    const formattedDate = `${parts[2]}/${parts[1]}/${parts[0]}`; 

    
    document.getElementById('currentTime').textContent = currentTime;
    document.getElementById('displayName').textContent = name;
    document.getElementById('displayDateOfBirth').textContent = formattedDate;
    document.getElementById('displayGender').textContent = genderValue;
    document.getElementById('displayPost').textContent = post;

 
    document.getElementById('formData').style.display = 'block';
  });
}
});