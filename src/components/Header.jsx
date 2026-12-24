export default function Header({ hasData, onReset }) {
  return (
    <header className="header">
      <div>
        <h1>💸 DompetKu Dashboard</h1>
        <p>Pantau arus kas dan pengeluaranmu dengan rapi</p>
      </div>
      {hasData && (
        <button className="btn-reset" onClick={onReset}>
          Reset Data
        </button>
      )}
    </header>
  );
}