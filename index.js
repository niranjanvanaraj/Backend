const express = require ('express')
const cors = require ('cors')
const mongoose = require ('mongoose')
const dotenv = require ('dotenv')
const dns = require ('dns')

dotenv.config();
dns.setServers(['8.8.8.8' , '1.1.1.1'])

const app =express();

app.use(express.json())
app.use(cors())
app.listen(process.env.PORT, '0.0.0.0')

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Mongodb connected at http://localhost:4000 ")
})
.catch((err)=> console.log(err))

const product_schema = new mongoose.Schema({
    name : String,
    category : String,
    price : String,
    discountedprice : String,
    offerpercentage : String,
    rating : Number,
    ratinguser : Number,
    image : String,
    description : String,
    stock : Number

})
const product = mongoose.model('product' , product_schema)

app.post('/Addproducts', async (req,res) => {
    const post_data = await product.create(req.body)
    res.json(post_data)
    console.log(req.body)
})

app.get('/Addproducts' ,async (req,res)=>{
    const get_data = await product.find()
    res.send(get_data)
})