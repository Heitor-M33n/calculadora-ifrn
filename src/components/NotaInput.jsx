function NotaInput({ bimestre, valor, onChange }) {
    return (
        <div className="nota-input">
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