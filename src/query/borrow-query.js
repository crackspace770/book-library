
const BORROW_SELECT =`

SELECT
            br.id_borrow,
            br.code_borrow,
            br.borrow_date,
            br.due_date,
            br.returned_date,
            br.notes,
            br.status,
            br.created_at,

            u.id_user,
            u.name,

            creator.id_user AS created_by_id,
            creator.name AS created_by_name,

            GROUP_CONCAT(DISTINCT b.id_book) AS book_ids,
            GROUP_CONCAT(DISTINCT b.code_book) AS book_codes,
            GROUP_CONCAT(DISTINCT b.title) AS book_titles,
            GROUP_CONCAT(DISTINCT b.cover_image) AS book_covers,
            GROUP_CONCAT(DISTINCT b.isbn) AS book_isbns

        FROM borrow br

        LEFT JOIN users u
            ON br.id_user = u.id_user

        LEFT JOIN users creator
            ON br.created_by = creator.id_user

        LEFT JOIN borrow_detail bd
            ON br.id_borrow = bd.id_borrow

        LEFT JOIN book b
            ON bd.id_book = b.id_book

    
    `;

    const BORROW_GROUP_BY = `
    GROUP BY
        br.id_borrow,
        br.code_borrow,
        br.borrow_date,
        br.due_date,
        br.returned_date,
        br.notes,
        br.status,
        br.created_at,
        u.id_user,
        u.name,
        creator.id_user,
        creator.name
`;

const BORROW_ORDER_BY = `
    ORDER BY br.created_at DESC
`;

module.exports ={

    BORROW_SELECT,
    BORROW_GROUP_BY,
    BORROW_ORDER_BY
}