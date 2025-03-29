import jwt from "jsonwebtoken"; 
import dotenv from 'dotenv'; dotenv.config()
import crypto from 'crypto'
import fs from "fs";

const oneDayMS = 1 * 24 * 60 * 60 * 1000;
const staticIdSalt = 199820025

export const generateWebToken = (userId, res) => {
    const token = jwt.sign({userId}, process.env.JWT_SECRET, {
        expiresIn: "1d"
    }); 

    res.cookie("token", token, {
        maxAge: oneDayMS, 
        httpOnly: true,
        sameSite: "strict", 
        secure: process.env.NODE_ENV !== "dev"
    }); 

    return token; 
};

// https://stackoverflow.com/questions/7616461/generate-a-hash-from-string-in-javascript
export const textToIdHash = (str, seed = process.env.JWT_SECRET) => {
    let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;

    for(let i = 0, ch; i < str.length; i++) {
        ch = str.charCodeAt(i);
        h1 = Math.imul(h1 ^ ch, 2654435761);
        h2 = Math.imul(h2 ^ ch, 1597334677);
    }

    h1  = Math.imul(h1 ^ (h1 >>> 16), 2246822507);
    h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2  = Math.imul(h2 ^ (h2 >>> 16), 2246822507);
    h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  
    return 4294967296 * (2097151 & h2) + (h1 >>> 0);
};

// https://stackoverflow.com/questions/8496212/node-js-fs-unlink-function-causes-eperm-error
export const deleteFolderRecursive = (path) => {
  if( fs.existsSync(path) ) {
      fs.readdirSync(path).forEach(function(file) {
        var curPath = path + "/" + file;
          if(fs.lstatSync(curPath).isDirectory()) { // recurse
              deleteFolderRecursive(curPath);
          } else { // delete file
              fs.unlinkSync(curPath);
          }
      });
      fs.rmdirSync(path);
    }
};
