const {z} = require('zod')
let product = z.object({
    title: z.string(),
    price: z.number().min(1),
    image: z.string()
})

let validate=(req,res,next)=>{
  let productvalidation = productzodschema.safeParse(productinfo)
  if(!productvalidation) return res.status(400).json({
      msg:"Validation Failed"
  }) 
  next();
}

module.exports=validate 
