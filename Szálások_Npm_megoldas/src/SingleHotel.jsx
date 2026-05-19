import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'

export default function SingleHotel() {
  const [hotel, setHotel] = useState({})
  const { id } = useParams()

  useEffect(() => {
    fetch('https://nodejs.sulla.hu/data/' + id)
      .then((res) => res.json())
      .then((data) => setHotel(data))
      .catch((err) => console.error('Hiba a lekérdezés során:', err))
  }, [id])

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card">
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
            </div>
            <div className="card-footer">
              <Link to="/" className="btn btn-secondary">
                <i className="bi bi-arrow-left-circle-fill me-2"></i>
                Vissza a főoldalra
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
