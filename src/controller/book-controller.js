const BookModle = require("../model/book-model");

const getAllBook = async (req, res) => {

    try{

        const [data] = await BookModle.getAllBook();

        res.status(200).json({
            message: "Get all books",
            data: data
        });


        if(data.length === 0) {
            res.status(404).json({
                message: "No books found"
            })
        }


    }catch(err){
        res.status(500).json({
            message: "Error while getting all books",
            error: err.message
        })
    }




}

const getGenres = async (req, res) => {

    try{

        const [data] = await BookModle.getGenres();

        res.status(200).json({
            message: "Get all genres",
            data: data
        });

        if(data.length === 0) {
            res.status(404).json({
                message: "No genres found"
            })
        }


    }catch(err){
        res.status(500).json({
            message: "Error while getting genres",
            error: err.message
        })
    }

}


const getBookAuthor = async (req, res) => {

    try{

        const [data] = await BookModle.getBookAuthor();

        res.status(200).json({
            message: "Get all authors",
            data: data
        })

        if(data.length === 0) {
            res.status(404).json({
                message: "No authors found"
            })
        }

    }catch(err){
        res.status(500).json({
            message: "Error while getting authors",
            error: err.message
        })
    }


}


module.exports = {
    getAllBook,
    getGenres,
    getBookAuthor
}