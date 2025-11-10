const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

try {
  require("electron-reloader")(module);
} catch (err) {
  console.error("Error setting up electron-reloader:", err);
}

const createWindow = () => {
  const win = new BrowserWindow({
    show: false, // Start hidden
  }); 
  win.maximize(); // Maximize the window on creation
  win.loadFile("index.html");
};

app.whenReady().then(() => {
  createWindow();

});

//close app when all windows are closed
app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit()
  })