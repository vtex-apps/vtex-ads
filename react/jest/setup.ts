// axios 1.x exposes its CommonJS builds only through the package `exports`
// field, which jest 25 (pinned by @vtex/test-tools) cannot resolve, so it
// would load the ESM entry and fail to parse it. Load the real axios from its
// CommonJS browser build (XHR adapter) instead.
jest.mock('axios', () => jest.requireActual('axios/dist/browser/axios.cjs'))
