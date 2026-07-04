import { motion } from "framer-motion";

import img1 from "../assets/images/3rd.png";
import img2 from "../assets/images/6th.png";
import img3 from "../assets/images/ganda.png";
import img4 from "../assets/images/hero.png";
import img5 from "../assets/images/broken.png";
import img6 from "../assets/images/cakkyyy.png";

const images = [img1, img2, img3, img4, img5, img6];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="bg-white py-32"
    >
      <div className="max-w-7xl mx-auto px-8">

        <motion.div
          initial={{opacity:0,y:40}}
          whileInView={{opacity:1,y:0}}
          viewport={{once:true}}
          transition={{duration:.8}}
          className="text-center mb-20"
        >

          <p className="tracking-[8px] uppercase text-[#D98CA6]">
            Gallery
          </p>

          <h2 className="mt-4 text-6xl font-serif">
            Beauty Collection
          </h2>

        </motion.div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6">

          {images.map((image,index)=>(
            <motion.div

              key={index}

              initial={{opacity:0,y:80}}

              whileInView={{opacity:1,y:0}}

              viewport={{once:true}}

              transition={{duration:.8,delay:index*.1}}

              className="mb-6 overflow-hidden rounded-[30px]"
            >

              <img
                src={image}
                className="w-full duration-700 hover:scale-110 cursor-pointer"
                alt=""
              />

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}