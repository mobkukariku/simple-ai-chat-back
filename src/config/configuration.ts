export default () => {
  const port = parseInt(process.env.PORT || '3000', 10);
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error(
      'OPENAI_API_KEY is not configured in environment variables',
    );
  }

  return {
    port,
    openai: {
      apiKey,
    },
  };
};
