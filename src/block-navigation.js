// Opens a source block the way Roam's own references do: zoomed into the main
// window, or in the right sidebar on shift-click.
export function openBlock({ blockUid, inSidebar }) {
  return inSidebar ? openInSidebar(blockUid) : openInMainWindow(blockUid);
}

function openInMainWindow(blockUid) {
  return window.roamAlphaAPI.ui.mainWindow.openBlock({ block: { uid: blockUid } });
}

function openInSidebar(blockUid) {
  return window.roamAlphaAPI.ui.rightSidebar.addWindow({
    window: { type: "block", "block-uid": blockUid },
  });
}
