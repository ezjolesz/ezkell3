import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function ListHotels() {
    const [hotels, setHotels] = useState(null);

    useEffect(() => {
        fetch("https://nodejs.sulla.hu/data")
            .then((res) => res.json())
            .then((data) => setHotels(data));
    }, []);

    return (
        <div>
            <Link to={"/uj-szallas"}>
                <button className='btn btn-success'>Új szállás</button>
            </Link>

            <div className='row gap-2 justify-content-center'>
                {hotels &&
                    hotels.map((hotel) => {
                        return (
                            <div className="card" style={{ width: "18rem" }} key={hotel.id}>
                                <Link to={"/data/" + hotel.id}>
                                    <img src="https://pix10.agoda.net/hotelImages/124/1246280/1246280_16061017110043391702.jpg?ca=6&ce=1&s=414x232" className="card-img-top" />
                                    <div className="card-body">
                                        <h5 className="card-title">{hotel.name}</h5>
                                        <p className="card-text">Helyszín: {hotel.location}</p>
                                        <p className="card-text">Éjszaka ára: {hotel.price} Ft</p>
                                        <p className="card-text">Minimum éjszakák: {hotel.minimum_nights}</p>
                                        <p className="card-text">Weblap: {hotel.hostname}</p>
                                    </div>
                                </Link>
                            </div>
                        )
                    })}
            </div>
        </div>
    );
}
