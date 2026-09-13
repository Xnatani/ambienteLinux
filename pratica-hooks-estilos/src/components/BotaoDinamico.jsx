import { useState } from 'react';

export default function BotaoDinamico() {
  const [clicado, setClicado] = useState(false);


  const estiloBotao = {
    backgroundColor: clicado ? '#10B981' : '#3B82F6',
    color: 'white',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px',
    transition: 'background-color 0.3s ease',
  };

  return (
    <>
      {/* O evento onClick chama uma função que inverte o valor booleano de 'clicado'. */}
      <button style={estiloBotao} onClick={() => setClicado(!clicado)}>
        {/* O texto do botão também muda com base no estado. */}
        {clicado ? 'Ativado!' : 'Clique Aqui'}
      </button>
    </>
  );
}