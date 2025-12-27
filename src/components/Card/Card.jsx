import "./Card.css";

function Card({title, description, imgUrl}) {
    return (
        <div className="app__card">
            <img className="app__card_image" src={imgUrl} alt={title} />
            <h3 className="app__card_title">{title}</h3>
            <p className="app__card_description">{description}</p>
        </div>
    )
}

export default Card;    