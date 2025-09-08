const BaseError = require('../error/baseError');

const roleMiddleware = (rolesAllowed) => (req, res, next) => {
  const userRoles = req.user?.roles || [];

  const hasRole = userRoles.some((role) => rolesAllowed.includes(role));

  if (!hasRole) {
    return next(new BaseError('AuthorizationError', 403, 'Access denied'));
  }

  next();
};

module.exports = roleMiddleware;
