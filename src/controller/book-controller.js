const BookModel = require("../model/book-model");

const getAllBook = async (req, res) => {

    try{

        const [data] = await BookModel.getAllBook();

        data.forEach(book => {

        book.authors = book.authors
        ? book.authors.split(",")
        : [];

        book.genres = book.genres
        ? book.genres.split(",")
        : [];

});

        res.status(200).json({
            success: true,
            message: "Get all books",
            data: data
        });


        if(data.length === 0) {
            res.status(404).json({
                success: false,
                message: "No books found"
            })
        }


    }catch(err){
        res.status(500).json({
            success: false,
            message: "Error while getting all books",
            error: err.message
        })
    }

}

/////////////////////////////////////////////////////

const addBook = async (req, res)  =>{


    const {title, description, publisherId, publishedYear, isbn, stock, coverImage, pages, authors, genres} = req.body;


    if(!title || !publisherId || !publishedYear || !isbn || stock == null || !pages || !authors || !genres) {
        return res.status(400).json({
            success: false,
            message: "Title, publisherId, publishedYear, isbn, stock, and pages are required"
        })
    }


    try{

        //cek isbn
        const [book] = await BookModel.getBookByISBN(isbn);

        if (book.length > 0) {
            return res.status(409).json({
            success: false,
            message: "Book with this ISBN already exists"
            });
        }

        const [result] = await BookModel.addBook({
            title,
            description : description ?? null,
            publisherId,
            publishedYear,
            isbn,
            stock,
            coverImage : coverImage ?? null,
            pages
        });

        const bookId = result.insertId;

        //generate book code
        const codeBook = `BK${String(bookId).padStart(4, "0")}`;

        await BookModel.updateBookCode(bookId, codeBook);

        //add authors
        for (const authorId of authors) {
            await BookModel.addBookAuthor(bookId, authorId);
        }

        //add genres
        for (const genreId of genres) {
            await BookModel.addBookGenre(bookId, genreId);
        }

        return res.status(201).json({
            success: true,
            message: "Book added successfully",
            data: {
                id: bookId,
                code: codeBook,
                title,
                description,
                publisherId,
                publishedYear,
                isbn,
                stock,
                coverImage,
                pages,
                authors,
                genres
            }
        });


    }catch(err){
        res.status(500).json({
            success: false,
            message: "Error while adding book",
            error: err.message
        })
    }

}


////////////////////////////////////////////////////



// const getPublisher = async (req, res) =>{

//     try{

//         const [data] = await BookModel.getPublisher();

//         if(data.length === 0) {
//             res.status(404).json({
//                 success: false,
//                 message: "No publishers found"
//             })
//         }

//         res.status(200).json({
//             success: true,
//             message: "Get all publishers",
//             data: data
//         });

//     }catch(err){
//         res.status(500).json({
//             success: false,
//             message: "Error while getting publishers",
//             error: err.message
//         })
//     }

// }


// const addPublisher = async (req, res) =>{

//     const {name, address, website} = req.body;

//     if(!name ) {
//         return res.status(400).json({
//             success: false,
//             message: "Name is required"
//         })
//     }


//     try{
//         //cek publisher
//         const [publisher] = await BookModel.getPublisherByName(name);

//         if (publisher.length > 0) {
//             return res.status(409).json({
//             success: false,
//             message: "Publisher already exists"
//             });
//         }

//         const [result] = await BookModel.addPublisher({
//             name,
//             address : address ?? null,
//             website : website ?? null
//         });


//         //post publisher
//         const publisherId = result.insertId;

//         const codePublisher = `PB${String(publisherId).padStart(4, "0")}`;

//         await BookModel.updatePublisherCode(
//             publisherId, 
//             codePublisher
//         );


//         return res.status(201).json({
//             success: true,
//             message: "Publisher added successfully",
//             data: {
//                 id: publisherId,
//                 code: codePublisher,
//                 name,
//                 address,
//                 website
//             }
//         })

//     }catch(err){
//         res.status(500).json({
//             success: false,
//             message: "Error while adding publisher",
//             error: err.message
//         })
//     }

// }

// const getGenres = async (req, res) => {

//     try{

//         const [data] = await BookModel.getGenres();

//         res.status(200).json({
//             success : true,
//             message: "Get all genres",
//             data: data
//         });

//         if(data.length === 0) {
//             res.status(404).json({
//                 success: false,
//                 message: "No genres found"
//             })
//         }


//     }catch(err){
//         res.status(500).json({
//             success: false,
//             message: "Error while getting genres",
//             error: err.message
//         })
//     }

// }

// const addGenre = async (req, res) => {

//     const {name} = req.body;

//     if(!name) {
//         return res.status(400).json({
//             success: false,
//             message: "Name is required"
//         })
//     }

//     try{

//           //cek genre
//         const [genre] = await BookModel.getGenreByName(name);

//         if (genre.length > 0) {
//             return res.status(409).json({
//             success: false,
//             message: "Genre already exists"
//             });
//         }

//         const [result] = await BookModel.addGenre(name);

//         const genreId = result.insertId;

//         const codeGenre = `GE${String(genreId).padStart(4, "0")}`;

//         await BookModel.updateGenreCode(genreId, codeGenre);

//         res.status(201).json({
//             success: true,
//             message: "Genre added successfully",
//             data: {
//                 id: genreId,
//                 code: codeGenre,
//                 name
//             }
//         })

//     } catch(err){
//         res.status(500).json({
//             success: false,
//             message: "Error while adding genre",
//             error: err.message
//         })
//     }


// }
 

// const getBookAuthor = async (req, res) => {

//     try{

//         const [data] = await BookModel.getBookAuthor();

//         res.status(200).json({
//             success: true,
//             message: "Get all authors",
//             data: data
//         })

//         if(data.length === 0) {
//             res.status(404).json({
//                 success: false,
//                 message: "No authors found"
//             })
//         }

//     }catch(err){
//         res.status(500).json({
//             message: "Error while getting authors",
//             error: err.message
//         })
//     }
// }

//     const addAuthor = async (req, res) => {

//     const {name, bio} = req.body;

//     if( !name ) {
//         return res.status(400).json({
//             success: false,
//             message: "Name is required"
//         })
//     }

//     try{

        

//         const [result] = await BookModel.addAuthor({
//             name, 
//             bio : bio ?? null
//         });

//         const authorId = result.insertId;

//         const codeAuthor = `AU${String(authorId).padStart(4, "0")}`;

//         await BookModel.updateAuthorCode(authorId, codeAuthor);

//         res.status(201).json({
//             success: true,
//             message: "Author added successfully",
//             data: {
//                 id: authorId,
//                 code: codeAuthor,
//                 name: name,
//                 bio: bio
//             }
//         })

//     } catch(err){
//         res.status(500).json({
//             success: false,
//             message: "Error while adding author",
//             error: err.message
//         })
//     }


// }





module.exports = {
    getAllBook,
    addBook,

    // addPublisher,
    // getPublisher,
    // getGenres,
    // addGenre,
    // getBookAuthor,
    // addAuthor
}