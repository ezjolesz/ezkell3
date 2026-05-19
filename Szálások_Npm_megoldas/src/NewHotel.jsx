import { useNavigate } from 'react-router-dom'

export default function NewHotel() {
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()

    const data = {
      name: document.getElementById('name').value,
      hostname: document.getElementById('hostname').value,
      location: document.getElementById('location').value,
      price: Number(document.getElementById('price').value),
      minimum_nights: document.getElementById('minimum_nights').value,
    }

    fetch('https://nodejs.sulla.hu/data', {
      method: 'POST',
      body: JSON.stringify(data),
      headers: {
        'Content-Type': 'application/json',
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Szerver hiba: ' + response.status)
        }
        return response.text()
      })
      .then((result) => {
        alert(result)
        navigate('/')
      })
      .catch((err) => {
        console.error('Hiba az adatfeltöltés során:', err)
      })
  }

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <h1 className="mb-4">Új szállás felvitele</h1>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Szállás neve</label>
              <input type="text" id="name" className="form-control" required />
            </div>
            <div className="mb-3">
              <label className="form-label">Szállás weblapja</label>
              <input
                type="text"
                id="hostname"
                className="form-control"
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Szállás helyszíne</label>
              <input
                type="text"
                id="location"
                className="form-control"
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Éjszaka ára (Ft)</label>
              <input
                type="number"
                id="price"
                className="form-control"
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Minimum éjszakák</label>
              <input
                type="text"
                id="minimum_nights"
                className="form-control"
                required
              />
            </div>
            <button type="submit" className="btn btn-success">
              Küldés
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
