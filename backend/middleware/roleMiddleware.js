// middleware/roleMiddleware.js
// const roleMiddleware = (requiredRole) => {
//   return (req, res, next) => {
//     if (req.user?.role !== requiredRole) {
//       return res.status(403).json({ message: "Access denied: Insufficient permissions" });
//     }
//     next();
//   };
// };

// module.exports = roleMiddleware;

const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Access denied: Insufficient permissions"
      });
    }
    next();
  };
};

module.exports = roleMiddleware;