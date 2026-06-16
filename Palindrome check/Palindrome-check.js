function isPalindrome(str) {
    const cleanedStr = str.toLowerCase();
    const reveredStr = cleanedStr.split('').reverse().join('');
    return cleanedStr === reveredStr;
}