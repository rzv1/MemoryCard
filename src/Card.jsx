
export function Card({ image, alt, onClick, data }){
    return (
        <div className="card" onClick={onClick} data-id={data}>
            <img src={image} alt={alt}/>
            <p>{alt}</p>
        </div>
    )
}