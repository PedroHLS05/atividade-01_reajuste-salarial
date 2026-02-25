import express from 'express';

const host = '0.0.0.0';
const porta = 3000;

const server = express();


server.get("/", (req, res) => {
    res.send(`
        
  <!DOCTYPE html>
  <html lang="pt-br">
  <head>
    <meta charset="UTF-8">
    <title>Reajuste Salarial</title>
    <style>
      body {
        font-family: Arial, sans-serif;
        background-color: #f2f2f2;
        margin: 0;
        padding: 0;
      }
      .container {
        width: 400px;
        margin: 60px auto;
        background: white;
        padding: 25px;
        border-radius: 8px;
        box-shadow: 0 0 10px rgba(0,0,0,0.1);
      }
      h2 {
        text-align: center;
        margin-bottom: 20px;
      }
      label {
        display: block;
        margin-top: 10px;
        font-weight: bold;
      }
      input, select {
        width: 100%;
        padding: 8px;
        margin-top: 5px;
        border-radius: 5px;
        border: 1px solid #ccc;
      }
      button {
        width: 100%;
        padding: 10px;
        margin-top: 20px;
        border: none;
        border-radius: 5px;
        background-color: #28a745;
        color: white;
        font-size: 16px;
        cursor: pointer;
      }
      button:hover {
        background-color: #218838;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <h2>Cálculo de Reajuste Salarial</h2>
      <form action="/resultado" method="get">
        <label>Idade:</label>
        <input type="number" name="idade" required>

        <label>Sexo:</label>
        <select name="sexo" required>
          <option value="">Selecione</option>
          <option value="M">Masculino</option>
          <option value="F">Feminino</option>
        </select>

        <label>Salário Base (R$):</label>
        <input type="number" step="0.01" name="salario_base" required>

        <label>Ano de Contratação:</label>
        <input type="number" name="anoContratacao" required>

        <label>Matrícula:</label>
        <input type="number" name="matricula" required>

        <button type="submit">Calcular</button>
      </form>
    </div>
  </body>
  </html>
  `);
});


/* ===== ROTA RESULTADO ===== */
server.get("/resultado", (req, res) => {

  const idade = Number(req.query.idade);
  const salario = Number(req.query.salario_base);
  const ano = Number(req.query.anoContratacao);
  const matricula = Number(req.query.matricula);
  const sexo = req.query.sexo;

  const anoAtual = new Date().getFullYear();
  const tempo = anoAtual - ano;

  if (
    idade < 18 || idade > 99 ||
    !["M","F"].includes(sexo) ||
    salario <= 0 ||
    ano < 1960 || ano > anoAtual ||
    matricula <= 0
    
  ){
    return res.send(`
        <div style="text-align:center;margin-top:50px;">
        <h3 style="color:red;">Dados inválidos!</h3>
        <a href="/">Voltar</a>
      </div>
      `);
  }

  let reajuste = 0, ajuste = 0;

  if (idade <= 39) {
    reajuste = sexo === "M" ? 0.10 : 0.08;
    ajuste = tempo <= 10 ? (sexo === "M" ? -10 : -11) : (sexo === "M" ? 17 : 16);
  } 
  else if (idade <= 69) {
    reajuste = sexo === "M" ? 0.08 : 0.10;
    ajuste = tempo <= 10 ? (sexo === "M" ? -5 : -7) : (sexo === "M" ? 15 : 14);
  } 
  else {
    reajuste = sexo === "M" ? 0.15 : 0.17;
    ajuste = tempo <= 10 ? (sexo === "M" ? -15 : -17) : (sexo === "M" ? 13 : 12);
  }

  const novoSalario = salario + salario * reajuste + ajuste;

  res.send(`
  <!DOCTYPE html>
  <html lang="pt-br">
  <head>
    <meta charset="UTF-8">
    <title>Resultado</title>
    <style>
      body {
        font-family: Arial, sans-serif;
        background-color: #f2f2f2;
      }
      .container {
        width: 500px;
        margin: 60px auto;
        background: white;
        padding: 25px;
        border-radius: 8px;
        box-shadow: 0 0 10px rgba(0,0,0,0.1);
      }
      table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 20px;
      }
      th, td {
        border: 1px solid #ccc;
        padding: 8px;
      }
      th {
        background-color: #f8f8f8;
      }
      .final {
        background-color: #d4edda;
        font-weight: bold;
      }
      .btn {
        display: block;
        text-align: center;
        margin-top: 20px;
        padding: 10px;
        background-color: #007bff;
        color: white;
        text-decoration: none;
        border-radius: 5px;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <h2>Resultado</h2>
      <table>
        <tr><th>Matrícula</th><td>${matricula}</td></tr>
        <tr><th>Idade</th><td>${idade}</td></tr>
        <tr><th>Sexo</th><td>${sexo}</td></tr>
        <tr><th>Salário Base</th><td>R$ ${salario.toFixed(2)}</td></tr>
        <tr><th>Tempo de Empresa</th><td>${tempo} anos</td></tr>
        <tr><th>Reajuste</th><td>${(reajuste*100).toFixed(0)}%</td></tr>
        <tr><th>Ajuste</th><td>R$ ${ajuste.toFixed(2)}</td></tr>
        <tr class="final"><th>Novo Salário</th><td>R$ ${novoSalario.toFixed(2)}</td></tr>
      </table>
      <a href="/" class="btn">Voltar</a>
    </div>
  </body>
  </html>
  
 `);

});


server.listen(porta, host, () => {
  console.log(`Servidor escutando em http://${host}:${porta}`);
});