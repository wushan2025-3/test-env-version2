// env set:
// abc: 1 plain
// Abc: 2 secret

// er get: decrypted
// abc: 1
// Abc: 2
// ABC: undefined

export default {
  async fetch(request, context, env) {
    const TEST_KEY_PLAIN = env.TEST_KEY_PLAIN;
    const TEST_KEY_SECRET = env.TEST_KEY_SECRET;

    return new Response(`Get TEST_KEY_PLAIN: ${TEST_KEY_PLAIN} and TEST_KEY_SECRET: ${TEST_KEY_SECRET} successfully!`);
  },
};
