import { app, Menu, Tray, nativeImage } from "electron";

let tray: Tray | null = null;

app.dock?.hide();

app.whenReady().then(() => {
  tray = new Tray(nativeImage.createEmpty());
  tray.setTitle("🔒");
  const menu = Menu.buildFromTemplate([
    { label: "Status: Active", enabled: false },
    { type: "separator" },
    { label: "Quit", click: () => app.quit() },
  ]);
  tray.setContextMenu(menu);
});
