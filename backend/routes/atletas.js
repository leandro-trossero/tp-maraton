const express = require('express');
const router = express.Router();
const { AppDataSource } = require('../config');

const atletasRepo = () => AppDataSource.getRepository('Atleta');
const ciudadesRepo = () => AppDataSource.getRepository('Ciudad');


router.get('/', async (req, res) => {
  try {
    const atletas = await atletasRepo().find({ relations: ['ciudad'] });
    const result = atletas.map(a => ({
      id: a.id,
      dni: a.dni,
      nombre: a.nombre,
      tiempo: a.tiempo,
      posicion: a.posicion,
      ciudad: a.ciudad ? a.ciudad.nombre : null
    }));
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.post('/', async (req, res) => {
  try {
    const { dni, nombre, tiempo, posicion, ciudadId } = req.body;

    if (!dni || !nombre || !ciudadId) {
      return res.status(400).json({ error: 'Completar todos los datos requeridos' });
    }

    const existenteDNI = await atletasRepo().findOneBy({ dni });
    if (existenteDNI) {
      return res.status(400).json({
        error: `El DNI ${dni} ya está registrado por ${existenteDNI.nombre}`
      });
    }


    const nombreNormalizado = nombre.trim().toLowerCase();
    const todosAtletas = await atletasRepo().find();
    const existenteNombre = todosAtletas.find(a =>
      a.nombre.trim().toLowerCase() === nombreNormalizado
    );
    if (existenteNombre) {
      return res.status(400).json({
        error: `El nombre "${nombre}" ya está registrado con DNI ${existenteNombre.dni}`
      });
    }

    if (tiempo !== undefined && tiempo !== null) {
      const atletasConTiempo = await atletasRepo().createQueryBuilder("atleta")
        .where("ABS(atleta.tiempo - :tiempo) < 0.001", { tiempo })
        .getOne();

      if (atletasConTiempo) {
        return res.status(400).json({
          error: `El tiempo ${tiempo} ya está registrado por ${atletasConTiempo.nombre}`
        });
      }
    }


    const ciudad = await ciudadesRepo().findOneBy({ id: ciudadId });
    if (!ciudad) {
      return res.status(400).json({ error: 'Ciudad no encontrada' });
    }


    const nuevo = atletasRepo().create({
      dni: dni.trim(),
      nombre: nombre.trim(),
      tiempo: tiempo || null,
      posicion: posicion || null,
      ciudad: ciudad
    });

    const saved = await atletasRepo().save(nuevo);
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { dni, nombre, tiempo, posicion, ciudadId } = req.body;

    const atleta = await atletasRepo().findOne({
      where: { id },
      relations: ['ciudad']
    });

    if (!atleta) {
      return res.status(404).json({ error: 'Atleta no encontrado' });
    }


    if (dni && dni.trim() !== atleta.dni) {
      const existenteDNI = await atletasRepo().findOneBy({ dni: dni.trim() });
      if (existenteDNI && existenteDNI.id !== atleta.id) {
        return res.status(400).json({
          error: `El DNI ${dni} ya está en uso por ${existenteDNI.nombre}`
        });
      }
      atleta.dni = dni.trim();
    }


    if (nombre && nombre.trim().toLowerCase() !== atleta.nombre.toLowerCase()) {
      const nombreNormalizado = nombre.trim().toLowerCase();
      const todosAtletas = await atletasRepo().find();
      const existenteNombre = todosAtletas.find(a =>
        a.nombre.trim().toLowerCase() === nombreNormalizado && a.id !== atleta.id
      );
      if (existenteNombre) {
        return res.status(400).json({
          error: `El nombre "${nombre}" ya está registrado con DNI ${existenteNombre.dni}`
        });
      }
      atleta.nombre = nombre.trim();
    }


    if (ciudadId) {
      const ciudad = await ciudadesRepo().findOneBy({ id: ciudadId });
      if (!ciudad) {
        return res.status(400).json({ error: 'Ciudad no encontrada' });
      }
      atleta.ciudad = ciudad;
    }

    if (tiempo !== undefined && tiempo !== null && tiempo !== atleta.tiempo) {
      const atletasConTiempo = await atletasRepo().createQueryBuilder("a")
        .where("ABS(a.tiempo - :tiempo) < 0.001 AND a.id != :id", { tiempo, id: atleta.id })
        .getOne();

      if (atletasConTiempo) {
        return res.status(400).json({
          error: `El tiempo ${tiempo} ya está registrado por ${atletasConTiempo.nombre}`
        });
      }
      atleta.tiempo = tiempo;
    }

    if (posicion !== undefined) atleta.posicion = posicion;

    const updated = await atletasRepo().save(atleta);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const result = await atletasRepo().delete(id);

    if (result.affected === 0) {
      return res.status(404).json({ error: 'Atleta no encontrado' });
    }

    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
