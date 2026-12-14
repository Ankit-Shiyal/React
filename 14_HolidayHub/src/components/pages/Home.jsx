import { Image } from "react-bootstrap";
import Carousel from "react-bootstrap/Carousel";

function CarouselComponent() {
    return (
        <Carousel>
                        <Carousel.Item style={{ height: "95vh" }}>
                <Image
                    src="https://i0.wp.com/oneday.travel/wp-content/uploads/one-day-junagadh-sightseeing-tour-package-by-cab-header.jpg?w=1920&ssl=1"
                    alt="third-slide"
                    style={{ objectFit: "cover", height: "100%", width: "100%" }}
                />
                <Carousel.Caption>
                    <h3 className="fs-1">Travel. Experience. Remember.</h3>
                    <p className="fs-5">
                        Explore vibrant cultures, taste local cuisines, and experience the
                        world like never before.
                    </p>
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item style={{ height: "95vh" }}>
                <Image
                    src="https://images.pexels.com/photos/459225/pexels-photo-459225.jpeg"
                    alt="slide-2"
                    style={{ objectFit: "cover", height: "100%", width: "100%" }}
                ></Image>
                <Carousel.Caption>
                    <h3 className="fs-1 text-dark" > Discover Beautiful Destinations</h3>
                    <p className="fs-5 text-dark">

                        From crystal-clear beaches to majestic mountains, travel to places
                        that inspire your soul and create lifelong memories.
                    </p>
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item style={{ height: "95vh" }}>
                <Image
                    src="https://images.pexels.com/photos/2649403/pexels-photo-2649403.jpeg"
                    alt="third-slide"
                    style={{ objectFit: "cover", height: "100%", width: "100%" }}
                />
                <Carousel.Caption>
                    <h3 className="fs-1">Travel. Experience. Remember.</h3>
                    <p className="fs-5">
                        Explore vibrant cultures, taste local cuisines, and experience the
                        world like never before.
                    </p>
                </Carousel.Caption>
            </Carousel.Item>
        </Carousel>
    );
}

export default CarouselComponent;