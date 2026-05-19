import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function ListHotels() {
  const [hotels, setHotels] = useState(null)

  useEffect(() => {
    fetch('https://nodejs.sulla.hu/data')
      .then((res) => res.json())
      .then((data) => setHotels(data))
      .catch((err) => console.error('Hiba a lekérdezés során:', err))
  }, [])

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Szállások</h1>
        <Link to="/uj-szallas">
          <button className="btn btn-success">Új szállás</button>
        </Link>
      </div>

      <div className="row row-cols-1 row-cols-md-3 g-4 justify-content-center">
        {hotels &&
          hotels.map((hotel) => (
            <div className="col" key={hotel.id}>
              <div className="card h-100">
                <img
                  src="https://pix10.agoda.net/hotelImages/124/1246280/1246280_16061017110043391702.jpg?ca=6&ce=1&s=414x232"
                  className="card-img-top"
                  alt={hotel.name}
                />
                <div className="card-body">
                  <h5 className="card-title">{hotel.name}</h5>
                  <p className="card-text">
                    <strong>Helyszín:</strong> {hotel.location}
                  </p>
                  <p className="card-text">
                    <strong>Éjszaka ára:</strong> {hotel.price} Ft
                  </p>
                  <p className="card-text">
                    <strong>Minimum éjszakák:</strong> {hotel.minimum_nights}
                  </p>
                  <p className="card-text">
                    <strong>Weblap:</strong> {hotel.hostname}
                  </p>
                  <Link to={'/data/' + hotel.id} className="btn btn-primary">
                    Részletek
                  </Link>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  )
}
