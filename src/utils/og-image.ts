import { readFile } from "node:fs/promises";
import { chromium, type Browser } from "playwright";
import { createSSRApp } from "vue";
import { renderToString } from "vue/server-renderer";
import OgImage from "./OgImage.vue";
import cardCss from "/src/utils/OgImage.vue?vue&type=style&index=0&inline&lang.css";

export async function withOgImages<T>(run: (render: (title: string) => Promise<Uint8Array>) => Promise<T>) {
  const [font, icon] = await Promise.all([
    readFile("src/assets/fonts/NotoSansJP-Bold.otf").then((bytes) => bytes.toString("base64")),
    readFile("src/assets/icon.jpg").then((bytes) => `data:image/jpeg;base64,${bytes.toString("base64")}`),
  ]);
  const browser = await chromium.launch();
  try {
    return await run((title) => createOgImage(browser, title, font, icon));
  } finally {
    await browser.close();
  }
}

async function createOgImage(browser: Browser, title: string, font: string, icon: string) {
  const html = await renderToString(createSSRApp(OgImage, { title, icon }));
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  try {
    await page.setContent(`<!doctype html>${html}`);
    await page.addStyleTag({ content: String(cardCss) });
    await page.evaluate(async (font) => {
      const face = new FontFace("Noto Sans JP", `url(data:font/otf;base64,${font})`, { weight: "700" });
      document.fonts.add(await face.load());
      await document.fonts.ready;
      await Promise.all(Array.from(document.images, (image) => image.decode()));
    }, font);
    return new Uint8Array(await page.screenshot({ type: "png" }));
  } finally {
    await page.close();
  }
}
