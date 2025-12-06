export const success = (res: any, message: string, data: any = null, statusCode = 200) => {
  return res.status(statusCode).json({
    status: true,
    message,
    data,
    error: null,
  });
};

export const fail = (res: any, message: string, error: any = null, statusCode = 400) => {
  return res.status(statusCode).json({
    status: false,
    message,
    data: null,
    error,
  });
};
