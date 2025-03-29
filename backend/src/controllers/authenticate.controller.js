import bcrypt from "bcryptjs"

import { validateFormData, getSanitizedFormData } from "../lib/formHandler.lib.js"
import { internalError, notAuthorized } from "../lib/responses.lib.js"
import User from '../models/user.model.js'

// santize form data then validate it 
// hash password
// create a user object check if the user already exists and then register it to the mysql database 
// set cookies and return non-sensitive data back to client 
export const signup = async (req, res) => { // POST 
    try { 
        console.log("signingup")
        // sanitize and validate form data
        const formData = getSanitizedFormData(req.body);
        const isFormValid = validateFormData(formData, { USERNAME: 4, EMAIL: 3, PASSWORD: 7 }, res);

        if (isFormValid !== true) return res.status(400).json(isFormValid);

        // hash user password 
        const passwordSalt = await bcrypt.genSalt(10); 
        const hashedPassword = await bcrypt.hash(formData.PASSWORD, passwordSalt);

        // register to database if not already registered
        const newUser = new User(formData.USERNAME, formData.EMAIL, hashedPassword);
        
        const userExists = await User.getUserFromUsernameOrEmail(formData.USERNAME, formData.EMAIL);
        if (userExists) return res.status(400).json({ message : "Account already registered" });

        // register to database and set cookies 
        await newUser.registerToDatabase(); 
        newUser.setCookies(res);

        return res.status(200).json(newUser.getSessionProfile());
    } catch (error) { 
        return internalError(res, error);
    }
}

// santize form data then validate it
// verify credentials, set cookies and return non-sensitive data back to the client
export const login = async (req, res) => { // POST 
    try {
        // sanitize and validate form data
        const formData = getSanitizedFormData(req.body);
        const isFormValid = validateFormData(formData, { USERNAME: 1, PASSWORD: 1 }, res);

        if (isFormValid !== true) return res.status(400).json(isFormValid); // validateFormData responds with an error code if not valid
        
        // authenticate user credentials in database
        // if valid user generate web token
        const loginUser = await User.getUserFromUsernameOrEmail(formData.USERNAME, formData.USERNAME);
        if (!loginUser) return res.status(400).json({ message : "Invalid credentials" });
        
        const isPasswordMatch = await bcrypt.compare(formData.PASSWORD, loginUser.Password);
        if (!isPasswordMatch) return res.status(400).json({ message : "Invalid credentials" });

        loginUser.setCookies(res);
        
        return res.status(200).json(loginUser.getSessionProfile());
    } catch (error) {
        return internalError(res, error);
    }
}

// just clears the web token from the session
export const logout = async (req, res) => {
    try {
        // remove web token from user's cookies
        res.clearCookie("token");
        return res.status(200).json({ message: "Logged out." });
    } catch (error) {
        return internalError(res, error);
    }
}

// just checks if the session user exists 
export const verifySession = async (req, res) => {
    try {
        // just checks if they exist in the current session
        if (req.user) return res.status(200).json(req.user); 
        else return res.status(403).json(notAuthorized);
    } catch (error) {
        return internalError(res, error);
    }
}