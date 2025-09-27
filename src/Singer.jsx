import './App.css'
export default function SingerFunction({details}) {
    return (
    <div className="student">
        <p>Singers: {details.name} </p>
        <p>Popularity: {details.popularity}</p>
    </div>
    
    
)

}