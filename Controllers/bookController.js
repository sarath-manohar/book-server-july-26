const books = require('../Model/bookModel')
const stripe = require('stripe')(process.env.STRIPE_SECRET);
const { GoogleGenerativeAI } = require('@google/generative-ai')

// addBookController
exports.addBookController = async (req, res) => {
    console.log("inside addBook Controller");
    // book details
    const { title, author, pages, imageURL, price, discountPrice, abstract, publisher, isbn, language, category } = req.body
    const uploadImages = req.files.map(item => item.filename)
    const sellerMail = req.payload
    //    console.log( title, author, pages, imageURL, price, discountPrice, abstract, publisher, isbn, language, category,uploadImages,sellerMail);
    // find book already in db
    const existingBook = await books.findOne({ title, sellerMail })
    if (existingBook) {
        res.status(409).json("book already exist... add another one")
    } else {
        //  add book to db
        const newBook = await books.create({
            title, author, pages, imageURL, price, discountPrice, abstract, publisher, isbn, language, category, uploadImages, sellerMail
        })
        res.status(201).json(newBook)
    }

}

// getHomeBooksController
exports.getHomeBooksController = async (req, res) => {
    console.log("inside get HomeBooks Controller");
    const homeBooks = await books.find().sort({ _id: -1 }).limit(4)
    res.status(200).json(homeBooks)

}
// getAllBooksController
exports.getAllBooksController = async (req, res) => {
    console.log("inside get AllBooks Controller");
    const loginUserMail = req.payload
    const searchKey = req.query.search
    const allBooks = await books.find({ sellerMail: { $ne: loginUserMail }, title: { $regex: searchKey, $options: "i" } })
    res.status(200).json(allBooks)
}

// getUserUploadBooksController
exports.getUserUploadBooksController = async (req, res) => {
    console.log("inside get UserUploadBooks Controller");
    const loginUserMail = req.payload
    const userUploadBooks = await books.find({ sellerMail: loginUserMail })
    res.status(200).json(userUploadBooks)
}

// user bought books

exports.getUserPurchasedBooksController = async (req, res) => {
    console.log("inside get UserUploadBooks Controller");
    const loginUserMail = req.payload
    const purchasedBooks = await books.find({ buyerMail: loginUserMail })
    res.status(200).json(purchasedBooks)
}
// removeBooksController

exports.removeBooksController = async (req, res) => {
    console.log("inside remove Books Controller");
    const { id } = req.params
    const loginUserMail = req.payload
    const removeBooks = await books.findByIdAndDelete({ _id: id })
    res.status(200).json(removeBooks)
}
// viewBooksController

exports.viewBooksController = async (req, res) => {
    console.log("inside View Books Controller");
    const { id } = req.params
    const viewBook = await books.findById({ _id: id })
    res.status(200).json(viewBook)
}

// getAllBooksController
exports.getBooksController = async (req, res) => {
    console.log("inside get AllBooks Controller");
    const allBooks = await books.find()
    res.status(200).json(allBooks)
}
// BookStatusController
exports.BookStatusController = async (req, res) => {
    console.log("inside BookStatus Controller");
    const { id } = req.params
    const bookDetail = await books.findById({ _id: id })
    bookDetail.status = "approved"
    await bookDetail.save()
    res.status(200).json(bookDetail)
}

// makePayment
exports.bookPaymentController = async (req, res) => {
    console.log("inside bookPayment Controller");
    const { id } = req.params
    const buyerMail = req.payload
    const bookDetails = await books.findById({ _id: id })
    bookDetails.status = 'sold'
    bookDetails.buyerMail = buyerMail

    //    checkout session
    const line_items = [{
        price_data: {
            currency: 'usd',
            product_data: {
                name: bookDetails.title,
            },
            unit_amount: Math.round(bookDetails.discountPrice * 100)
        },
        quantity: 1

    }]
    const session = await stripe.checkout.sessions.create({
        success_url: 'http://localhost:5173/payment-success',
        cancel_url: 'http://localhost:5173/payment-failed',
        line_items,
        mode: 'payment',
        // payment_method_types: ['card']
    });
    console.log(session);
    session.url && await bookDetails.save()
    res.status(200).json({ checkOut: session.url })

}

// generativeAI
exports.generativeAiController = async (req, res) => {
    console.log("inside generativeAiController");
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
    const { title } = req.body
    console.log(title);


    const model = genAI.getGenerativeModel({
        model: "gemini-3.5-flash"
    })

    const result = await model.generateContent(`Give me a short abstract of the given book :${title}`)

    const reply = result.response

    res.status(200).json({
        success: true,
        user: title,
        // reply
        content: reply.candidates[0].content.parts[0].text
    })

}