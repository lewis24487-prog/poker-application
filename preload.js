const { contextBridge } = require("electron");
const positionObject = require("./positions.js");

contextBridge.exposeInMainWorld("api", {
  positionObject,
});