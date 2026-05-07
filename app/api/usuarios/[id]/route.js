import pool from "../../../../lib/db";

export async function PUT(request, context){
    const { id } = await context.params;
    const { nome, email, telefone } = await request.json();
    await pool.query(
        'UPDATE usuarios SET nome = $1, email = $2, telefone = $3 WHERE id = $4', [nome, email, telefone, Number(id)]
    );
    return Response.json({ ok: true });
}