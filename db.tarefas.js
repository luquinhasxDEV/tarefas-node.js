const sqlite = require('sqlite3').verbose();

const db = new sqlite.Database("tarefas.db")

db.serialize(()=> {
    db.run(`CREATE TABLE IF NOT EXISTS tarefas(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT NOT NULL,
        descricao TEXT NOT NULL,
        prazo DATE NOT NULL,
        concluida BOOLEAN DEFAULT FALSE
        )`)
})

module.exports = db;