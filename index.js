import express from 'express';

const host = '0.0.0.0';
const porta = 3000;

const server = express();


server.get("/", (req, res) => {
    res.send(`
        
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Reajuste Salarial</title>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
    </head>
    <body class="bg-light">
      <div class="container mt-5">
        <h2 class="mb-4 text-center">Cálculo de Reajuste Salarial</h2>
        <form action="/resultado" method="get" class="p-4 border rounded bg-white">
          <div class="mb-3">
            <label class="form-label">Idade:</label>
            <input type="number" name="idade" class="form-control" required>
          </div>

          <div class="mb-3">
            <label class="form-label">Sexo:</label>
            <select name="sexo" class="form-select" required>
              <option value="">Selecione</option>
              <option value="M">Masculino</option>
              <option value="F">Feminino</option>
            </select>
          </div>

          <div class="mb-3">
            <label class="form-label">Salário Base (R$):</label>
            <input type="number" step="0.01" name="salario_base" class="form-control" required>
          </div>

          <div class="mb-3">
            <label class="form-label">Ano de Contratação:</label>
            <input type="number" name="anoContratacao" class="form-control" required>
          </div>

          <div class="mb-3">
            <label class="form-label">Matrícula:</label>
            <input type="number" name="matricula" class="form-control" required>
          </div>

          <button type="submit" class="btn btn-success w-100">Calcular</button>
        </form>
      </div>
    </body>
    </html>
  `);
});

server.get("/resultado", (req, res) => {
  const { idade, sexo, salario_base, anoContratacao, matricula } = req.query;

  const idadeNum = Number(idade);
  const salarioNum = Number(salario_base);
  const anoNum = Number(anoContratacao);
  const matriculaNum = Number(matricula);
  const anoAtual = new Date().getFullYear();
  const tempoEmpresa = anoAtual - anoNum;

  if (
    idadeNum <= 16 ||
    isNaN(salarioNum) ||
    salarioNum <= 0 ||
    anoNum <= 1960 ||
    matriculaNum <= 0
  ) {
    res.send(`
      <div style="text-align:center; margin-top:50px;">
        <h3 style="color:red;">Dados inválidos!</h3>
        <p>Verifique as informações e tente novamente.</p>
        <a href="/" style="text-decoration:none;">Voltar</a>
      </div>
    `);
    return;
  }

  let reajuste = 0, desconto = 0, acrescimo = 0;

  if (idadeNum >= 18 && idadeNum <= 39) {
    if (sexo === "M") { reajuste = 0.10; desconto = 10; acrescimo = 17; }
    else { reajuste = 0.08; desconto = 11; acrescimo = 16; }
  } else if (idadeNum >= 40 && idadeNum <= 69) {
    if (sexo === "M") { reajuste = 0.08; desconto = 5; acrescimo = 15; }
    else { reajuste = 0.10; desconto = 7; acrescimo = 14; }
  } else if (idadeNum >= 70 && idadeNum <= 99) {
    if (sexo === "M") { reajuste = 0.15; desconto = 15; acrescimo = 13; }
    else { reajuste = 0.17; desconto = 17; acrescimo = 12; }
  } else {
    res.send("<h3 style='color:red;text-align:center;margin-top:50px;'>Faixa etária fora do intervalo permitido (18–99 anos).</h3>");
    return;
  }

  let novoSalario = salarioNum + salarioNum * reajuste;
  if (tempoEmpresa <= 10) novoSalario -= desconto;
  else novoSalario += acrescimo;

  res.send(`
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
      <meta charset="UTF-8">
      <title>Resultado</title>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
    </head>
    <body class="bg-light">
      <div class="container mt-5">
        <div class="p-4 bg-white border rounded shadow-sm">
          <h2 class="mb-4 text-center">Resultado do Cálculo</h2>
          <table class="table table-bordered">
            <tr><th>Matrícula</th><td>${matriculaNum}</td></tr>
            <tr><th>Idade</th><td>${idadeNum}</td></tr>
            <tr><th>Sexo</th><td>${sexo}</td></tr>
            <tr><th>Salário Base</th><td>R$ ${salarioNum.toFixed(2)}</td></tr>
            <tr><th>Ano de Contratação</th><td>${anoNum}</td></tr>
            <tr><th>Tempo na Empresa</th><td>${tempoEmpresa} anos</td></tr>
            <tr><th>Reajuste</th><td>${(reajuste * 100).toFixed(0)}%</td></tr>
            <tr><th>${tempoEmpresa <= 10 ? "Desconto" : "Acréscimo"}</th><td>R$ ${(tempoEmpresa <= 10 ? desconto : acrescimo).toFixed(2)}</td></tr>
            <tr class="table-success"><th>Novo Salário</th><td><b>R$ ${novoSalario.toFixed(2)}</b></td></tr>
          </table>
          <div class="text-center">
            <a href="/" class="btn btn-primary mt-3">Voltar</a>
          </div>
        </div>
      </div>
    </body>
    </html>

    `)
})

server.listen(porta, host, () => {
    console.log(`Servidor escutando em http://${host}:${porta}`);
});