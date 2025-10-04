const fibonacci =(n) =>{
    let a = 1;
    let b = 2;
   let next;
    if( n === 0 ) {
        return a;
    }
    else if ( n === 1 ){
        return b;
    }
    for(let i = 2; i <= n ; i++){
        next = a+b;
        a = b;
        b = next;
    }
    return b;
}
    function showFibonacci(){
        let result = fibonacci(6);
        alert(`Fibonacci Number Is : ${result}`)
    }

    const factorial = (num) => {
        let result = 1;
        for(let i = 1; i <= num; i++){
            result = result * i;
        }
        return result;
    }

function showFactorial(){
        let result1 = factorial(5);
        alert(`Factorial Number Is : ${result1}`)
    }
    
    const isPrime = (num) => {
    if (num <= 1) return false;
    for (let i = 2; i < num; i++){
        if (num % i === 0){
            return false;
        }
    }
    return true;
}
function showPrime(){
    let result = isPrime(7);
    alert(`Is Prime: ${result}`);
}
const flattenArray = (arr) => {
    let flat = [];
    for(let i = 0; i < arr.length; i++){
        if(Array.isArray(arr[i])){
            for(let j = 0; j < arr[i].length; j++){
                flat.push(arr[i][j]);
            }
        } else {
            flat.push(arr[i]);
        }
    }
    return flat;
}
function showFlatten(){
    alert(`Flattened: ${flattenArray([1,[2,3],[4,5]])}`);
}

const getRandomInt = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
function showRandomInt(){
    alert(`Random Number: ${getRandomInt(1, 10)}`);
}

const shuffledArray = (arr) => {
    for(let i = arr.length - 1; i > 0; i--){
        let j = Math.floor(Math.random() * (i + 1));
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
    return arr;
}
function showShuffle(){
    alert(`Shuffled: ${shuffledArray([1,2,3,4,5])}`);
}


const firstNonRepeatingChar = (str) => {
    for(let i = 0; i < str.length; i++){
        let count = 0;
        for(let j = 0; j < str.length; j++){
            if(str[i] === str[j]) count++;
        }
        if(count === 1) return str[i];
    }
    return null;
}
function showFirstNonRepeat(){
    alert(`First Non-Repeating: ${firstNonRepeatingChar("aabbcdee")}`);
}


const mostFrequent = (arr) => {
    let maxCount = 0, frequent;
    for(let i = 0; i < arr.length; i++){
        let count = 0;
        for(let j = 0; j < arr.length; j++){
            if(arr[i] === arr[j]) count++;
        }
        if(count > maxCount){
            maxCount = count;
            frequent = arr[i];
        }
    }
    return frequent;
}
function showFrequent(){
    alert(`Most Frequent: ${mostFrequent([2,3,3,5,3,2])}`);
}
const shuffleString = (str) => {
    let arr = str.split("");
    for(let i = arr.length - 1; i > 0; i--){
        let j = Math.floor(Math.random() * (i + 1));
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
    return arr.join("");
}
function showShuffleString(){
    alert(`Shuffled String: ${shuffleString("hello")}`);
}
const secondLargest = (arr) => {
    let first = -Infinity, second = -Infinity;
    for(let i = 0; i < arr.length; i++){
        if(arr[i] > first){
            second = first;
            first = arr[i];
        } else if(arr[i] > second && arr[i] !== first){
            second = arr[i];
        }
    }
    return second;
}
function showSecondLargest(){
    alert(`Second Largest: ${secondLargest([1,5,7,3,6])}`);
}
const mergeSortedArrays = (a, b) => {
    let result = [];
    let i = 0, j = 0;
    while(i < a.length && j < b.length){
        if(a[i] < b[j]){
            result.push(a[i]);
            i++;
        } else {
            result.push(b[j]);
            j++;
        }
    }
    while(i < a.length) result.push(a[i++]);
    while(j < b.length) result.push(b[j++]);
    return result;
}
function showMerge(){
    alert(`Merged: ${mergeSortedArrays([1,3,5], [2,4,6])}`);
}


const extractDomain = (url) => {
    let parts = url.split("/");
    return parts[2];
}
function showDomain(){
    let result = extractDomain("https://www.google.com/search");
    alert(`Domain: ${result}`);
}

const getDayOfWeek = (dateStr) => {
    let days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    let d = new Date(dateStr);
    return days[d.getDay()];
}
function showDay(){
    let result = getDayOfWeek("2025-10-04");
    alert(`Day of Week: ${result}`);
}

const isAnagram = (a,b) => {
    if(a.length !== b.length) return false;
    let str1 = a.toLowerCase().split("").sort().join("");
    let str2 = b.toLowerCase().split("").sort().join("");
    return str1 === str2;
}
function showAnagram(){
    let result = isAnagram("listen","silent");
    alert(`Are Anagrams: ${result}`);
}

const findMissingNumber = (arr) => {
    let n = arr.length + 1;
    let total = n * (n + 1) / 2;
    let sum = 0;
    for(let i=0; i<arr.length; i++){
        sum += arr[i];
    }
    return total - sum;
}
function showMissingNumber(){
    let result = findMissingNumber([1,2,4,5]);
    alert(`Missing Number is: ${result}`);
}

const validateEmail = (email) => {
    let atPos = email.indexOf("@");
    let dotPos = email.lastIndexOf(".");
    return atPos > 0 && dotPos > atPos + 1 && dotPos < email.length - 1;
}
function showEmail(){
    let result = validateEmail("test@mail.com");
    alert(`Valid Email: ${result}`);
}

const toggleNavbar = () => {
    let nav = document.getElementById("navbar");
    if(nav.style.display === "none"){
        nav.style.display = "block";
    } else {
        nav.style.display = "none";
    }
}
function showToggle(){
    toggleNavbar();
    alert("Navbar toggled!");
}
const submitForm = (name, email) => {
    if(name !== "" && email !== ""){
        alert("Form submitted successfully!");
    } else {
        alert("Please fill all fields!");
    }
}
function showSubmitForm(){
    submitForm("Ali", "ali@gmail.com");
}

let cartCount = 0;
const addToCart = () => {
    cartCount++;
    document.getElementById("cart").innerText = "Cart: " + cartCount;
}
function showCart(){
    addToCart();
    alert(`Item added! Total: ${cartCount}`);
}
const highlightText = (text, word) => {
    let result = "";
    let index = text.indexOf(word);
    if(index !== -1){
        result = text.substring(0, index) + "[" + word.toUpperCase() + "]" + text.substring(index + word.length);
    } else {
        result = text;
    }
    return result;
}
function showHighlight(){
    alert(highlightText("I love JavaScript", "love"));
}

const validatePassword = (pass) => {
    if(pass.length < 6) return false;
    return true;
}
function showPassword(){
    let result = validatePassword("abc123");
    alert(`Valid Password: ${result}`);
}

const scrollToTop = () => {
    window.scrollTo(0,0);
}
function showScroll(){
    scrollToTop();
    alert("Scrolled to Top!");
}

const updateProfilePicture = () => {
    let file = document.getElementById("profilePic").files[0];
    if(file){
        alert("Profile picture updated!");
    } else {
        alert("No file selected!");
    }
}
function showUpdate(){
    updateProfilePicture();
}

const validatePhoneNumber = (num) => {
    return num.length === 11 && !isNaN(num);
}
function showPhone(){
    let result = validatePhoneNumber("03001234567");
    alert(`Valid Phone: ${result}`);
}

const generateRandomPassword = (length) => {
    let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let pass = "";
    for(let i=0; i<length; i++){
        let rand = Math.floor(Math.random() * chars.length);
        pass += chars[rand];
    }
    return pass;
}
function showPasswordGenerate(){
    let result = generateRandomPassword(8);
    alert(`Random Password: ${result}`);
}

const rotateArray = (arr, steps) => {
    let result = [];
    let n = arr.length;
    for(let i=0; i<n; i++){
        result[(i + steps) % n] = arr[i];
    }
    return result;
}
function showRotate(){
    let result = rotateArray([1,2,3,4,5],2);
    alert(`Rotated Array: ${result}`);
}

const toggleCase = (str) => {
    let result = "";
    for(let i=0; i<str.length; i++){
        let ch = str[i];
        if(ch === ch.toUpperCase()){
            result += ch.toLowerCase();
        } else {
            result += ch.toUpperCase();
        }
    }
    return result;
}
function showToggleCase(){
    let result = toggleCase("HeLLo");
    alert(`Toggled Case: ${result}`);
}

const highlightSubstring = (str, sub) => {
    let pos = str.indexOf(sub);
    if(pos !== -1){
        return str.slice(0,pos) + "[" + sub + "]" + str.slice(pos + sub.length);
    }
    return str;
}
function showHighlight(){
    let result = highlightSubstring("I love javascript","love");
    alert(`Highlighted: ${result}`);
}

const formatCurrency = (num) => {
    return "$" + num.toFixed(2);
}
function showCurrency(){
    let result = formatCurrency(1234.5);
    alert(`Currency Format: ${result}`);
}

const resizeElement = (id,width,height) => {
    let el = document.getElementById(id);
    el.style.width = width + "px";
    el.style.height = height + "px";
}
function showResize(){
    resizeElement("box",200,150);
    alert("Element Resized!");
}

