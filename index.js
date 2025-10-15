const { app, BrowserWindow, /* ipcMain */
webContents } = require("electron");
const path = require("path");



function createWindow() {
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        frame: true,

        webPreferences: {
            webviewTag: true,
        },
    });

    win.loadFile("index.html");
}

app.whenReady().then(() => {
    createWindow();

    app.on("activate", () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

/*
ipcMain.on('close', () => {
  app.quit()
})
*/

