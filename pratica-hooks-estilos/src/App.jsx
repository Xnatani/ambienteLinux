// src/App.jsx
import BotaoDinamico from './components/BotaoDinamico.jsx';
import Alerta from './components/Alerta.jsx';
import CardProduto from './components/CardProduto.jsx';
import Interruptor from './components/Interruptor.jsx';

export default function App() {
  return (
    <>
      <h1>Atividade 1: Botão com Estilo Dinâmico</h1>
      <BotaoDinamico />

      <hr />

      <h1>Atividade 2: Alertas com CSS Modules</h1>
      <Alerta
        type="sucesso"
        message="Operação realizada com sucesso!"
      />
      <Alerta
        type="erro"
        message="Falha ao processar a requisição."
      />
      <h1>Atividade 3: Styled Components</h1>
      <CardProduto nome="Café Especial" preco="45,00" />

      <h1>Atividade 5: Hook Personalizado</h1>
      <Interruptor />
    </>
  );
}