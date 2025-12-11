const express = require("express")
const db = require('./db')
const app = express()
const port = 3000

app.use(express.json());

app.get('/tarefas', (req,res)=> {
    const ordem = req.query.ordenar   

    if(ordem === "ASC"){
        db.all('SELECT * FROM tarefas ORDER BY prazo ASC', (err, rows)=>{
            if(err) return res.status(500).json({erro: "Erro ao conectar no banco de dados"});
            res.json(rows)
        })
    }
    else if(ordem === "DESC"){
        db.all('SELECT * FROM tarefas ORDER BY prazo DESC', (err,rows)=>{
            if(err) return res.status(500).json({erro: "Erro ao conectar no banco de dados"});
            res.json(rows)
        })
    }
    else if(!ordem){
        db.all('SELECT * FROM tarefas', (err, rows)=>{
            if(err) return res.status(500).json({erro: "Erro ao conectar no banco de dados"});
            res.json(rows)
        })
    }

    
}) //exercicio 5

app.get('/tarefas/:id', (req,res) =>{
    const {id} = req.params
    db.all('SELECT * FROM tarefas WHERE id = ?', [id], (err,rows)=>{
        if(err) return res.status(500).json({erro: "Erro ao conectar no banco de dados"});
        if(err) return res.status(404).json({erro: "Tarefa não encontrada"});
        res.json(rows)
    })
})

app.post('/tarefas', (req,res)=>{
    const {titulo,descricao,prazo} = req.body
    if(!titulo || !descricao || !prazo){
        return res.status(400).json({erro: "Titulo e descrição são obrigatórios"});
    }
    db.run('INSERT INTO tarefas (titulo, descricao,prazo) VALUES (?,?,?)', [titulo,descricao,prazo], function(err){
        if(err){
            console.log(err)
            return res.status(500).json({erro: "Erro ao conectar no banco de dados"});
        } 
        res.status(201).json({id:this.lastID,titulo,descricao,prazo})
    })
}) //exercicio 1

app.patch('tarefas/:id/concluir', (req,res)=>{
    const {id} = req.params

    db.run('UPTADE tarefas  SET concluida = true WHERE id=?', [id], function(err){
        if(err) return res.status(500).json({erro: "Erro ao conectar no banco de dados"});
        if(this.changes === 0 ) return res.status(404).json({erro: "Tarefa não encontrada"});
        res.json("Concluída")
    })
}) //exercicio 2

app.get('tarefas/pendentes', (req,res)=>{
    const pendentes = req.body

    db.all('SELECT * FROM tarefas WHERE concluida = false', function(err){
        if(err) return res.status(500).json({erro: "Erro ao conectar no banco de dados"});
        if(this.changes === 0) return res.status(404).json({erro: "Tarefa não encontrada"});
        res.json("")
    })
}) //exercicio 3

app.listen(port,()=>{
    console.log(`servidor iniciado em http://127.0.0.1:${port}`)})