const authorize = (allowedLevels = [], allowedGroups = []) => {

    return (req, res, next) => {

        const userLevel = Number(req.headers["user-level"]);
        const userGroup = Number(req.headers["user-group"]);

        if (!allowedLevels.includes(userLevel)) {
            return res.status(403).json({
                success: false,
                message: "Access denied"
            });
        }

        if (
            allowedGroups.length > 0 &&
            !allowedGroups.includes(userGroup)
        ) {
            return res.status(403).json({
                success: false,
                message: "Invalid user group"
            });
        }

        req.user = {
            userLevel,
            userGroup
        };

        next();
    };

};

module.exports = authorize;