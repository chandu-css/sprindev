import ProductCard from "../../components/ProductCard";
import SectionTitle from "../../components/SectionTitle";
import { products } from "../../data/products";

export default function ProductsPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">

      <SectionTitle
        title="Products & Platforms"
        subtitle="Innovative solutions designed for the future."
      />

      <div className="grid gap-8 md:grid-cols-2">
        {products.map(product => (
          <ProductCard
            key={product.title}
            {...product}
          />
        ))}
      </div>

    </section>
  );
}