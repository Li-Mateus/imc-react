import { useState } from "react";

function App() {
  const [mostraResultado, setMostraResultado] = useState(false);
  const [peso, setPeso] = useState(0);
  const [altura, setAltura] = useState(0);

  const calculaResultado = () => {
    const alturaQuadrada = altura * altura;
    const imc = peso / alturaQuadrada;

    switch (true) {
      case imc < 18.5:
        return (
          <h2>IMC: {imc.toFixed(2)} Você está abaixo do peso</h2>
        );
      case imc < 25:
        return (
          <h2>IMC: {imc.toFixed(2)} Você está no peso ideal, parabéns! :D</h2>
        );
      case imc < 30:
        return (
          <h2>IMC: {imc.toFixed(2)} Você está levemente acima do peso</h2>
        );
      case imc < 35:
        return (
          <h2>IMC: {imc.toFixed(2)} Obesidade Grau I</h2>
        );
      case imc < 40:
        return (
          <h2>IMC: {imc.toFixed(2)} Obesidade Grau II</h2>
        );
      default:
        return (
          <h2>IMC: {imc.toFixed(2)} Obesidade Grau III</h2>
        );
    }
  }

  return(
    <div className="container">
      <h1>Cálculo de IMC</h1><br />
      <p>Veja como está o seu índice de massa corporal e como se classifica</p><br />
      <p><i>Nota: O IMC não diferencia massa muscular de massa gorda e deve ser complementado com outros exames médicos, como a medição da circunferência abdominal.</i></p>
      <br />
      <form>
        <label htmlFor="peso">Peso (kg): </label>
        <input type="Number" name="peso" placeholder="exemplo: 65" onChange={e => setPeso(Number(e.target.value))} />
        <label htmlFor="altura">Altura (metros): </label>
        <input type="Number" name="altura" placeholder="exemplo: 1.7" onChange={e => setAltura(Number(e.target.value))} />
        <button onClick={() => setMostraResultado(true)} type="button">Ver resultado</button>
      </form>
        {mostraResultado && (
          <div>
            {calculaResultado()}
          </div>
        )}
    </div>
  )
}

export default App
