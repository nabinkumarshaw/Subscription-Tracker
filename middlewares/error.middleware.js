const errorMiddleware = (err, req, res, next) => {
    try{
        let error = {...err};
        error.message = err.message;

        console.log(err.name);
    }
    catch(error){
        res.status(500).send({
            success: false,
            message: "Internal Server Error"
        });
    }
    next();
}

export default errorMiddleware;