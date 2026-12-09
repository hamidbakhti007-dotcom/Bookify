import { FaArrowRight } from 'react-icons/fa6'
import { bookifyService } from '../services/bookifyService'
import { Reveal } from './Reveal'

export function CategoriesGrid() {
  const categories = bookifyService.listCategories()

  return (
    <section id="categories" className="page-shell py-20 sm:py-28">
      <Reveal className="mb-8 flex items-end justify-between gap-5">
        <div>
          <h2 className="text-section font-medium leading-tight tracking-[-0.04em] text-neutral-950">
            Discover Our Categories
          </h2>
          <p className="mt-2 text-sm text-neutral-600">Find the right local professional for your day.</p>
        </div>
        <a href="#categories-grid" className="mb-1 inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-800">
          Explore More <FaArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
        </a>
      </Reveal>

      <div id="categories-grid" className="grid gap-4 sm:grid-cols-3 lg:gap-5">
        {categories.map((category, index) => (
          <Reveal key={category.id} delay={index * 0.08}>
            <a href="#how-it-works" className="group block">
              <div className="category-photo aspect-[1.4/1] rounded-2xl bg-neutral-200">
                <img src={category.image} alt="" className="absolute inset-0" />
                <div className="relative z-10 flex h-full items-end justify-between p-5 text-white">
                  <div>
                    <h3 className="text-card-title font-semibold">{category.name}</h3>
                    <p className="mt-1 max-w-[18rem] text-xs leading-5 text-white/85">{category.description}</p>
                  </div>
                  <span className="mb-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/60 transition-all group-hover:translate-x-1 group-hover:bg-white group-hover:text-brand-700">
                    <FaArrowRight aria-hidden="true" />
                  </span>
                </div>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
