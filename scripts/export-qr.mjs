import fs from "node:fs/promises";
import path from "node:path";
import QRCode from "qrcode";

const BASE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://identity.quenoxa.com"
).replace(/\/+$/, "");

const MEMBERS = [
  { slug: "apin", name: "Apin Suresh", designation: "Co-Founder & CMO" },
  { slug: "ashwin", name: "Ashwin S", designation: "Founder & CEO" },
  { slug: "aswani", name: "Aswani C", designation: "Co-Founder & CTO" },
  { slug: "mareson", name: "MARESON K", designation: "CO-FOUNDER & CBO" },
  { slug: "kahled", name: "KAHLED M", designation: "CO-FOUNDER & COO" },
];

const OUTPUT_DIR = path.resolve(process.cwd(), "qr-exports");

async function main() {
  await fs.mkdir(path.join(OUTPUT_DIR, "svg"), { recursive: true });
  await fs.mkdir(path.join(OUTPUT_DIR, "png"), { recursive: true });

  for (const member of MEMBERS) {
    const url = `${BASE_URL}/${member.slug}`;
    const svgPath = path.join(OUTPUT_DIR, "svg", `quenoxa-${member.slug}.svg`);
    const pngPath = path.join(
      OUTPUT_DIR,
      "png",
      `quenoxa-${member.slug}-1200px.png`
    );

    const svg = await QRCode.toString(url, {
      type: "svg",
      errorCorrectionLevel: "H",
      margin: 2,
      color: {
        dark: "#141619",
        light: "#FFFFFF",
      },
    });
    await fs.writeFile(svgPath, svg, "utf8");

    await QRCode.toFile(pngPath, url, {
      width: 1200,
      errorCorrectionLevel: "H",
      margin: 2,
      color: {
        dark: "#141619",
        light: "#FFFFFF",
      },
    });

    console.log(`Generated QR assets for ${member.name} (${url})`);
  }
}

main().catch((err) => {
  console.error("Failed to export QR codes:", err);
  process.exit(1);
});
