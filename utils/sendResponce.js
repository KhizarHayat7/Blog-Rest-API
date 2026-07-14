export const sendResponce = (res, statusCode,  contentType,data ) => {
    res.statusCode = statusCode;
    if( contentType === "application/json"){
        res.setHeader('Content-Type', contentType);
        res.end(JSON.stringify(data))
        return true 
    }
    res.setHeader('Content-Type', contentType);
    res.end(data);
    return true 
}