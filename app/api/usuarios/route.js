import pool from "../../../lib/db";
import bcrypt from "bcrypt";

export async function POST(request) {
    const { nome, email, telefone, senha } = await request.json();

    const hash = await bcrypt.hash(senha, 10);

    const result = await pool.query(
        "INSERT INTO usuarios (nome, email, senha, telefone) VALUES ($1, $2, $3, $4) RETURNING *",
        [nome, email, telefone, hash]
    );

    return Response.json(result.rows[0]);
}
export async function GET() {
    const result = await pool.query("SELECT * FROM usuarios");
    return Response.json(result.rows);
}