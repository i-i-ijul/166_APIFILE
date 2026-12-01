const db = require("../models");
const Genre = db.Genre;

async function getAll(req, res) {
  try {
    const genres = await Genre.findAll();
    return res.status(200).json({
      message: "Daftar genre berhasil diambil.",
      data: genres
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
}
