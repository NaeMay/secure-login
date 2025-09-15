JavaScript (script.js)javascript

// Mock encryption function (for demo only, not real crypto)
function mockEncrypt(password) {
  return btoa(password.split('').reverse().join('')); // Reverse string then encode
}

// Mock decryption (for demo feedback)
function mockDecrypt(encrypted) {
  return atob(encrypted).split('').reverse().join('');
}

// Password strength checker
function checkPasswordStrength(password) {
  let strength = 'Weak';
  if (password.length >= 8) {
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecial = /[!@#$%^&*]/.test(password);
    const score = [hasUpper, hasLower, hasNumber, hasSpecial].filter(Boolean).length;
    if (password.length >= 12 && score >= 3) {
      strength = 'Strong';
    } else if (password.length >= 8 && score >= 2) {
      strength = 'Medium';
    }
  }
  return strength;
}

// Generate CAPTCHA
function generateCaptcha() {
  const numbers = [42, 17, 89, 23, 56];
  const captchaText = numbers[Math.floor(Math.random() * numbers.length)];
  document.getElementById('captcha-text').textContent = captchaText;
  return captchaText.toString();
}

// Mock backend simulation
function mockBackend(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const validUser = {
        username: 'patriot',
        password: 'Secure123!'
      };
      if (username === validUser.username && password === validUser.password) {
        resolve('Login successful!');
      } else {
        reject('Invalid username or password.');
      }
    }, 2000); // Simulate 2-second server delay
  });
}

let currentCaptcha = generateCaptcha();

document.getElementById('refresh-captcha').addEventListener('click', () => {
  currentCaptcha = generateCaptcha();
});

document.getElementById('password').addEventListener('input', function() {
  const password = this.value;
  const strengthElement = document.getElementById('password-strength');
  const strength = checkPasswordStrength(password);
  strengthElement.textContent = `Password Strength: ${strength}`;
  strengthElement.className = strength.toLowerCase();
});

document.getElementById('login-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const captcha = document.getElementById('captcha').value;
  const message = document.getElementById('message');

  // Basic input sanitization (prevent XSS)
  if (/[<>{}]/.test(username) || /[<>{}]/.test(password) || /[<>{}]/.test(captcha)) {
    message.textContent = 'Error: Invalid characters detected!';
    return;
  }

  // CAPTCHA validation
  if (captcha !== currentCaptcha) {
    message.textContent = 'Error: Incorrect CAPTCHA!';
    currentCaptcha = generateCaptcha(); // Refresh CAPTCHA on failure
    return;
  }

  // Mock encryption process
  const encryptedPassword = mockEncrypt(password);
  message.textContent = `Processing login for ${username}...`;

  // Simulate backend authentication
  mockBackend(username, password)
    .then((response) => {
      message.textContent = `${response} Encrypted password (mock): ${encryptedPassword}`;
      setTimeout(() => {
        const decrypted = mockDecrypt(encryptedPassword);
        message.textContent = `${response} Decrypted (mock): ${decrypted}`;
      }, 1000);
    })
    .catch((error) => {
      message.textContent = `Error: ${error}`;
      currentCaptcha = generateCaptcha(); // Refresh CAPTCHA on failure
    });
});

console.log(`PatriotSecurity AI Secure Login Demo initialized - ${new Date().toLocaleString("en-US", { timeZone: "America/New_York" })}`);