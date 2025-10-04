const { EntitySchema } = require('typeorm');

module.exports = new EntitySchema({
  name: 'Atleta',
  tableName: 'atleta',
  columns: {
    id: {
      primary: true,
      type: 'integer',
      generated: true,
    },
    dni: {
      type: 'integer',
      nullable: false,
      unique: true
    },
    nombre: {
      type: 'varchar',
      nullable: false,
    },
    tiempo: {
      type: 'varchar',
      nullable: true, 
    },
    posicion: {
      type: 'integer',
      nullable: true
    }
  },
  relations: {
    ciudad: {
      type: 'many-to-one',
      target: 'Ciudad',
      joinColumn: { name: 'ciudadId' },
      nullable: false,
      onDelete: 'CASCADE'
    }
  }
});
