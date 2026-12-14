import CallSheet from './CallSheet'

function SharedView({ shared }) {
  return (
    <main className="app">
      <header>
        <h1>FRAMECALL</h1>
        <a href={window.location.pathname}>Open my own call sheet</a>
      </header>
      <br />

      {shared.error ? (
        <p className="error">This share link is incomplete or damaged. Ask for a new one.</p>
      ) : (
        <CallSheet {...shared.data} />
      )}
    </main>
  )
}

export default SharedView
