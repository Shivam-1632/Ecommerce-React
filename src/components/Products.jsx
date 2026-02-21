import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Products(mainCategory) {
  let [cat, setCat] = useState("")
  return (
    <div>
      <section id="portfolio" className="portfolio section">


        <div className="container section-title" >
          <h2>Our Latest Products</h2>
          <p>Introducing our latest product crafted with advanced technology, elegant design, and superior quality to offer long-lasting performance, comfort, and reliability for your daily needs.</p>
        </div>

        <div className="container">

          <div className="isotope-layout" >

            <ul className="portfolio-filters isotope-filters">
              <li onClick={() => setCat("")} className={`border-0 ${cat === "" ? 'filter-active' : ""}`}>All</li>
              {mainCategory.mainCategory?.map(item => {
                return <li onClick={() => setCat(item.name)} className={`border-0 ${cat === item.name ? 'filter-active' : ""}`} key={item.name} >{item.name}</li>
              })}
            </ul>

            <div className="row gy-4 isotope-container" >

              {
                mainCategory.product.filter(x => cat === "" ? true : cat === x.mainCategory.name).slice(0, 3).map((item) => {
                  return <div key={item.id} className="col-lg-4 col-md-6 portfolio-item isotope-item filter-app">
                    <div className="portfolio-content h-100">
                      <img src={`data:${item.pics[0].fileType};base64,${item.pics[0].base64}`}
                        style={{ height: 400, width: 450 }}
                        alt={item.pics[0].name} className="img-fluid" />
                      <div className="w-100 portfolio-info">
                        <h4>{item.brand.name}</h4>
                        <h3 className='text-light fs-5 position-absolute w-100 text-center' style={{ bottom: 70 }}>{item.name}</h3>
                        <p style={{ bottom: 30 }} className='p-2'><del className='p-1'>&#8377;{item.basePrice}</del> &#8377;{item.finalPrice}<sup>{item.discount}% off</sup></p>
                        <Link to={`/product/${item.id}`}
                          className='btn btn-primary d-block text-light position-absolute text-center w-100'
                          style={{ bottom: 5, right: 2, width: 290 }}
                        >
                          Add To Cart
                        </Link>
                      </div>
                    </div>
                  </div>
                })
              }

            </div>

          </div>

        </div>

      </section>
    </div>
  )
}
