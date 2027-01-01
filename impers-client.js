// impers is ESM-only; load it dynamically from the CommonJS scripts.
const impers = import("impers")

/** @param {string} url */
const get = async (url) => (await impers).get(url, { impersonate: "chrome" })

module.exports = { get }