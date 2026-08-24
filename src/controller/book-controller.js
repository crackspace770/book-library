const BookModel = require("../model/book-model");

const getAllBook = async (req, res) => {

    const page = Number(req.body.page) || 1;
    const limit = Number(req.body.limit) || 10;
    const keyword = req.body.keyword?.trim() || "";

    const offset = (page - 1) * limit;

    try {

        let data;
        let countRows;

        if (keyword === "") {

            const [
                [countResult],
                [rows]
            ] = await Promise.all([
                BookModel.countBooks(),
                BookModel.getAllBook(limit, offset)
            ]);

            totalData = countResult[0].total;
            data = rows;

        } else {

            const [
                [countResult],
                [rows]
            ] = await Promise.all([
                BookModel.countSearchBooks(keyword),
                BookModel.searchBooks(keyword, limit, offset)
            ]);

            totalData = countResult[0].total;
            data = rows;

        }

        if (data.length === 0) {

            return res.status(404).json({
                success: false,
                message: "No books found"
            });

        }

        data.forEach(book => {

            book.authors = book.authors
                ? book.authors.split(",")
                : [];

            book.genres = book.genres
                ? book.genres.split(",")
                : [];

        });

        //const totalData = countRows[0].total;

        return res.status(200).json({

            success: true,
            message: "Get all books",

            pagination: {

                page,
                limit,
                totalData,
                totalPage: Math.ceil(totalData / limit)

            },

            data

        });

    } catch (err) {

        return res.status(500).json({

            success: false,
            message: "Error while getting all books",
            error: err.message

        });

    }

};

const getBookById = async (req, res) => {

    const {id} = req.body;

    if(!id) {
        return res.status(400).json({
            success: false,
            message: "Book ID is required"
        })
    }


    try{

        const [data] = await BookModel.getBookById(id);

        if(data.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Book not found"
            })
        }

        const book = data[0];

         book.authors = book.authors
            ? book.authors.split(",").map(item => {
                const [id_author, name_author] = item.split("|");

                return {
                    id_author: Number(id_author),
                    name_author
                };
            })
            : [];

        book.genres = book.genres
            ? book.genres.split(",").map(item => {
                const [genre_id, name_genre] = item.split("|");

                return {
                    genre_id: Number(genre_id),
                    name_genre
                };
            })
            : [];

            res.status(200).json({
                success: true,
                message: "Get book by ID",
                data: book
            })

    }catch(err){
        res.status(500).json({
            success: false,
            message: "Error while getting book by ID",
            error: err.message
        })
    }

}

/////////////////////////////////////////////////////

const addBook = async (req, res)  =>{


    const {
        title, 
        description, 
        publisherId, 
        publishedYear, 
        isbn, 
        stock, 
    
        pages, 
        authors, 
        genres} = req.body;

        const coverImage = req.file
            ? req.file.filename
            : null;

        const authorIds = Array.isArray(authors)
            ? authors
            : [authors];

        const genreIds = Array.isArray(genres)
            ? genres
            : [genres];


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
            coverImage,
            pages
        });

        const bookId = result.insertId;

        //generate book code
        const codeBook = `BK${String(bookId).padStart(4, "0")}`;

        await BookModel.updateBookCode(bookId, codeBook);

        //add authors
        for (const authorId of authorIds) {
            await BookModel.addBookAuthor(bookId, authorId);
        }

        //add genres
       for (const genreId of genreIds) {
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
                authors: authorIds,
                genres: genreIds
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

const updateBook = async (req, res) =>{

    const {
        id,
        title,
        description,
        publisherId,
        publishedYear,
        isbn,
        stock,
        pages,
        authors,
        genres
    } = req.body;

    const coverImage = req.file
    ? req.file.filename
    : null;

    const authorIds = Array.isArray(authors)
        ? authors
        : [authors];

    const genreIds = Array.isArray(genres)
        ? genres
        : [genres];

    //validation
    if(!id || 
        !title || 
        !publisherId || 
        !publishedYear || 
        !isbn || 
        stock == null || 
        !pages || 
        !authorIds || 
        !genreIds) {
        return res.status(400).json({
            success: false,
            message: "ID, title, publisherId, publishedYear, isbn, stock, and pages are required"
        });
    }


    try{

        //cek book by id
        const [book] = await BookModel.checkBookByID(id);

        if (book.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Book not found"
            });
        }

        //cek ISBN
        const [isbnExist] = await BookModel.getBookByISBNExceptId(isbn, id);

        if (isbnExist.length > 0) {
            return res.status(409).json({
                success: false,
                message: "Book with this ISBN already exists"
            });

        }


        //update book
        await BookModel.updateBook(
            id,{
            title,
            description : description ?? null,
            publisherId,
            publishedYear,
            isbn,
            stock,
            coverImage,
            pages
        });

        //delete book author relation
        await BookModel.deleteBookAuthor(id);

        //insert new book author relation
        for (const authorId of authorIds) {
            await BookModel.addBookAuthor(id, authorId);
        }

        //delete book genre relation
        await BookModel.deleteBookGenre(id);

        //insert new book genre relation
        for (const genreId of genreIds) {
            await BookModel.addBookGenre(id, genreId);
        }

        return res.status(200).json({
            success: true,
            message: "Book updated successfully",
            data:{
                id,
                title,
                description,
                publisherId,
                publishedYear,
                isbn,
                stock,
                coverImage,
                pages,
                authors: authorIds,
                genres: genreIds
            }
        })


    }catch(err){
        return res.status(500).json({
            success: false,
            message: "Error while updating book",
            error: err.message
        })
    }

}

const deleteBook = async (req, res) =>{

    const {id} = req.body;

    if(!id) {
        return res.status(400).json({
            success: false,
            message: "Book ID is required"
        })
    }

    try{

        await BookModel.deleteBook(id);

        return res.status(200).json({
            success: true,
            message: "Book deleted successfully"
        });

    }catch(err){
        return res.status(500).json({
            success: false,
            message: "Error while deleting book",
            error: err.message
        })
    }

}

//filtering

const getBookByPublisher = async (req, res) =>{

    const {publisherId} = req.body;

    if(!publisherId) {
        return res.status(400).json({
            success: false,
            message: "Publisher ID is required"
        })
    }

    try{

        const [data] = await BookModel.getBookByPublisher(publisherId);

        if(data.length === 0) {

            return res.status(404).json({
                success: false,
                message: "No books found for this publisher"
            })
        }

        data.forEach ( book =>{
            book.authors = book.authors
            ? book.authors.split(",")
            : [];

            book.genres = book.genres
            ? book.genres.split(",")
            : [];

        })


         return res.status(200).json({
            success: true,
            message: "Get books by publisher",
            data
        });



    }catch(err){
        return res.status(500).json({
            success: false,
            message: "Error while getting book by publisher",
            error: err.message
        })

    }

}



const getBookByGenre = async (req, res) =>{

    const {genreId} = req.body;

    if(!genreId) {
        return res.status(400).json({
            success: false,
            message: "Genre ID is required"
        })
    }

    try{

        const [data] = await BookModel.getBookByGenre(genreId);

        if(data.length === 0) {

            return res.status(404).json({
                success: false,
                message: "No books found for this genre"
            })
        }

        data.forEach ( book =>{
            book.authors = book.authors
            ? book.authors.split(",")
            : [];

            book.genres = book.genres
            ? book.genres.split(",")
            : [];

        })


         return res.status(200).json({
            success: true,
            message: "Get books by genre",
            data
        });



    }catch(err){
        return res.status(500).json({
            success: false,
            message: "Error while getting book by genre",
            error: err.message
        })

    }

}






module.exports = {
    getAllBook,
    getBookById,
    addBook,
    updateBook,
    deleteBook,
    getBookByPublisher,
    getBookByGenre


}