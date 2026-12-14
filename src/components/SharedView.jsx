import CallSheet from './CallSheet'
import PrintButton from './PrintButton'

function SharedView({ shared }) {
  return (
    <main className="app">
      <header className="no-print">
        <h1>FRAMECALL</h1>
        <p><a href={window.location.pathname}>Open my own call sheet</a></p>
      </header>

      {shared.error ? (
        <p className="error">This share link is incomplete or damaged. Ask for a new one.</p>
      ) : (
        <div className="editor">
          <div className="no-print">
            <PrintButton />
          </div>
          <CallSheet {...shared.data} />
        </div>
      )}
    </main>
  )
}

export default SharedView
