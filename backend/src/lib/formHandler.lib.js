import mysql from "mysql2";

export const getSanitizedFormData = (body) => {
    let sanitizedFormData = { }; 
    const formKeys = Object.keys(body);

    for (const key of formKeys) {
        sanitizedFormData[key] = body[key];
    }

    return sanitizedFormData;
}

// Checks both if the key exists and the minimum length of the field
// @formData { ... }
// @rules { key: minLength }
// return bool || error { message: ' ' }
export const validateFormData = (formData, rules, res) => {
    for (const field in rules) {
        const minLength = rules[field];
        const value = formData[field];

        if (!value) {
            return { message: `${field} is required.` };
        }

        if (value.length < minLength) {
            return { message: `${field} must be at least ${minLength} characters long.` };
        }
    }
    
    return true;
};
