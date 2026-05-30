import React from 'react'
import { BentoGrid, BentoGridItem } from '../ui/BentoGrid'
import { aboutGridItems } from "@/data"
export default function Grid() {
  return (
    <section className='' id='about'>
  <BentoGrid className="w-full py-20">
        {aboutGridItems.map((item, i) => (
          <BentoGridItem
            id={item.id}
            key={i}
            title={item.title}
            description={item.description}
           
            className={item.className}
            img={item.img}
            imgClassName={item.imgClassName}
            titleClassName={item.titleClassName}
            spareImg={item.spareImg}
          />
        ))}
      </BentoGrid>
    </section>
  )
}
