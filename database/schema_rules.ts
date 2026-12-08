import { type SchemaRules } from '@adonisjs/lucid/types/schema_generator'

export default {
  tables: {
    ratings: {
      columns: {
        rating: { tsType: 'number', decorators: [{ name: '@column' }] },
      },
    },
  },
} satisfies SchemaRules
