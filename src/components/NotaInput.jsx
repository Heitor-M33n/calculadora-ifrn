function NotaInput({ bimestre, valor, onChange }) {
    return (
        <div className="div-nota">
            <label>{bimestre}º bimestre</label>

            <input
                type="number"
                min="0"
                max="100"
                value={valor}
                onChange={onChange}
                placeholder={`Nota do ${bimestre}º bimestre`}
            />
        </div>
    );
}

export default NotaInput;