export function asyncHandler(cb) {
  return async (req, res, next) => {
    try {
      return await cb(req, res, next);
    } catch (err) {
      console.log(`rj_ ${cb.name} > err - ${err}`);
      res.status(err.statusCode || 500).json({
        success: false,
        message: err.message,
      });
    }
  };
}
