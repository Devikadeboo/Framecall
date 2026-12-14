function ShootInfoForm({ shoot, onChange }) {
  function handleChange(event) {
    const { name, value } = event.target
    onChange({ ...shoot, [name]: value })
  }

  return (
    <section className="panel">
      <h2>Shoot day</h2>

      <label>
        Date
        <input type="date" name="date" value={shoot.date} onChange={handleChange} />
      </label>

      <label>
        Location
        <input
          type="text"
          name="location"
          value={shoot.location}
          onChange={handleChange}
          placeholder="e.g. Fort Kochi Beach"
          maxLength={120}
        />
      </label>

      <label>
        General call time
        <input type="time" name="callTime" value={shoot.callTime} onChange={handleChange} />
      </label>
    </section>
  )
}

export default ShootInfoForm