import WebTorrent from "webtorrent";
import TorrentSearchApi from "torrent-search-api";
import fs from "fs";
import path from "path";
import { deleteFolderRecursive } from '../lib/utils.lib.js'

TorrentSearchApi.enablePublicProviders();

const client = new WebTorrent();
const streamingTorrents = {};

const cleanupTorrent = (magnetLink) => {
    if (streamingTorrents[magnetLink]) {
        streamingTorrents[magnetLink].Listeners--;
        console.log(`Decremented listeners for ${magnetLink}. Remaining: ${streamingTorrents[magnetLink].Listeners}`);

        if (streamingTorrents[magnetLink].Listeners <= 0) {

        const filePath = path.join(process.env.LOCALAPPDATA, "Temp", "webtorrent", streamingTorrents[magnetLink].Torrent.name);

        streamingTorrents[magnetLink].Torrent.destroy((err) => {
            if (err) {
                console.error("Error destroying torrent:", err);
            } else {
                deleteFolderRecursive(filePath);
                console.log(`Torrent for ${magnetLink} destroyed.`);
            }
        });

        delete streamingTorrents[magnetLink];
        }
    }
};
export const videoStream = async (req, res) => {
  try {
    const { range } = req.headers;
    const { magnetLink } = req.query;

    if (!magnetLink || !range)
      return res.status(400).json({ message: "Missing fields." });

    let torrentObject = streamingTorrents[magnetLink];
    let torrent = torrentObject?.Torrent;

    if (torrent) {
      streamingTorrents[magnetLink].Listeners += 1;
    } else {
      torrent = await new Promise((resolve, reject) => {
        client.add(magnetLink, (t) => {
          streamingTorrents[magnetLink] = {
            Torrent: t,
            Listeners: 1,
          };
          resolve(t);
        });
      });
    }

    const file = torrent.files.find((f) => f.name.endsWith(".mp4")); 

    if (!file)
        return res.status(404).send("No video file found");

    streamFile(file, range, res, magnetLink);
  } catch (err) {
    console.error("Error in videoStream:", err);
    res.status(500).json({ message: "Internal Server Error." });
  }
};

export const getTorrentResults = async (req, res) => {
  try {
    const { category, title } = req.query;
    if (!category || !title)
      return res.status(400).json({ message: "Missing search parameters" });

    const results = await TorrentSearchApi.search(title, category, 10);
    res.status(200).json(results);
  } catch (err) {
    console.error("Error in getTorrentResults:", err);
    res.status(500).json({ message: "Internal Server Error." });
  }
};

export const getTorrentMagnetLink = async (req, res) => {
  try {
    if (!req.body)
      return res.status(400).json({ message: "Missing body" });

    const magnetLink = await TorrentSearchApi.getMagnet(req.body);
    if (!magnetLink)
      return res.status(400).json({ message: "Could not find valid magnet link" });

    res.status(200).json({ magnetLink: magnetLink });
  } catch (err) {
    console.error("Error in getTorrentMagnetLink:", err);
    res.status(500).json({ message: "Internal Server Error." });
  }
};

const streamFile = (file, range, res, magnetLink) => {
  const videoSize = file.length;
  const parts = range.replace(/bytes=/, "").split("-");
  const start = parseInt(parts[0], 10);
  const end = parts[1] ? parseInt(parts[1], 10) : videoSize - 1;
  const chunkSize = end - start + 1;

  res.writeHead(206, {
    "Content-Range": `bytes ${start}-${end}/${videoSize}`,
    "Accept-Ranges": "bytes",
    "Content-Length": chunkSize,
    "Content-Type": "video/mp4",
  });

  const stream = file.createReadStream({ start, end });

  stream
    .on("error", (err) => {
        console.error("Stream error:", err);
        if (!res.headersSent) 
            res.writeHead(500, { "Content-Type": "text/plain" });

        res.end("Streaming error.");
        cleanupTorrent(magnetLink);
    })
    .on("open", () => {
        console.log(`Streaming video from ${start} to ${end}`);
    })
    .on("end", () => {
        console.log("Finished streaming video");
        cleanupTorrent(magnetLink);
    })
    .pipe(res);

    // destroy and cleanup if client closes connection
    res.on("close", () => {
        console.log("Response closed, destroying stream");
        stream.destroy();
        cleanupTorrent(magnetLink);
    });
};
