const authorize = (allowedLevels = [], allowedGroups = []) => {

    return (req, res, next) => {

        // pastikan auth.js sudah dijalankan
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        const userLevel = req.user.level;
        const userGroup = req.user.group;

        if (
            allowedLevels.length > 0 &&
            !allowedLevels.includes(userLevel)
        ) {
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

        next();
    };

};

module.exports = authorize;