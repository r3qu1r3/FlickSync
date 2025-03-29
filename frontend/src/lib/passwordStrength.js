const commonPatterns = [
    '123456', 'password', '12345678', 'qwerty', 'abc', 
];

export const calculatePasswordStrength = (password) => {
    let strength = 0;

    // Check length
    if (password.length >= 8) strength += 30; // Minimum length
    if (password.length >= 12) strength += 50; // Good length
    if (password.length >= 16) strength += 20; // Strong length

    // Check for character variety
    if (/[a-z]/.test(password)) strength += 15; // Lowercase letters
    if (/[A-Z]/.test(password)) strength += 15; // Uppercase letters
    if (/[0-9]/.test(password)) strength += 15; // Digits
    if (/[^A-Za-z0-9]/.test(password)) strength += 25; // Special characters

    if (commonPatterns.some(pattern => password.includes(pattern))) {
        strength -= 20;
    };

    if (/(.)\1{2,}/.test(password)) strength -= 10;


    return Math.min(strength, 100);
};