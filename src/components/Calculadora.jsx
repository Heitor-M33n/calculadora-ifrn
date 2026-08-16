import { useState } from "react";
import NotaInput from "./NotaInput";
import Resultado from "./Resultado";

function Calculadora() {
    const [notas, setNotas] = useState({
        primeiro: "",
        segundo: "",
        terceiro: "",
        quarto: ""
    });

    const [resultado, setResultado] = useState({
        media: null,
        situacao: "",
        notaFinal: null
    });

    function alterarNota(bimestre, valor) {
        setNotas({
            ...notas,
            [bimestre]: valor
        });
    }

    function calcularMedia() {
        const n1 = Number(notas.primeiro);
        const n2 = Number(notas.segundo);
        const n3 = Number(notas.terceiro);
        const n4 = Number(notas.quarto);

        const media = (n1 * 2 + n2 * 2 + n3 * 3 + n4 * 3) / 10;

        let situacao;
        let notaFinal = null;

        if (media >= 60) {
            situacao = "Aprovado";
        } else if (media >= 20) {
            situacao = "Prova Final";
            notaFinal = 120 - media;
        } else {
            situacao = "Reprovado";
        }

        setResultado({
            media: media,
            situacao: situacao,
            notaFinal: notaFinal
        });
    }

    return (
        <div className="calculadora">
            <h1>Calculadora de Média IFRN</h1>

            <NotaInput
                bimestre="1"
                valor={notas.primeiro}
                onChange={(e) => alterarNota("primeiro", e.target.value)}
            />

            <NotaInput
                bimestre="2"
                valor={notas.segundo}
                onChange={(e) => alterarNota("segundo", e.target.value)}
            />

            <NotaInput
                bimestre="3"
                valor={notas.terceiro}
                onChange={(e) => alterarNota("terceiro", e.target.value)}
            />

            <NotaInput
                bimestre="4"
                valor={notas.quarto}
                onChange={(e) => alterarNota("quarto", e.target.value)}
            />

            <button onClick={calcularMedia}>
                Calcular Média
            </button>

            <Resultado
                media={resultado.media}
                situacao={resultado.situacao}
                notaFinal={resultado.notaFinal}
            />
        </div>
    );
}

export default Calculadora;