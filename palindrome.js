// Palindrome form handler (no addEventListener; set via property)
(function(){
  const formReady = function(){
    var form = document.getElementById('palindromeForm');
    if (!form) return;
    form.onsubmit = function(e){
      e.preventDefault();
      var input = document.getElementById('userInput').value;
      var cleaned = input.toLowerCase().replace(/[^a-z0-9]/g, '');
      var reversed = cleaned.split('').reverse().join('');
      var result = document.getElementById('result');
      if (cleaned === reversed) {
        result.innerHTML = '"' + input + '" is a palindrome! 🚀';
      } else {
        result.innerHTML = '"' + input + '" is not a palindrome. ❌';
      }
      document.getElementById('userInput').value = '';
    };
  };
  // Defer until DOM is available (no addEventListener)
  if (document.readyState === 'loading') {
    setTimeout(formReady, 0);
  } else {
    formReady();
  }
})();