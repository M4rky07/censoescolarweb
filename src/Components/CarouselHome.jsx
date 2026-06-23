import Carousel from 'react-bootstrap/Carousel';
import { Image } from 'react-bootstrap';

const CarouselHome = (props) => {
  let itensCarrossel = props.itensCarrossel;
  return (
<Carousel className="mt-3">
  {itensCarrossel.map(({ legenda, imgSrc, titulo, descricao }, i) => (
    <Carousel.Item key={i}>
      <Image
        className="carousel-img"
        alt={legenda}
        src={imgSrc}
      />
      <Carousel.Caption>
        <h3>{titulo}</h3>
        <p>{descricao}</p>
      </Carousel.Caption>
    </Carousel.Item>
  ))}
</Carousel>
  );
};

export default CarouselHome;