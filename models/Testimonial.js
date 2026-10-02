import db from '../config/db.js';

export const Testimonial = {
    findAll: async (options = {}) => {
        let query = 'SELECT * FROM testimoniales';

        if (options.limit) {
            query += ` LIMIT ${Number(options.limit)}`;
        }

        const { rows } = await db.query(query);

        return rows;
    },

    create: async ({ nombre, correo, mensaje }) => {
        const { rows } = await db.query(
            `INSERT INTO testimoniales (nombre, correo, mensaje)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [nombre, correo, mensaje]
        );

        return rows[0];
    }
};