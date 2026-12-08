import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  async up() {
    this.schema.createTable('books', (table) => {
      table.increments('id')
      table.integer('genre_id').unsigned().notNullable().references('id').inTable('genres')
      table.integer('user_id').unsigned().notNullable().references('id').inTable('users')
      table.string('title').notNullable()
      table.integer('number_of_pages').unsigned().notNullable()
      table.string('extract', 512).notNullable()
      table.text('summary').notNullable()
      table.string('writer_name').notNullable()
      table.string('writer_surname').notNullable()
      table.string('editor_name').notNullable()
      table.smallint('release_year').unsigned().notNullable()
      table.string('cover_image', 512).notNullable()
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable('books')
  }
}
