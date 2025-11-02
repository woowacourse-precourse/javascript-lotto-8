const retry = async (task, onError) => {
  try {
    return await task();
  } catch (error) {
    onError(error.message);
    return retry(task, onError);
  }
};

export default retry;
