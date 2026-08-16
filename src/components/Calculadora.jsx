import { use, useState } from "react";
import NotaInput from "./NotaInput";
import Botao from "./Botao";

function Calculadora () {
  const [n1, setn1] = useState(0);
  const [n2, setn2] = useState(0);
  const [n3, setn3] = useState(0);
  const [n4, setn4] = useState(0);

  const [media, setMedia] = useState(null)
  const [situacao, setSituacao] = useState('')
  const [notaFinal, setNotaFinal] = useState(null)

  function calcularMedia() {
    const m = (n1 * 2 + n2 * 2 + n3 * 3 + n4 * 3) / 10;

    let s;
    let nf = null;

    if (m >= 60) {
      s = "Aprovado";
    } else if (m >= 20) {
      s = "Prova Final";
      nf = 120 - m;
    } else {
      s = "Reprovado";
    }

    return [m, s, nf]
  }

  function atualizar_media() {
    const [m, s, nf] = calcularMedia();
    setMedia(m);
    setSituacao(s);
    setNotaFinal(nf)
  }

  function validar_nota(n) {
    if (n > 100) {
      return 100
    } else if (n < 0) {
      return 0
    } else {
      return n
    }
  }
  return (
    <>
      <div className='div-input'>
        <NotaInput 
          bimestre={1}
          valor={n1}
          onChange={(e) => {setn1(validar_nota(e.target.value))}}/>
        <NotaInput 
          bimestre={2}
          valor={n2}
          onChange={(e) => {setn2(validar_nota(e.target.value))}}/>
        <NotaInput 
          bimestre={3}
          valor={n3}
          onChange={(e) => {setn3(validar_nota(e.target.value))}}/>
        <NotaInput 
          bimestre={4}
          valor={n4}
          onChange={(e) => {setn4(validar_nota(e.target.value))}}/>
      </div>

      <Botao onClick={() => {atualizar_media()}} texto='Calcular nota' />

      {media !== null && <><h2>Média Final: {media}</h2><h2>Situação: {situacao}</h2></>}
      {notaFinal !== null && <h2>Nota necessária na prova final: {notaFinal}</h2>}
    </>
  )
}

export default Calculadora;