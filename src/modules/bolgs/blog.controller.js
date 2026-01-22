const createBlogs = require("./blog.service.js");

const {Router} = require("express")
const blogRouter = Router()

blogRouter.post("/create" , createBlogs)


module.exports = blogRouter