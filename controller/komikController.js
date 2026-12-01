const db = require("../models");
const Komik = db.Komik;
const Penulis = db.Penulis;
const Genre = db.Genre;

async function getAll(req, res) {
  try {
    const komiks = await Komik.findAll({
      include: [
        {
          model: Penulis,
          as: "penulis",
          attributes: ["id", "nama", "email"]
        },
        {
          model: Genre,
          as: "genre",
          attributes: ["id", "nama", "deskripsi"],
          through: { attributes: [] }
        }
      ]
    });

    return res.status(200).json({
      message: "Daftar komik berhasil diambil.",
      data: komiks
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
}

async function create(req, res) {
  try {
    const { judul, sinopsis, tahun_terbit, penulis_id, genre_ids } = req.body;

    if (!judul || !sinopsis || !tahun_terbit || !penulis_id) {
      return res.status(400).json({
        message: "Judul, sinopsis, tahun_terbit, dan penulis_id wajib diisi."
      });
    }

    const penulis = await Penulis.findByPk(penulis_id);
    if (!penulis) {
      return res.status(404).json({
        message: "Penulis tidak ditemukan."
      });
    }

    const gambar = req.file ? req.file.path : null;

    const komik = await Komik.create({
      judul,
      sinopsis,
      tahun_terbit,
      gambar,
      penulis_id
    });

    if (genre_ids) {
      const parsedGenreIds = Array.isArray(genre_ids)
        ? genre_ids
        : JSON.parse(genre_ids);

      const genres = await Genre.findAll({
        where: { id: parsedGenreIds }
      });
      await komik.setGenre(genres);
    }

    const result = await Komik.findByPk(komik.id, {
      include: [
        {
          model: Penulis,
          as: "penulis",
          attributes: ["id", "nama", "email"]
        },
        {
          model: Genre,
          as: "genre",
          through: { attributes: [] }
        }
      ]
    });

    return res.status(201).json({
      message: "Komik berhasil ditambahkan.",
      data: result
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
}
