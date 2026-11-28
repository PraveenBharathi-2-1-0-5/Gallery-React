import ImageCard from "./Imagecard";
import "../style.css"
import one from "../images/nature.jpg"
import two from "../images/mountain.jpg"
import three from "../images/beach.avif"
import four from "../images/forest.jpg"
import five from "../images/ocean.jpg"
import six from "../images/sunrise.avif"
import seven from "../images/volcano.jpg"
import eight from "../images/desert.jpg"
import nine from "../images/savanah.avif"

function Gallery() {

    const images = [
        {
            id: 1,
            image: one,
            title: "Nature",
            description: "Beautiful mountain landscape."
        },
        {
            id: 2,
            image: two,
            title: "Mountains",
            description: "Peaceful mountains and lake."
        },
        {
            id: 3,
            image: three,
            title: "Beach",
            description: "Relaxing beach with blue water."
        },
        {
            id: 4,
            image: four,
            title: "Forest",
            description: "A beautiful green forest."
        },
        {
            id: 5,
            image: five,
            title: "Ocean",
            description: "Waves flowing through the ocean."
        },
        {
            id: 6,
            image: six,
            title: "Sunrise",
            description: "A beautiful sunrise in nature."
        },
        {


             id: 7,
            image: seven,
            title: "Volcano",
            description: "Spitting out fire.."
        }

        ,
        {


             id: 8,
            image: eight,
            title: "Desert",
            description: "Sand brimming each step."
        }

         ,
        {


             id: 9,
            image: nine,
            title: "Savanna",
            description: "Largest battlefield of the world."
        }
    ];

    return (
        <>
            <h1 className="heading"> Gallery</h1>

            <div className="gallery">
                {images.map((item) => (
                    <ImageCard
                        key={item.id}
                        image={item.image}
                        title={item.title}
                        description={item.description}
                    />
                ))}
            </div>
        </>
    );
}

export default Gallery;