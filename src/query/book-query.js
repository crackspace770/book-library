
const BOOK_SELECT_QUERY = `
    SELECT
        b.id_book,
        b.code_book,
        b.title,
        b.description,
        b.published_year,
        b.isbn,
        b.stock,
        b.cover_image,
        b.pages,
        b.created_at,

        p.id_publisher,
        p.code_publisher,
        p.name_publisher,

        GROUP_CONCAT(
            DISTINCT CONCAT(a.id_author, '|', a.name_author)
            ORDER BY a.id_author
        ) AS authors,

        GROUP_CONCAT(
            DISTINCT CONCAT(g.genre_id, '|', g.name_genre)
            ORDER BY g.genre_id
        ) AS genres

    FROM book b

    LEFT JOIN publisher p
        ON b.id_publisher = p.id_publisher

    LEFT JOIN book_author ba
        ON b.id_book = ba.id_book

    LEFT JOIN author a
        ON ba.id_author = a.id_author

    LEFT JOIN book_genre bg
        ON b.id_book = bg.id_book

    LEFT JOIN genre g
        ON bg.genre_id = g.genre_id
`;

const BOOK_GROUP_BY = `
    GROUP BY
        b.id_book,
        b.code_book,
        b.title,
        b.description,
        b.published_year,
        b.isbn,
        b.stock,
        b.cover_image,
        b.pages,
        b.created_at,
        p.id_publisher,
        p.code_publisher,
        p.name_publisher
`;

module.exports = {
    BOOK_SELECT_QUERY,
    BOOK_GROUP_BY,

}