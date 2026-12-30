import { useApp } from '../../app/AppContext'
import { Icon } from '../../components/Icon'
import { getProduct } from '../../data/products'
import { productLink } from '../../lib/router'
import { Heading } from './Carousel'
import { mallTiles } from './homeContent'

export function ProductMall() {
  const { t } = useApp()
  return (
    <section className="ibk-card ibk-card--mall">
      <Heading title={t.cardMall} />
      <div className="ibk-mall">
        {mallTiles.map(({ product, label }) => {
          const item = getProduct(product)
          return (
            <a key={product} href={productLink(item)}>
              <Icon name={item.icon} className="ibk-ico" />
              <span>{t[label]}</span>
            </a>
          )
        })}
      </div>
    </section>
  )
}
