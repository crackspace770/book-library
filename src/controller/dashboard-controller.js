const DashboardModel = require("../model/dashboard-model.js");


const getDashboard = async (req, res) => {

    try {

        const [
            [users],
            [books],
            [availableBooks],
            [borrowedBooks],
            [activeBorrow],
            [returnedBorrow],
            [overdueBorrow],
            [publishers],
            [authors],
            [genres]
        ] = await Promise.all([

            DashboardModel.getTotalUsers(),
            DashboardModel.getTotalBooks(),
            DashboardModel.getAvailableBooks(),
            DashboardModel.getBorrowedBooks(),
            DashboardModel.getActiveBorrow(),
            DashboardModel.getReturnedBorrow(),
            DashboardModel.getOverdueBorrow(),
            DashboardModel.getTotalPublisher(),
            DashboardModel.getTotalAuthor(),
            DashboardModel.getTotalGenre()

        ]);

        return res.status(200).json({
            success: true,
            message: "Dashboard loaded successfully",
            data: {
                totalUsers: users[0].total,
                totalBooks: books[0].total,
                availableBooks: Number(availableBooks[0].total) || 0,
                borrowedBooks: borrowedBooks[0].total,
                activeBorrow: activeBorrow[0].total,
                returnedBorrow: returnedBorrow[0].total,
                overdueBorrow: overdueBorrow[0].total,
                totalPublishers: publishers[0].total,
                totalAuthors: authors[0].total,
                totalGenres: genres[0].total
            }
        });

    } catch (err) {

        return res.status(500).json({
            success: false,
            message: "Error loading dashboard",
            error: err.message
        });

    }

};

module.exports = {
    getDashboard
};

