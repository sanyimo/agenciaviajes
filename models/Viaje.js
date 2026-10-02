import db from '../config/db.js';

export const Viaje = {
    findAll: async (options = {}) => {
        let query = 'SELECT * FROM viajes';

        if (options.limit) {
            query += ` LIMIT ${Number(options.limit)}`;
        }

        const { rows } = await db.query(query);

        return rows;
    },

    findOne: async ({ where }) => {
        const { rows } = await db.query(
            'SELECT * FROM viajes WHERE slug = $1 LIMIT 1',
            [where.slug]
        );

        return rows[0] ?? null;
    }
};