import g1 from '../assets/gallery1.jpg'
import g2 from '../assets/gallery2.png'
import g3 from '../assets/gallery3.png'
import g4 from '../assets/gallery4.jpg'
import g5 from '../assets/gallery5.jpg'
import g6 from '../assets/gallery6.png'
const gallery = [
    {img: g1},
    {img: g2},
    {img: g3},
    {img: g4},
    {img: g5},
    {img: g6}
]
function Gallery() {
    return (
        <section className="gallery">
            <div className="gallery__grid">
                {gallery.map(({img}, index) => {
                    return <img key={index} src={img} /> 
                })}
            </div>
        </section>
    )
}

export default Gallery