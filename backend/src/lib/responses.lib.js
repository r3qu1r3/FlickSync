export const internalError = (res, error) => {
    if (process.env.NODE_ENV == "dev") console.error(error);

    return res.status(400).json({ 
        message : "Internal server error."
    })
}

export const notAuthorized = (res) => {
    return res.status(401).json({
        message: "Unauthorized to acess this route."
    })
}