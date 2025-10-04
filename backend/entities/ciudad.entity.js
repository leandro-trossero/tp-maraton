const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
  name: 'Ciudad',
  tableName: 'ciudad',
  columns: {
    id: {
      primary: true,
      type: 'integer',
      generated: true,
    },
    nombre: {
      type: 'varchar',
      nullable: false,
    },
  },
  relations: {
    atletas: {
      type: 'one-to-many',
      target: 'Atleta',
      inverseSide: 'ciudad',
    },
  },
});
