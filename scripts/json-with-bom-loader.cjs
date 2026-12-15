module.exports = function jsonWithBomLoader(source) {
  const json = source.toString("utf8").replace(/^\uFEFF/, "");
  return `export default ${JSON.stringify(JSON.parse(json))};`;
};
