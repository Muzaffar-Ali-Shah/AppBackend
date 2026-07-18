const asynchandler = (requestHandler) => (req, res, next) =>{
 return Promise.resolve(requestHandler(req, res, next)).catch((err => next(err))) // next is liye hay k agay kisi ko pass karana ho k lo bhai tum kam karlo
}

export {asynchandler}



// const asynchandler = (fn) => async (req,res,next) =>{
//     try {
//         await fn(req,res,next)
//     } catch (error) {
//         res.status(err.code||500,res.json{                //ye second tareqy hay
//             success:false,
//             message: err.message
//         })
//     }
// }