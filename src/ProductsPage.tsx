import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, MessageCircle, Phone, Wind, X } from 'lucide-react'
import { Footer, Header, MobileQuoteBar } from './App'

const phoneNumbers = [
  { label: '+91 9996871086', link: 'tel:+919996871086' },
  { label: '+91 9034870423', link: 'tel:+919034870423' },
]

const products = [
  '22" Non Magnetic PPSS',
  '22" Magnetic PPSS',
  '24" Non Magnetic PPSS',
  '24" Magnetic SS',
  '24" Magnetic PPSS',
  '21" Magnetic Stainless steel ',
  '21" Non Magnetic Stainless steel',
  '24" Aluminium SS',
  '21" Aluminium SS',
  'AC Nali Base Plate',
  '7 Nali Base Plate',
  'TaTa Blue Base Plate',
  'GI Base Plate',
  'Plane Base Plate',
  '6 Nali Base Plate',
  'Luber',
].map((title, index) => ({
  number: String(index + 1).padStart(2, '0'),
  title,
  images: [index * 2 + 1, index * 2 + 2].map((imageNumber) => ({
    src: `/assets/products/${imageNumber}.jpg`,
    alt: `${title} — photo ${imageNumber}`,
  })),
  description: 'A turbo ventilator variant for industrial and commercial roof ventilation. Confirm material, fit, and current specifications with Alliance for your site.',
}))

function whatsappLinkFor(productName: string) {
  const message = `Hi Alliance Roofing Solutions, I'm interested in ${productName}. Please share the product details and pricing.`
  return `https://wa.me/919996871086?text=${encodeURIComponent(message)}`
}

function ProductsHero() {
  return (
    <section className="products-page-hero">
      <div className="page-container products-page-hero__inner mx-auto">
        <div>
          <span className="eyebrow"><i aria-hidden="true" />Alliance product catalogue</span>
          <h1>Products for<br /><em>better airflow.</em></h1>
          <p>Explore our turbo ventilator range. Select a product to learn more, or enquire directly on WhatsApp.</p>
          <a className="button" href="#product-catalogue">Explore products <ArrowRight size={17} /></a>
        </div>
        <div className="products-page-hero__image">
          <img src="/assets/turbo-ventilator-range.jpg" alt="Range of stainless steel turbo ventilators" fetchPriority="high" />
          <span><Wind size={15} /> Natural ventilation</span>
          <b>PRODUCT / 01</b>
        </div>
      </div>
    </section>
  )
}

type Product = (typeof products)[number]

function ProductCard({
  product,
  imageIndex,
  onSelect,
}: {
  product: Product
  imageIndex: number
  onSelect: (product: Product) => void
}) {
  const { number, title } = product
  return (
    <article className="catalogue-card">
      <button
        type="button"
        className="catalogue-card__visual"
        onClick={() => onSelect(product)}
        aria-haspopup="dialog"
        aria-label={`View description for ${title}`}
      >
        <span className="product-image-slider" aria-hidden="true">
          {product.images.map((image, index) => (
            <img
              key={image.src}
              className={index === imageIndex ? 'is-active' : ''}
              src={image.src}
              alt=""
              loading="lazy"
            />
          ))}
        </span>
        <span className="catalogue-card__number">{number} <i /> TURBO VENTILATOR</span>
        <span className="catalogue-card__view">View details <ArrowUpRight size={14} /></span>
      </button>
      <div className="catalogue-card__content">
        <div className="catalogue-card__copy">
          <h2><button type="button" className="catalogue-card__title" onClick={() => onSelect(product)}>{title}</button></h2>
          <p>Turbo ventilator · Ask us for variant details.</p>
        </div>
        <div className="catalogue-card__actions">
          <a className="catalogue-card__enquire" href={whatsappLinkFor(title)} target="_blank" rel="noopener noreferrer" aria-label={`Enquire about ${title} on WhatsApp`}>
            WhatsApp <MessageCircle size={15} />
          </a>
          <div className="catalogue-card__calls">
            {phoneNumbers.map((phone) => (
              <a key={phone.link} className="catalogue-card__call" href={phone.link} aria-label={`Call Alliance Roofing Solutions at ${phone.label}`}>
                <Phone size={14} /> {phone.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

function ProductDialog({
  product,
  imageIndex,
  onClose,
  onChangeImage,
}: {
  product: Product
  imageIndex: number
  onClose: () => void
  onChangeImage: (index: number) => void
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const keyboardStateRef = useRef({ imageIndex, imageCount: product.images.length, onClose, onChangeImage })
  keyboardStateRef.current = { imageIndex, imageCount: product.images.length, onClose, onChangeImage }

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()
    const handleKeyDown = (event: KeyboardEvent) => {
      const { imageIndex: currentIndex, imageCount, onClose: close, onChangeImage: changeImage } = keyboardStateRef.current
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowLeft') changeImage((currentIndex + imageCount - 1) % imageCount)
      if (event.key === 'ArrowRight') changeImage((currentIndex + 1) % imageCount)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const currentImage = product.images[imageIndex]
  return (
    <div className="product-dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="product-dialog" role="dialog" aria-modal="true" aria-labelledby="product-dialog-title">
        <button ref={closeButtonRef} className="product-dialog__close" type="button" onClick={onClose} aria-label="Close product details"><X size={20} /></button>
        <div className="product-dialog__image-wrap">
          <img src={currentImage.src} alt={currentImage.alt} />
          <button className="product-dialog__arrow product-dialog__arrow--prev" type="button" onClick={() => onChangeImage((imageIndex + product.images.length - 1) % product.images.length)} aria-label="Previous product photo"><ChevronLeft size={21} /></button>
          <button className="product-dialog__arrow product-dialog__arrow--next" type="button" onClick={() => onChangeImage((imageIndex + 1) % product.images.length)} aria-label="Next product photo"><ChevronRight size={21} /></button>
          <span className="product-dialog__image-count">0{imageIndex + 1} / 0{product.images.length}</span>
        </div>
        <div className="product-dialog__content">
          <span className="eyebrow"><i aria-hidden="true" />Product {product.number}</span>
          <h2 id="product-dialog-title">{product.title}</h2>
          <p>{product.description}</p>
          <p className="product-dialog__note">Contact us to confirm the selected variant’s material and specifications.</p>
          <div className="product-dialog__actions">
            <a className="button product-dialog__enquire" href={whatsappLinkFor(product.title)} target="_blank" rel="noopener noreferrer">
              Enquire on WhatsApp <MessageCircle size={17} />
            </a>
            {phoneNumbers.map((phone) => (
              <a key={phone.link} className="product-dialog__call" href={phone.link}><Phone size={16} /> Call {phone.label}</a>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

function ProductsCatalogue({
  imageIndex,
  onSelect,
}: {
  imageIndex: number
  onSelect: (product: Product) => void
}) {
  return (
    <section className="products-catalogue section-pad" id="product-catalogue">
      <div className="page-container mx-auto">
        <div className="products-catalogue__heading">
          <div className="section-heading">
            <span className="eyebrow"><i aria-hidden="true" />Our products</span>
            <h2>Find the right fit.</h2>
            <p>Choose a product to see its description and ask us for details about the variant that suits your building.</p>
          </div>
          <span className="catalogue-count"><b>{String(products.length).padStart(2, '0')}</b><i /> PRODUCTS</span>
        </div>
        <div className="catalogue-grid">
          {products.map((product) => <ProductCard key={product.number} product={product} imageIndex={imageIndex} onSelect={onSelect} />)}
        </div>
      </div>
    </section>
  )
}

function ProductsCTA() {
  return (
    <section className="products-page-cta">
      <div className="page-container products-page-cta__inner mx-auto">
        <div><span className="eyebrow eyebrow--light"><i aria-hidden="true" />Have a requirement?</span><h2>Let’s talk about<br /><em>your building.</em></h2></div>
        <div className="products-page-cta__actions">
          <a className="button button--light" href={whatsappLinkFor('a roofing solution')} target="_blank" rel="noopener noreferrer">Send an enquiry <ArrowRight size={17} /></a>
          {phoneNumbers.map((phone) => (
            <a key={phone.link} className="products-page-cta__call" href={phone.link}><Phone size={16} /> Call {phone.label}</a>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProductsPage() {
  const [imageIndex, setImageIndex] = useState(0)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const closeProductDialog = useCallback(() => setSelectedProduct(null), [])

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion || selectedProduct) return
    const timer = window.setInterval(() => setImageIndex((current) => (current + 1) % 2), 1400)
    return () => window.clearInterval(timer)
  }, [selectedProduct])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" className="products-page">
        <ProductsHero />
        <ProductsCatalogue imageIndex={imageIndex} onSelect={setSelectedProduct} />
        <ProductsCTA />
      </main>
      <Footer />
      <MobileQuoteBar />
      {selectedProduct && <ProductDialog product={selectedProduct} imageIndex={imageIndex} onClose={closeProductDialog} onChangeImage={setImageIndex} />}
    </>
  )
}

export default ProductsPage
