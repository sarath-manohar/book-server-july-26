const express =require('express')
const userController=require('../Controllers/userController')
const bookController=require('../Controllers/bookController')
const authMiddleWare= require('../Middleware/authMiddleware')
const adminMiddleWare= require('../Middleware/adminMiddleware')
const multerMiddleware=require('../Middleware/multerMiddleware')

const router=new express.Router()

// register
router.post('/register',userController.registerController)

// login
router.post('/login',userController.loginController)
// google-login
router.post('/google-login',userController.googleLoginController)
// get Home-book
router.get('/home-books',bookController.getHomeBooksController)

// authorised users
// router specific middleware
router.put('/update/:id',authMiddleWare,multerMiddleware.single("profilePic"),userController.editUserController)
// post book
router.post('/books',authMiddleWare,multerMiddleware.array("uploadImages"),bookController.addBookController)
// get all-book
router.get('/all-books',authMiddleWare,bookController.getAllBooksController)

// get all-book
router.get('/user-books',authMiddleWare,bookController.getUserUploadBooksController)

// get all-book
router.get('/purchased-books',authMiddleWare,bookController.getUserPurchasedBooksController)

// removeBook
router.delete('/remove-book/:id',authMiddleWare,bookController.removeBooksController)

// view-book
router.get('/view/:id',authMiddleWare,bookController.viewBooksController)
// view-book
router.put('/book/buy/:id',authMiddleWare,bookController.bookPaymentController)
//generate AI
router.post('/generate-ai',authMiddleWare,bookController.generativeAiController)


// admin authorized routes
router.get('/admin/all-books',adminMiddleWare,bookController.getBooksController)

// allUser
router.get('/admin/all-users',adminMiddleWare,userController.getAllUserController)

// updateStatus
router.put('/book-status/:id',adminMiddleWare,bookController.BookStatusController)


module.exports=router