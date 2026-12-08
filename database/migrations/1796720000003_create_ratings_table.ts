import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.createTable('ratings', (table) => {
      table.increments('id')
      table
        .integer('book_id')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('books')
        .onDelete('CASCADE')
      table
        .integer('user_id')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('users')
        .onDelete('CASCADE')
      table.tinyint('rating').unsigned().notNullable()
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
      table.unique(['book_id', 'user_id'])
      table.check('rating BETWEEN 0 AND 5', [], 'ratings_between_zero_and_five')
    })
  }

  async down() {
    this.schema.dropTable('ratings')
  }
}
