
const express = require('express');
const router = express.Router();
const { AppDataSource } = require('../config');
const repo = () => AppDataSource.getRepository('Ciudad');

router.get('/', async (req, res) => {
  try {
    const ciudades = await repo().find();
    res.json(ciudades);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { nombre } = req.body;
    
    if (!nombre || !nombre.trim()) {
      return res.status(400).json({ error: 'El nombre de la ciudad es requerido' });
    }

    const nombreNormalizado = nombre.trim().toLowerCase();
    const todasCiudades = await repo().find();
    const existente = todasCiudades.find(c => 
      c.nombre.trim().toLowerCase() === nombreNormalizado
    );

    if (existente) {
      return res.status(400).json({ 
        error: `La ciudad "${existente.nombre}" ya existe` 
      });
    }

    const nueva = repo().create({ nombre: nombre.trim() });
    const saved = await repo().save(nueva);
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { nombre } = req.body;
    
    const ciudad = await repo().findOneBy({ id });
    if (!ciudad) {
      return res.status(404).json({ error: 'Ciudad no encontrada' });
    }

    if (nombre && nombre.trim().toLowerCase() !== ciudad.nombre.toLowerCase()) {
      const nombreNormalizado = nombre.trim().toLowerCase();
      const todasCiudades = await repo().find();
      const existente = todasCiudades.find(c => 
        c.nombre.trim().toLowerCase() === nombreNormalizado && c.id !== ciudad.id
      );

      if (existente) {
        return res.status(400).json({ 
          error: `La ciudad "${existente.nombre}" ya existe` 
        });
      }

      ciudad.nombre = nombre.trim();
    }
    
    const updated = await repo().save(ciudad);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    
    const atletasRepo = AppDataSource.getRepository('Atleta');
    const atletasAsociados = await atletasRepo.find({
      where: { ciudad: { id } },
      relations: ['ciudad']
    });

    if (atletasAsociados.length > 0) {
      return res.status(400).json({ 
        error: `No se puede eliminar la ciudad porque tiene ${atletasAsociados.length} atleta(s) asociado(s)` 
      });
    }

    const deleteResult = await repo().delete(id);
    
    if (deleteResult.affected === 0) {
      return res.status(404).json({ error: 'Ciudad no encontrada' });
    }
    
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;