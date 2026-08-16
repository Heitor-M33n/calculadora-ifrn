function Resultado({ media, situacao, notaFinal }) {
    if (media == null) {
        return null;
    }

    return (
        <div className="resultado">
            <h2>Resultado</h2>

            <p>
                Média: <strong>{media.toFixed(1)}</strong>
            </p>

            <p>
                Situação: <strong>{situacao}</strong>
            </p>

            {situacao === "Prova Final" && (
                <p>
                    Nota necessária na Prova final:{" "}
                    <strong>{notaFinal.toFixed(1)}</strong>
                </p>
            )}
        </div>
    );
}

export default Resultado;