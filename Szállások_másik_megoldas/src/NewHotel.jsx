import { useNavigate } from "react-router-dom";

export default function NewHotel() {

    const navigate = useNavigate();

    function Submit(e) {
        e.preventDefault();

        let data = {
            name: document.getElementById("name").value,
            hostname: document.getElementById("hostname").value,
            location: document.getElementById("location").value,
            price: Number(document.getElementById("price").value),
            minimum_nights: document.getElementById("minimum_nights").value
        }

        fetch("https://nodejs.sulla.hu/data", {
            method: "POST",
            body: JSON.stringify(data),
            headers: {
                "Content-Type": "application/json"
            }
        })
        .then((response) => {

            if(!response.ok) {
                throw new Error()
            }

            alert("Sikeres adatfeltöltés! " + response.statusText)
            navigate("/")
        })
        .catch((err) => {
            console.error("Hibás adatfeltöltés, ", err);
            
        })

    }

    return (
        <div className='justify-content-center'>

            <h1>Új szállás felvitele</h1>

            <form onSubmit={Submit}>
                <label>Szállás neve</label>
                <input type="text" id="name" /><br />
                <label>Szállás weblapja</label>
                <input type="text" id="hostname" /><br />
                <label>Szállás helyszíne</label>
                <input type="text" id="location" /><br />
                <label>Éjszaka ára:</label>
                <input type="number" id="price" /><br />
                <label>Minimum éjszakák</label>
                <input type="text" id="minimum_nights" /><br />

                <button className="btn btn-success" type='submit'>Küldés</button>
            </form>
        </div>
    )
}
