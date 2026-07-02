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

module.exports = {
    getPublisher,
    addPublisher,
    getGenres,
    addGenre,
    getBookAuthor,
    addAuthor,


}