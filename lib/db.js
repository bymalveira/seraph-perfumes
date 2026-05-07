// Responsavel pela conexão com o banco de dados
import pkg from 'pg';

const { Pool } = pkg;

const pool = new Pool({
    host: 'localhost',
    port: 5432,
    user: 'postgres',
    password: 'postgres',
    database: 'sereph-perfumes'
});

export default pool;
