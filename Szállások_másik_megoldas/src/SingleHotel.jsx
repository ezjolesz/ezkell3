import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';

export default function SingleHotel() {

    const [hotel, setHotel] = useState({});

    const { id } = useParams();

    useEffect(() => {
        fetch("https://nodejs.sulla.hu/data/" + id)
            .then((res) => res.json())
            .then((data) => setHotel(data));
    }, []);

    return (
        <div>
            <div className="card" style={{ width: "18rem" }}>
                <img src="https://pix10.agoda.net/hotelImages/124/1246280/1246280_16061017110043391702.jpg?ca=6&ce=1&s=414x232" className="card-img-top" alt="..." />
                <div className="card-body">
                    <h5 className="card-title">{hotel.name}</h5>
                    <p className="card-text">Helyszín: {hotel.location}</p>
                    <p className="card-text">Éjszaka ára: {hotel.price} Ft</p>
                    <p className="card-text">Minimum éjszakák: {hotel.minimum_nights}</p>
                    <p className="card-text">Weblap: {hotel.hostname}</p>
                </div>
                <Link to={"/"}>
                    <i className="bi bi-arrow-left"></i>
                </Link>
            </div>
        </div>
    )
}
