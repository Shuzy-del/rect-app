function watchImage({image}){
    return (
        <img src={image} />
    );
}
function watchInfo({name,price}){
    return (
        <div>
            <h2>{name}</h2>
            <p>Ksh {price}</p>
        </div>
    );
}

function watchCard({image,name,price}){
    return(
        <div>
        
            <watchInfo name = {name} price = {price} />

        </div>
    )
}

export default function watchGallery () {
    const watches = [
        {id:1, name: "casio", price:5000},
        {id:2, name:"oraimo", price:2000}
    ];
    return (
        <div>
            <h2>OUR WATCHES</h2>
            {watches.map((watch)=>(
                <watchCard
                 key={watch.id} 
                  name={watch.name} 
                  price={watch.price} />
            ))}
        </div>
    )
}
