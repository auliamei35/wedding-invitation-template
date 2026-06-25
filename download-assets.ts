import fs from "fs";
import path from "path";

const ASSETS = {
  music: [
    {
      url: "https://ccrma.stanford.edu/~jos/mp3/pno-cs.mp3",
      dest: "public/assets/music/wedding-song.mp3"
    }
  ],
  images: [
    {
      url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600&h=600",
      dest: "public/assets/images/mempelai-pria.jpg"
    },
    {
      url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600&h=600",
      dest: "public/assets/images/mempelai-wanita.jpg"
    },
    {
      url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=700",
      dest: "public/assets/images/gallery-1.jpg"
    },
    {
      url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&q=80&w=600",
      dest: "public/assets/images/gallery-2.jpg"
    },
    {
      url: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=600",
      dest: "public/assets/images/gallery-3.jpg"
    },
    {
      url: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&q=80&w=700",
      dest: "public/assets/images/gallery-4.jpg"
    },
    {
      url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=700",
      dest: "public/assets/images/gallery-5.jpg"
    },
    {
      url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=600",
      dest: "public/assets/images/gallery-6.jpg"
    }
  ]
};

async function downloadFile(url: string, dest: string) {
  const dir = path.dirname(dest);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  console.log(`Downloading ${url} to ${dest}...`);
  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept": "*/*"
      }
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch ${url}: ${response.statusText}`);
    }
    const buffer = await response.arrayBuffer();
    fs.writeFileSync(dest, Buffer.from(buffer));
    console.log(`Successfully saved ${dest}`);
  } catch (err: any) {
    console.error(`Error saving ${dest}:`, err?.message || err);
    throw err;
  }
}

async function main() {
  console.log("Starting assets download process...");
  try {
    for (const item of ASSETS.music) {
      await downloadFile(item.url, item.dest);
    }
    for (const item of ASSETS.images) {
      await downloadFile(item.url, item.dest);
    }
    console.log("All wedding assets downloaded successfully to /public/assets!");
  } catch (err) {
    console.error("Asset downloading process failed:", err);
    process.exit(1);
  }
}

main();
