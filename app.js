
function Palindromeword() {
    let word = document.getElementById("input").value;
    let ispalindrome = true;

    for (let i = 0; i < word.length; i++) {
        if (word[i] != word[word.length - 1 - i]) {
            ispalindrome = false;
            break;
        }
    }
let result = document.getElementById("result")
    if (word == "") {
     result.textContent = " Please a valid word!";
    } 
    else if(ispalindrome) {
         result.textContent = "This is  a palindrome! ";
    }else {
        
        result.textContent = " This is not a palindrome!";
    }
}
Palindromeword();
