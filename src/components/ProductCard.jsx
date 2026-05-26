import cartIcon from '../assets/cart-icon.svg'

export default function ProductCard({ name, price, tags, image }) {
  return (
    <article className="flex w-[362px] flex-col gap-4 rounded-[40px] bg-sage p-4 shadow-card">
      <div className="flex aspect-[362/440] items-center justify-center rounded-[32px] bg-sage-light p-6">
        <img
          src={image}
          alt={name}
          className="h-full w-full rounded-[24px] object-cover"
        />
      </div>

      <div className="flex flex-col gap-4 rounded-[24px] bg-olive px-6 pb-6 pt-6">
        <div className="flex items-center justify-between">
          <h3 className="text-[18px] font-medium leading-7 tracking-[-0.024em] text-canvas">
            {name}
          </h3>
          <span className="text-[24px] leading-8 tracking-[0.003em] text-canvas">
            {price}
          </span>
        </div>

        <ul className="flex gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-sage-dark px-3 py-1 text-xs leading-4 text-canvas"
            >
              {tag}
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="flex h-12 items-center justify-center gap-2 rounded-[14px] bg-sage-dark text-[16px] font-medium leading-6 tracking-[-0.02em] text-canvas transition-colors hover:bg-sage-dark/90"
        >
          <img src={cartIcon} alt="" className="h-[18px] w-[18px]" />
          Order Now
        </button>
      </div>
    </article>
  )
}
