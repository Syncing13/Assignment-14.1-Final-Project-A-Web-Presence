// Validation form logic (use innerHTML; no addEventListener)
(function(){
  const ready = function(){
    var form = document.getElementById('userForm');
    if (!form) return;
    form.onsubmit = function(e){
      e.preventDefault();
      var msg = document.getElementById('message');
      var secret = document.getElementById('secret');
      msg.innerHTML = '';
      secret.innerHTML = '';

      var first = document.getElementById('firstName').value.trim();
      var last = document.getElementById('lastName').value.trim();
      var zip = document.getElementById('zip').value.trim();
      var fullName = (first + ' ' + last).trim();

      if (fullName.length > 20) {
        msg.innerHTML = 'Your full name is too long. Please use less than 20 characters.';
        return;
      }
      if (!/^\d{5}$/.test(zip)) {
        msg.innerHTML = 'Invalid zip code. Please enter exactly 5 digits.';
        return;
      }
      secret.innerHTML = '🎉 Welcome to the Secret Portal! The password is "VALID2025".';
    };
  };
  if (document.readyState === 'loading') {
    setTimeout(ready, 0);
  } else {
    ready();
  }
})();