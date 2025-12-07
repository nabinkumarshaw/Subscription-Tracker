import {Router} from 'express'
import { getUser, user } from '../controller/user.controller.js';

const userRouter = Router();

userRouter.get('/',getUser)

userRouter.get('/:id',user)

userRouter.post('/',(req,res)=>{
    res.send({
        title:"create user"
    })
})

userRouter.put('/:id',(req,res)=>{
    res.send({
        title:"update user"
    })
})


userRouter.delete('/',(req,res)=>{
    res.send({
        title:"delete user"
    })
})

export default userRouter;