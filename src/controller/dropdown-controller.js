const DropdownModel = require("../model/dropdown-model");

const getPublisher = async (req, res) =>{

    try{

        const [data] = await DropdownModel.getPublisher();

        if(data.length === 0) {
            res.status(404).json({
                success: false,
                message: "No publishers found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Get all publishers",
            data: data
        });

    }catch(err){
        res.status(500).json({
            success: false,
            message: "Error while getting publishers",
            error: err.message
        })
    }

}

const getPublisherPagination = async (req, res) => {

    const page = Number(req.body.page) || 1;
    const limit = Number(req.body.limit) || 10;
    const keyword = req.body.keyword?.trim() || "";

    const offset = (page - 1) * limit;

    try {

        const [
            [countRows],
            [data]
        ] = await Promise.all([

            DropdownModel.countPublisherPagination(keyword),

            DropdownModel.getPublisherPagination(
                limit,
                offset,
                keyword
            )

        ]);

        const totalData = countRows[0].total;

        if (data.length === 0) {

            return res.status(404).json({
                success: false,
                message: "No publishers found"
            });

        }

        return res.status(200).json({

            success: true,

            message: "Get publishers",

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

            message: "Error while getting publishers",

            error: err.message

        });

    }

};


const addPublisher = async (req, res) =>{

    const {name, address, website} = req.body;

    if(!name ) {
        return res.status(400).json({
            success: false,
            message: "Name is required"
        })
    }


    try{
        //cek publisher
        const [publisher] = await DropdownModel.getPublisherByName(name);

        if (publisher.length > 0) {
            return res.status(409).json({
            success: false,
            message: "Publisher already exists"
            });
        }

        const [result] = await DropdownModel.addPublisher({
            name,
            address : address ?? null,
            website : website ?? null
        });


        //post publisher
        const publisherId = result.insertId;

        const codePublisher = `PB${String(publisherId).padStart(4, "0")}`;

        await DropdownModel.updatePublisherCode(
            publisherId, 
            codePublisher
        );


        return res.status(201).json({
            success: true,
            message: "Publisher added successfully",
            data: {
                id: publisherId,
                code: codePublisher,
                name,
                address,
                website
            }
        })

    }catch(err){
        res.status(500).json({
            success: false,
            message: "Error while adding publisher",
            error: err.message
        })
    }

}

const updatePublisher = async (req, res) => {

    const {
        id_publisher,
        name,
        address,
        website
    } = req.body;

    if (!id_publisher || !name) {
        return res.status(400).json({
            success: false,
            message: "Publisher ID and name are required"
        });
    }

    try {

        await DropdownModel.updatePublisher(
            {
                name,
                address: address ?? null,
                website: website ?? null
            },
            id_publisher
        );

        return res.status(200).json({
            success: true,
            message: "Publisher updated successfully",
            data: {
                id_publisher,
                name,
                address,
                website
            }
        });

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: "Error updating publisher",
            error: err.message
        });

    }

};



const getGenres = async (req, res) => {

    try{

        const [data] = await DropdownModel.getGenres();

        res.status(200).json({
            success : true,
            message: "Get all genres",
            data: data
        });

        if(data.length === 0) {
            res.status(404).json({
                success: false,
                message: "No genres found"
            })
        }


    }catch(err){
        res.status(500).json({
            success: false,
            message: "Error while getting genres",
            error: err.message
        })
    }

}

const getGenrePagination = async (req, res) => {

    const page = Number(req.body.page) || 1;
    const limit = Number(req.body.limit) || 10;
    const keyword = req.body.keyword?.trim() || "";

    const offset = (page - 1) * limit;

    try {

        const [
            [countRows],
            [data]
        ] = await Promise.all([

            DropdownModel.countGenrePagination(keyword),

            DropdownModel.getGenrePagination(
                limit,
                offset,
                keyword
            )

        ]);

        const totalData = countRows[0].total;

        if (data.length === 0) {

            return res.status(404).json({
                success: false,
                message: "No genres found"
            });

        }

        return res.status(200).json({

            success: true,

            message: "Get genres",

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

            message: "Error while getting genres",

            error: err.message

        });

    }

};

const addGenre = async (req, res) => {

    const {name} = req.body;

    if(!name) {
        return res.status(400).json({
            success: false,
            message: "Name is required"
        })
    }

    try{

          //cek genre
        const [genre] = await DropdownModel.getGenreByName(name);

        if (genre.length > 0) {
            return res.status(409).json({
            success: false,
            message: "Genre already exists"
            });
        }

        const [result] = await DropdownModel.addGenre(name);

        const genreId = result.insertId;

        const codeGenre = `GE${String(genreId).padStart(4, "0")}`;

        await DropdownModel.updateGenreCode(genreId, codeGenre);

        res.status(201).json({
            success: true,
            message: "Genre added successfully",
            data: {
                id: genreId,
                code: codeGenre,
                name
            }
        })

    } catch(err){
        res.status(500).json({
            success: false,
            message: "Error while adding genre",
            error: err.message
        })
    }


}

const updateGenre = async (req, res) => {

    const {
        genre_id,
        name
    } = req.body;

    if (!genre_id || !name) {

        return res.status(400).json({
            success: false,
            message: "Genre ID and name are required"
        });

    }

    try {

        await DropdownModel.updateGenre(
            name,
            genre_id
        );

        return res.status(200).json({

            success: true,
            message: "Genre updated successfully",
            data: {
                genre_id,
                name
            }

        });

    } catch (err) {

        return res.status(500).json({

            success: false,
            message: "Error updating genre",
            error: err.message

        });

    }

};
 

const getBookAuthor = async (req, res) => {

    try{

        const [data] = await DropdownModel.getBookAuthor();

        res.status(200).json({
            success: true,
            message: "Get all authors",
            data: data
        })

        if(data.length === 0) {
            res.status(404).json({
                success: false,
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

const getAuthorPagination = async (req, res) => {

    const page = Number(req.body.page) || 1;
    const limit = Number(req.body.limit) || 10;
    const keyword = req.body.keyword?.trim() || "";

    const offset = (page - 1) * limit;

    try {

        const [
            [countRows],
            [data]
        ] = await Promise.all([

            DropdownModel.countAuthorPagination(keyword),

            DropdownModel.getAuthorPagination(
                limit,
                offset,
                keyword
            )

        ]);

        const totalData = countRows[0].total;

        if (data.length === 0) {

            return res.status(404).json({
                success: false,
                message: "No authors found"
            });

        }

        return res.status(200).json({

            success: true,

            message: "Get authors",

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

            message: "Error while getting authors",

            error: err.message

        });

    }

};

    const addAuthor = async (req, res) => {

    const {name, bio} = req.body;

    if( !name ) {
        return res.status(400).json({
            success: false,
            message: "Name is required"
        })
    }

    try{

        

        const [result] = await DropdownModel.addAuthor({
            name, 
            bio : bio ?? null
        });

        const authorId = result.insertId;

        const codeAuthor = `AU${String(authorId).padStart(4, "0")}`;

        await DropdownModel.updateAuthorCode(authorId, codeAuthor);

        res.status(201).json({
            success: true,
            message: "Author added successfully",
            data: {
                id: authorId,
                code: codeAuthor,
                name: name,
                bio: bio
            }
        })

    } catch(err){
        res.status(500).json({
            success: false,
            message: "Error while adding author",
            error: err.message
        })
    }


}

const updateAuthor = async (req, res) => {

    const {
        id_author,
        name,
        bio
    } = req.body;

    if (!id_author || !name) {

        return res.status(400).json({
            success: false,
            message: "Author ID and name are required"
        });

    }

    try {

        await DropdownModel.updateAuthor(
            {
                name,
                bio: bio ?? null
            },
            id_author
        );

        return res.status(200).json({

            success: true,
            message: "Author updated successfully",
            data: {
                id_author,
                name,
                bio
            }

        });

    } catch (err) {

        return res.status(500).json({

            success: false,
            message: "Error updating author",
            error: err.message

        });

    }

};

module.exports = {
    getPublisher,
    addPublisher,
    updatePublisher,
    getPublisherPagination,
    

    getGenres,
    addGenre,
    updateGenre,
    getGenrePagination,
    

    getBookAuthor,
    addAuthor,
    updateAuthor,
    getAuthorPagination,


}