"use client";
import { useEffect, useRef } from "react";
import Slide1 from "./_components/slide1";
import Slide2 from "./_components/slide2";
import Slide3 from "./_components/slide3";
import Slide4 from "./_components/slide4";
import Slide5 from "./_components/slide5";
import Slide6 from "./_components/slide6";
import Slide7 from "./_components/slide7";
import Slide8 from "./_components/slide8";
import Slide9 from "./_components/slide9";
import { Deck, Slide } from '@revealjs/react';
import 'reveal.js/reveal.css';
import 'reveal.js/theme/black.css';

export default function Presentation() {
  return (
    <div className="h-screen w-screen overflow-hidden bg-black">
      <Deck
        config={{
          width: 1280,
          height: 720,
          margin: 0.05,
          center: true,
          hash: true,
          transition: 'slide',
          // Дэлгэцийн хэмжээнд тааруулж scale хийх тохиргоо
          minScale: 0.2,
          maxScale: 2.0,
        }}
      >
        <Slide>
          <Slide1 />
        </Slide>

        <Slide>
          <Slide2 />
        </Slide>
  <Slide>
    <Slide3 />
  </Slide>
  <Slide>
    <Slide4 />
  </Slide>
  <Slide>
    <Slide5 />
  </Slide>
  <Slide>
    <Slide6 />
  </Slide>
  <Slide>
    <Slide7 />
  </Slide>
  <Slide>
    <Slide8 />
  </Slide>
  <Slide>
    <Slide9 />
  </Slide>
</Deck>
    </div>
  );
}