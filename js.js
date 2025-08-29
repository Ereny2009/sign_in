const form = document.getElementById('signupForm');
    const signup = document.getElementById('signup');
    const home = document.getElementById('home');
    const avatar = document.getElementById('avatar');
    const welcome = document.getElementById('welcome');
    
form.addEventListener('submit', function(e){
    e.preventDefault();
    const firstName = document.getElementById('firstName').value;
    localStorage.setItem('user', firstName);
    showHome(firstName);
    });
function showHome(name){
    signup.style.display='none';
    home.style.display='block';
    avatar.textContent = name.charAt(0).toUpperCase();
    welcome.textContent = `Welcome${name}!`;
    }

    function logout(){
    localStorage.removeItem('user');
    home.style.display='none';
    signup.style.display='block';
    form.reset();
    }
window.onload = function(){
    const user = localStorage.getItem('user');
    if(user){ showHome(user); }
    }

