import { describe, it, expect, vi, afterEach } from "vitest";
import { openBlock } from "../src/block-navigation.js";

function mockRoamUi() {
  const ui = {
    mainWindow: { openBlock: vi.fn() },
    rightSidebar: { addWindow: vi.fn() },
  };
  globalThis.window = { roamAlphaAPI: { ui } };
  return ui;
}

afterEach(() => {
  delete globalThis.window;
});

describe("openBlock", () => {
  it("zooms into the block in the main window by default", async () => {
    const ui = mockRoamUi();

    await openBlock({ blockUid: "b1", inSidebar: false });

    expect(ui.mainWindow.openBlock).toHaveBeenCalledWith({ block: { uid: "b1" } });
    expect(ui.rightSidebar.addWindow).not.toHaveBeenCalled();
  });

  it("opens the block in the right sidebar when requested", async () => {
    const ui = mockRoamUi();

    await openBlock({ blockUid: "b1", inSidebar: true });

    expect(ui.rightSidebar.addWindow).toHaveBeenCalledWith({
      window: { type: "block", "block-uid": "b1" },
    });
    expect(ui.mainWindow.openBlock).not.toHaveBeenCalled();
  });
});
