export function asyncHandler(cb) {
  return async (data) => {
    try {
      if (data) await cb(data);
      else await cb();
    } catch (error) {
      console.log(`rj_ asyncHandler error`);

      if (error.response) {
        return {
          statusCode: error.response.status,
          data: error.response.data,
          success: Number.parseInt(error.response.status.toString()) < 400
        };
      } else if (error.request) {
        console.log(`rj_ The request was made but no response was received > error.request - ${error.request}`)
      } else {
        console.log(`rj_ Something happened in setting up the request that triggered an Error > error.message - ${error.message}`);
      }

      console.log(`rj_ error.config - ${error.config}`);
    }
  };
};
